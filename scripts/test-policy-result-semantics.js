import "./test-helpers/install-policy-evidence-fixture.js";
import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, verify } from "node:crypto";
import notaries from "../api/policy-mcp.js";
import refundMcp, { MCP_TOOL_CONFIG } from "../api/mcp.js";
import refundRest from "../lib/routes/v1/policies/refund-eligibility.js";
import { canonicalRulebookAttestationJson } from "../lib/rulebook-attestation.js";
import { evaluateRulebookV1 } from "../lib/rulebook-v1.js";
import { createMcpHandler } from "../lib/mcp-handler.js";
import { invokeJson } from "./test-helpers/http-harness.js";

const { privateKey, publicKey } = generateKeyPairSync("ed25519");
process.env.DECIDE_RULEBOOK_ATTESTATION_PRIVATE_KEY_PEM = privateKey.export({ type: "pkcs8", format: "pem" });
process.env.DECIDE_RULEBOOK_ATTESTATION_KEY_ID = "fixture-result-semantics";
process.env.DECIDE_RULEBOOK_ATTESTATION_SIGNATURE_REQUIRED = "1";
const facts = { vendor: "adobe", region: "US", plan: "individual", days_since_purchase: 5 };
function call(handler, args, headers = {}, name = "refund_eligibility") {
  return invokeJson(handler, { method: "POST", headers, body: {
    jsonrpc: "2.0", id: 17, method: "tools/call", params: { name, arguments: args },
  } });
}
for (const [args, expected, binding] of [
  [{ ...facts, qualifying_conditions_met: true }, "ALLOWED", "yes"],
  [{ ...facts, days_since_purchase: 30, qualifying_conditions_met: true }, "DENIED", "no"],
  [facts, "UNKNOWN", "review"],
]) {
  const rest = await invokeJson(refundRest, { method: "POST", body: args, headers: { "x-decide-policy-record": "1" } });
  assert.equal(rest.statusCode, 200);
  const { decision_record_material, ...expectedPayload } = rest.json;
  const replay = evaluateRulebookV1({ rulebook: decision_record_material.request.rulebook, inputs: decision_record_material.request.context.inputs });
  assert.equal(replay.ok, true);
  for (const handler of [notaries, refundMcp]) {
    const { json } = await call(handler, args);
    assert.equal(json.id, 17);
    assert.equal(json.result.isError, false);
    assert.deepEqual(json.result.structuredContent, expectedPayload);
    const { verdict, rulebook_result: record } = expectedPayload;
    assert.equal(verdict, expected);
    assert.equal(record.verdict, binding);
    for (const field of ["verdict", "application_verdict", "action", "reason_code", "input_hash", "policy_hash"]) {
      assert.equal(record[field], replay.result[field]);
    }
    const attestation = record.rulebook_attestation;
    const digest = createHash("sha256").update(canonicalRulebookAttestationJson(attestation.bundle)).digest("hex");
    assert.equal(digest, attestation.bundle_hash);
    assert.ok(verify(null, Buffer.from(digest), publicKey, Buffer.from(attestation.signature.signature, "base64url")));
    if (expected === "UNKNOWN") {
      assert.equal(expectedPayload.automation_safe, false);
      assert.equal(expectedPayload.refundable, null);
      assert.deepEqual(expectedPayload.required_context, ["qualifying_conditions_met"]);
      assert.equal(record.action, "request_required_policy_context");
      assert.equal(attestation.bundle.outcome.verdict, "review");
    }
  }
}

for (const args of [{}, null, { ...facts, days_since_purchase: 0.5 }]) {
  const { json } = await call(notaries, args);
  assert.equal(json.error.code, -32602);
  assert.equal(json.result, undefined);
  const rest = await invokeJson(refundRest, { method: "POST", body: JSON.stringify(args) });
  assert.equal(rest.statusCode, 400);
  assert.equal(rest.json.automation_safe, false);
  assert.equal(rest.json.rulebook_result, undefined);
}
const malformed = await invokeJson(notaries, { method: "POST", body: "{" });
assert.equal(malformed.json.error.code, -32700);
assert.equal((await call(notaries, facts, {}, "absent")).json.error.code, -32602);
const forbidden = await call(notaries, facts, { origin: "https://unapproved.example" });
assert.equal(forbidden.statusCode, 403);
assert.equal(forbidden.json.result, undefined);

const fake = compute => createMcpHandler({ ...MCP_TOOL_CONFIG, compute });
for (const compute of [
  () => { throw new Error("private diagnostic"); },
  () => ({ rulebook_result: { status: "ok" } }),
  () => ({ ...facts, verdict: "UNKNOWN", automation_safe: true, rulebook_result: { status: "ok", verdict: "review", application_verdict: "UNKNOWN" } }),
]) {
  const { json } = await call(fake(compute), facts);
  assert.equal(json.result.isError, true);
  assert.equal(json.result.structuredContent, undefined);
  assert.doesNotMatch(JSON.stringify(json), /private diagnostic/);
}

delete process.env.DECIDE_RULEBOOK_ATTESTATION_PRIVATE_KEY_PEM;
const unavailable = await call(notaries, facts);
assert.equal(unavailable.json.id, 17);
assert.equal(unavailable.json.error.code, -32603);
assert.equal(unavailable.json.error.data.code, "RULEBOOK_ATTESTATION_SIGNATURE_REQUIRED");
assert.equal(unavailable.json.result, undefined);
const unavailableRest = await invokeJson(refundRest, { method: "POST", body: facts });
assert.equal(unavailableRest.statusCode, 503);
assert.equal(unavailableRest.json.rulebook_result, undefined);
console.log("PASS: positive, negative, review, malformed, origin, tool and infrastructure results, signed replay and REST/MCP parity");
