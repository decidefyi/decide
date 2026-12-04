#!/usr/bin/env node

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const runtimeSmokeWorkflowPath = ".github/workflows/rulebook-runtime-production-smoke.yml";

function read(path) {
  return readFileSync(path, "utf8");
}

assert.ok(existsSync(runtimeSmokeWorkflowPath), "rulebook runtime production smoke workflow must exist");

const workflow = read(runtimeSmokeWorkflowPath);
assert.match(workflow, /workflow_dispatch:/, "runtime smoke workflow must be manually runnable");
assert.match(workflow, /schedule:/, "runtime smoke workflow must run on a schedule");
assert.match(workflow, /npm run smoke:rulebook-runtime/, "runtime smoke workflow must run the production smoke command");
const actionRefs = Array.from(
  workflow.matchAll(/^[ \t]*(?:-[ \t]+)?uses:[ \t]*["']?(actions\/(?:checkout|setup-node)@[^\s"'#]+)/gm),
  match => match[1]
);
assert.deepEqual(actionRefs, [
  "actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803",
  "actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38",
], "runtime smoke must use the reviewed checkout and setup-node v6 commits");
assert.match(workflow, /contents:\s*read/, "runtime smoke workflow should use read-only repository permissions");
assert.match(
  workflow,
  /DECIDE_RULEBOOK_RUNTIME_SMOKE_API_KEY:\s*\$\{\{ secrets\.DECIDE_RULEBOOK_RUNTIME_SMOKE_API_KEY \}\}/,
  "runtime smoke workflow should accept the optional authenticated smoke credential"
);
assert.match(
  workflow,
  /FORCE_JAVASCRIPT_ACTIONS_TO_NODE24:\s*true/,
  "runtime smoke workflow should opt JavaScript actions into Node 24"
);

const readme = read("README.md");
assert.match(
  readme,
  /npm run smoke:rulebook-runtime/,
  "README release guidance must include the rulebook runtime production smoke"
);
assert.match(
  readme,
  /hybrid_declarative_rulebook_with_trusted_adapters/,
  "README release guidance must name the production core being verified"
);

console.log("PASS release gates");
