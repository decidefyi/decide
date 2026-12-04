# Outbound Domain Inventory (Exhaustive)

Generated: 2026-12-04T18:19:08.585Z

Repository: `decide`

This inventory includes all detected `http/https` outbound URLs across runtime code, frontend content, docs, and scripts in this repository.

Lockfiles and binary image assets are excluded to reduce noise.

## 1) Snapshot

- Total URL occurrences scanned: **3193**
- Valid URL occurrences parsed: **3177**
- Invalid/truncated URL occurrences: **16**
- Unique hosts: **251**
- Critical integration hosts: **16**
- First-party hosts: **10**
- Third-party hosts: **241**

### Risk-tier distribution

- T0-critical-runtime: 5
- T1-auth-billing: 4
- T1-observability: 1
- T1-platform-control: 6
- T2-first-party-surface: 8
- T3-content-static: 227

### Top hosts by URL occurrences

| Host | URL occurrences | Files | Risk tier | Tag(s) |
| --- | ---: | ---: | --- | --- |
| www.amazon.com | 111 | 21 | T3-content-static | third_party |
| api.decide.fyi | 104 | 31 | T2-first-party-surface | first_party |
| github.com | 102 | 25 | T1-platform-control | github, third_party |
| support.apple.com | 68 | 16 | T3-content-static | third_party |
| support.google.com | 53 | 18 | T3-content-static | third_party |
| www.decide.fyi | 49 | 23 | T2-first-party-surface | first_party |
| policy.decide.fyi | 40 | 21 | T2-first-party-surface | first_party |
| help.crunchyroll.com | 38 | 16 | T3-content-static | third_party |
| www.canva.com | 38 | 18 | T3-content-static | third_party |
| www.masterclass.com | 38 | 20 | T3-content-static | third_party |
| proton.me | 36 | 20 | T3-content-static | third_party |
| ring.com | 36 | 20 | T3-content-static | third_party |
| www.peacocktv.com | 34 | 18 | T3-content-static | third_party |
| www.shutterstock.com | 34 | 18 | T3-content-static | third_party |
| www.expressvpn.com | 33 | 17 | T3-content-static | third_party |
| www.help.tinder.com | 33 | 17 | T3-content-static | third_party |
| www.instacart.com | 32 | 16 | T3-content-static | third_party |
| www.mlb.com | 32 | 19 | T3-content-static | third_party |
| www.uber.com | 32 | 16 | T3-content-static | third_party |
| docs.midjourney.com | 31 | 17 | T3-content-static | third_party |

## 2) Critical Integration Domains

These are domains tagged as runtime/ops critical (`vercel`, `github`, `stripe`, `resend`, `uptimerobot`, `browserless`, `jina_mirror`, `gemini`, `clerk`, `supabase`, `axiom`, `calendly`, `cloudflare`).

| Host | URL occurrences | Files | Context(s) | Risk tier | Tag(s) | Example references |
| --- | ---: | ---: | --- | --- | --- | --- |
| github.com | 102 | 25 | config_or_data, data_source, docs_content, frontend, other | T1-platform-control (Platform/control-plane dependency.) | github, third_party | distribution/mcp-directories.json:28, distribution/mcp-directories.json:135, distribution/mcp-directories.json:219 |
| example.supabase.co | 8 | 4 | other | T0-critical-runtime (Direct runtime dependency for decisioning/fetch/storage.) | supabase, third_party | scripts/test-mcp-adoption-api.js:33, scripts/test-mcp-telemetry.js:97, scripts/test-mcp-telemetry.js:108 |
| *.clerk.com | 3 | 1 | config_or_data | T1-auth-billing (Auth, payment, or customer-contact dependency.) | clerk, third_party | vercel.json:37, vercel.json:37, vercel.json:37 |
| *.clerk.dev | 3 | 1 | config_or_data | T1-auth-billing (Auth, payment, or customer-contact dependency.) | clerk, third_party | vercel.json:37, vercel.json:37, vercel.json:37 |
| api.axiom.co | 3 | 2 | other | T1-observability (Monitoring/logging dependency.) | axiom, third_party | lib/log.js:9, lib/metrics-axiom.js:65, lib/metrics-axiom.js:70 |
| production-sfo.browserless.io | 3 | 3 | docs_content, other | T0-critical-runtime (Direct runtime dependency for decisioning/fetch/storage.) | browserless, third_party | README.md:626, api/policy-fetch-hook.js:276, scripts/test-policy-fetch-hook.js:116 |
| challenges.cloudflare.com | 2 | 1 | config_or_data | T1-platform-control (Platform/control-plane dependency.) | cloudflare, third_party | vercel.json:37, vercel.json:37 |
| developers.cloudflare.com | 2 | 1 | docs_content | T1-platform-control (Platform/control-plane dependency.) | cloudflare, third_party | docs/CLOUDFLARE_ORIGIN_GUARD.md:140, docs/CLOUDFLARE_ORIGIN_GUARD.md:141 |
| generativelanguage.googleapis.com | 2 | 2 | config_or_data, other | T0-critical-runtime (Direct runtime dependency for decisioning/fetch/storage.) | gemini, third_party | api/decide.js:500, vercel.json:37 |
| r.jina.ai | 2 | 2 | other | T0-critical-runtime (Direct runtime dependency for decisioning/fetch/storage.) | jina_mirror, third_party | api/policy-fetch-hook.js:107, scripts/check-policies.js:3268 |
| raw.githubusercontent.com | 2 | 1 | docs_content | T1-platform-control (Platform/control-plane dependency.) | github, third_party | client/EXAMPLES.md:89, client/EXAMPLES.md:107 |
| *.vercel.app | 1 | 1 | config_or_data | T1-platform-control (Platform/control-plane dependency.) | third_party, vercel | vercel.json:37 |
| accounts.decide.fyi | 1 | 1 | config_or_data | T1-auth-billing (Auth, payment, or customer-contact dependency.) | clerk, first_party | vercel.json:37 |
| api.cloudflare.com | 1 | 1 | other | T1-platform-control (Platform/control-plane dependency.) | cloudflare, third_party | api/policy-fetch-hook.js:201 |
| clerk.decide.fyi | 1 | 1 | config_or_data | T1-auth-billing (Auth, payment, or customer-contact dependency.) | clerk, first_party | vercel.json:37 |
| evidence-test.supabase.co | 1 | 1 | other | T0-critical-runtime (Direct runtime dependency for decisioning/fetch/storage.) | supabase, third_party | scripts/test-policy-evidence-snapshot.js:33 |

## 3) Full Host Inventory (Alphabetical, Exhaustive)

| Host | URL occurrences | Files | Context(s) | Risk tier | Tag(s) | Example references |
| --- | ---: | ---: | --- | --- | --- | --- |
| *.clerk.com | 3 | 1 | config_or_data | T1-auth-billing | clerk, third_party | vercel.json:37, vercel.json:37, vercel.json:37 |
| *.clerk.dev | 3 | 1 | config_or_data | T1-auth-billing | clerk, third_party | vercel.json:37, vercel.json:37, vercel.json:37 |
| *.vercel.app | 1 | 1 | config_or_data | T1-platform-control | third_party, vercel | vercel.json:37 |
| 127.0.0.1 | 1 | 1 | other | T3-content-static | third_party | Dockerfile:20 |
| 1password.com | 13 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:18, public/rules/policy-sources.json:10, public/rules/return-policy-sources.json:10 |
| accounts.decide.fyi | 1 | 1 | config_or_data | T1-auth-billing | clerk, first_party | vercel.json:37 |
| alpha.example | 3 | 1 | other | T3-content-static | third_party | scripts/test-policy-coverage-scorecard.js:43, scripts/test-policy-coverage-scorecard.js:43, scripts/test-policy-coverage-scorecard.js:49 |
| api.axiom.co | 3 | 2 | other | T1-observability | axiom, third_party | lib/log.js:9, lib/metrics-axiom.js:65, lib/metrics-axiom.js:70 |
| api.cloudflare.com | 1 | 1 | other | T1-platform-control | cloudflare, third_party | api/policy-fetch-hook.js:201 |
| api.decide.fyi | 104 | 31 | config_or_data, docs_content, other | T2-first-party-surface | first_party | README.md:29, README.md:29, README.md:30 |
| attacker.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-mcp.js:659 |
| beta.example | 2 | 1 | other | T3-content-static | third_party | scripts/test-policy-coverage-scorecard.js:44, scripts/test-policy-coverage-scorecard.js:50 |
| bitwarden.com | 20 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:71, public/rules/policy-sources.json:65, public/rules/return-policy-sources.json:63 |
| budget.example.test | 3 | 2 | other | T3-content-static | third_party | scripts/test-decision-contract.js:3255, scripts/test-decision-contract.js:3259, scripts/test-gemini-usage-budget.js:16 |
| bumble.com | 17 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:75, public/rules/policy-sources.json:69, public/rules/return-policy-sources.json:67 |
| cancel.decide.fyi | 10 | 5 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | README.md:212, README.md:239, README.md:255 |
| cdn.jsdelivr.net | 1 | 1 | config_or_data | T3-content-static | third_party | vercel.json:37 |
| challenges.cloudflare.com | 2 | 1 | config_or_data | T1-platform-control | cloudflare, third_party | vercel.json:37, vercel.json:37 |
| chatgpt.com | 1 | 1 | other | T3-content-static | third_party | lib/mcp-handler.js:14 |
| claude.ai | 7 | 7 | config_or_data, data_source, other | T3-content-static | third_party | distribution/mcp-directories.json:195, lib/mcp-handler.js:15, public/rules/trial-policy-sources.json:95 |
| clerk.decide.fyi | 1 | 1 | config_or_data | T1-auth-billing | clerk, first_party | vercel.json:37 |
| coverage.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:335 |
| cursor.com | 2 | 2 | config_or_data, docs_content | T3-content-static | third_party | README.md:202, distribution/mcp-directories.json:207 |
| customercenter.wsj.com | 21 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:621, public/rules/cancel-policy-sources.json:624, public/rules/policy-sources.json:542 |
| decide.fyi | 5 | 4 | other | T2-first-party-surface | first_party | api/track.js:120, lib/policy-vendor-candidate-monitor.js:137, lib/policy-vendor-candidate-monitor.js:164 |
| dedicated.example.test | 2 | 1 | other | T3-content-static | third_party | scripts/test-gemini-usage-budget.js:119, scripts/test-gemini-usage-budget.js:125 |
| developers.cloudflare.com | 2 | 1 | docs_content | T1-platform-control | cloudflare, third_party | docs/CLOUDFLARE_ORIGIN_GUARD.md:140, docs/CLOUDFLARE_ORIGIN_GUARD.md:141 |
| developers.openai.com | 1 | 1 | config_or_data | T3-content-static | third_party | chatgpt-app-submission.json:2 |
| discord.com | 21 | 18 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:141, public/rules/policy-sources.json:131, public/rules/return-policy-sources.json:129 |
| docs.github.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:209, public/rules/policy-sources.json:200, public/rules/return-policy-sources.json:198 |
| docs.keeper.io | 2 | 2 | config_or_data | T3-content-static | third_party | rules/cancel-policy-confirmed-baseline.json:290, rules/cancel-policy-semantic-state.json:1173 |
| docs.midjourney.com | 31 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:316, public/rules/cancel-policy-sources.json:319, public/rules/cancel-policy-sources.json:320 |
| en-americas-support.nintendo.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:328, rules/cancel-policy-confirmed-baseline.json:374, rules/cancel-policy-coverage-state.json:1011 |
| en.help.roblox.com | 13 | 13 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:569, public/rules/policy-sources.json:514, public/rules/return-policy-sources.json:512 |
| engine.test.invalid | 3 | 1 | other | T3-content-static | third_party | scripts/test-typeform-cross-repository.js:22, scripts/test-typeform-cross-repository.js:34, scripts/test-typeform-cross-repository.js:38 |
| evernote.com | 20 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:184, public/rules/cancel-policy-sources.json:185, public/rules/policy-sources.json:175 |
| evidence-test.supabase.co | 1 | 1 | other | T0-critical-runtime | supabase, third_party | scripts/test-policy-evidence-snapshot.js:33 |
| evidence.invalid | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-retired-monitor.js:17 |
| example.com | 23 | 7 | docs_content, other | T3-content-static | third_party | README.md:611, scripts/test-check-policies.js:1051, scripts/test-check-policies.js:1052 |
| example.my.salesforce.com | 1 | 1 | other | T3-content-static | third_party | sdk/examples/crm-writeback.js:36 |
| example.supabase.co | 8 | 4 | other | T0-critical-runtime | supabase, third_party | scripts/test-mcp-adoption-api.js:33, scripts/test-mcp-telemetry.js:97, scripts/test-mcp-telemetry.js:108 |
| example.test | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-funnel.js:38 |
| fastmcp.me | 4 | 1 | docs_content | T3-content-static | third_party | README.md:202, README.md:202, README.md:202 |
| fonts.googleapis.com | 1 | 1 | config_or_data | T3-content-static | google_fonts, third_party | vercel.json:37 |
| fonts.gstatic.com | 1 | 1 | config_or_data | T3-content-static | google_fonts, third_party | vercel.json:37 |
| gamma.example | 2 | 1 | other | T3-content-static | third_party | scripts/test-policy-coverage-scorecard.js:74, scripts/test-policy-coverage-scorecard.js:75 |
| gemini-budget.contract.test | 1 | 1 | other | T3-content-static | third_party | scripts/test-decision-contract.js:37 |
| generativelanguage.googleapis.com | 2 | 2 | config_or_data, other | T0-critical-runtime | gemini, third_party | api/decide.js:500, vercel.json:37 |
| github.com | 102 | 25 | config_or_data, data_source, docs_content, frontend, other | T1-platform-control | github, third_party | distribution/mcp-directories.json:28, distribution/mcp-directories.json:135, distribution/mcp-directories.json:219 |
| glama.ai | 2 | 2 | config_or_data | T3-content-static | third_party | distribution/mcp-directories.json:147, glama.json:2 |
| healthy.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:334 |
| hellofreshusa.zendesk.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:233, public/rules/return-policy-sources.json:231, rules/policy-confirmed-baseline.json:276 |
| help.audible.com | 13 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:63, public/rules/cancel-policy-sources.json:67, public/rules/policy-sources.json:61 |
| help.britbox.com | 2 | 2 | config_or_data | T3-content-static | third_party | rules/cancel-policy-confirmed-baseline.json:87, rules/cancel-policy-semantic-state.json:1667 |
| help.clickup.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:23, docs/reviews/policy-candidate-applicability-20260906.md:23, rules/policy-vendor-candidates.json:365 |
| help.crunchyroll.com | 38 | 16 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:119, public/rules/cancel-policy-sources.json:128, public/rules/cancel-policy-sources.json:129 |
| help.discoveryplus.com | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:667, rules/cancel-policy-confirmed-baseline.json:157, rules/cancel-policy-semantic-state.json:1418 |
| help.disneyplus.com | 16 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:145, public/rules/policy-sources.json:143, public/rules/policy-sources.json:144 |
| help.doordash.com | 20 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:157, public/rules/policy-sources.json:148, public/rules/return-policy-sources.json:146 |
| help.dropbox.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:161, rules/cancel-policy-confirmed-baseline.json:171, rules/cancel-policy-coverage-state.json:520 |
| help.ea.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:573, rules/cancel-policy-confirmed-baseline.json:178, rules/cancel-policy-coverage-state.json:1747 |
| help.evernote.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:181, public/rules/policy-sources.json:172, public/rules/return-policy-sources.json:170 |
| help.example.com | 2 | 2 | other | T3-content-static | third_party | scripts/test-check-policies.js:950, scripts/test-policy-vendor-candidates.js:21 |
| help.hbomax.com | 10 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:286, public/rules/return-policy-sources.json:284, rules/policy-confirmed-baseline.json:346 |
| help.headspace.com | 20 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:234, public/rules/cancel-policy-sources.json:237, public/rules/policy-sources.json:225 |
| help.hinge.co | 30 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:250, public/rules/cancel-policy-sources.json:253, public/rules/cancel-policy-sources.json:254 |
| help.hulu.com | 3 | 3 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:258, rules/cancel-policy-confirmed-baseline.json:269, rules/cancel-policy-sources.json:258 |
| help.max.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:304, rules/cancel-policy-confirmed-baseline.json:325, rules/cancel-policy-coverage-state.json:869 |
| help.miro.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:44, docs/reviews/policy-candidate-applicability-20260906.md:29, rules/policy-vendor-candidates.json:200 |
| help.netflix.com | 15 | 13 | config_or_data, data_source, docs_content | T3-content-static | third_party | docs/POLICY_SCOPE_REVIEW_20261006.md:25, docs/POLICY_SCOPE_REVIEW_20261006.md:27, docs/POLICY_SCOPE_REVIEW_20261006.md:33 |
| help.nytimes.com | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:609, rules/cancel-policy-confirmed-baseline.json:360, rules/cancel-policy-semantic-state.json:1278 |
| help.openai.com | 23 | 15 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:99, public/rules/cancel-policy-sources.json:102, public/rules/policy-sources.json:89 |
| help.paramountplus.com | 15 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:360, public/rules/policy-sources.json:331, public/rules/return-policy-sources.json:329 |
| help.skillshare.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:128, docs/reviews/policy-candidate-applicability-20260906.md:53, rules/policy-vendor-candidates.json:38 |
| help.snapchat.com | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:638, rules/cancel-policy-confirmed-baseline.json:493, rules/cancel-policy-semantic-state.json:1367 |
| help.soundcloud.com | 22 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:662, public/rules/policy-sources.json:595, public/rules/policy-sources.json:598 |
| help.starz.com | 2 | 2 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:678, rules/cancel-policy-sources.json:678 |
| help.twitch.tv | 5 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:466, rules/cancel-policy-change-candidates.json:182, rules/cancel-policy-change-candidates.json:189 |
| help.typeform.com | 22 | 8 | config_or_data, data_source, docs_content | T3-content-static | third_party | docs/TYPEFORM_CANCELLATION.md:41, docs/TYPEFORM_CANCELLATION.md:43, docs/TYPEFORM_CANCELLATION_CANDIDATE.md:45 |
| help.vimeo.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:107, docs/reviews/policy-candidate-applicability-20260906.md:47, rules/policy-vendor-candidates.json:102 |
| help.x.com | 12 | 9 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:650, public/rules/policy-sources.json:579, public/rules/return-policy-sources.json:577 |
| helpcenter.washingtonpost.com | 16 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:629, public/rules/policy-sources.json:550, public/rules/policy-sources.json:553 |
| hingeapp.zendesk.com | 2 | 2 | config_or_data | T3-content-static | third_party | rules/trial-policy-confirmed-baseline.json:290, rules/trial-policy-semantic-state.json:577 |
| img.shields.io | 4 | 1 | docs_content | T3-content-static | third_party | README.md:5, README.md:6, README.md:7 |
| json-schema.org | 4 | 4 | config_or_data | T3-content-static | third_party | public/schemas/rulebook-migration-v1.schema.json:2, public/schemas/rulebook-v1.schema.json:2, rules/candidates/typeform-cancellation-preview-v1.schema.json:2 |
| legal.ubi.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:585, public/rules/policy-sources.json:522, public/rules/return-policy-sources.json:520 |
| legal.x.com | 20 | 18 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:642, public/rules/policy-sources.json:571, public/rules/return-policy-sources.json:569 |
| localhost | 4 | 4 | docs_content, other | T3-content-static | third_party | api/compliance-export.js:11, lib/request-query.js:1, scripts/mcp-check.sh:4 |
| mcp.so | 1 | 1 | config_or_data | T3-content-static | third_party | distribution/mcp-directories.json:171 |
| nordvpn.com | 14 | 12 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:339, public/rules/policy-sources.json:322, public/rules/return-policy-sources.json:320 |
| one.google.com | 28 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:213, public/rules/cancel-policy-sources.json:216, public/rules/policy-sources.json:204 |
| openai.com | 13 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:103, public/rules/policy-sources.json:93, public/rules/return-policy-sources.json:91 |
| outside.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-coverage-scorecard.js:136 |
| platform.openai.com | 1 | 1 | config_or_data | T3-content-static | third_party | distribution/mcp-directories.json:183 |
| play.google.com | 2 | 2 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:210, rules/trial-policy-sources.json:210 |
| policy-evidence-fixture.invalid | 1 | 1 | other | T3-content-static | third_party | scripts/test-helpers/install-policy-evidence-fixture.js:47 |
| policy.decide.fyi | 40 | 21 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | DISTRIBUTION.md:10, DISTRIBUTION.md:47, DISTRIBUTION.md:132 |
| premium.linkedin.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:270, rules/trial-policy-confirmed-baseline.json:339, rules/trial-policy-coverage-state.json:881 |
| preview.example.com | 1 | 1 | docs_content | T3-content-static | third_party | docs/FIRST_CUSTOMER_RUNBOOK.md:42 |
| production-sfo.browserless.io | 3 | 3 | docs_content, other | T0-critical-runtime | browserless, third_party | README.md:626, api/policy-fetch-hook.js:276, scripts/test-policy-fetch-hook.js:116 |
| proton.me | 36 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:385, public/rules/cancel-policy-sources.json:388, public/rules/cancel-policy-sources.json:389 |
| queued.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:333 |
| r.jina.ai | 2 | 2 | other | T0-critical-runtime | jina_mirror, third_party | api/policy-fetch-hook.js:107, scripts/check-policies.js:3268 |
| raw.githubusercontent.com | 2 | 1 | docs_content | T1-platform-control | github, third_party | client/EXAMPLES.md:89, client/EXAMPLES.md:107 |
| refund.decide.fyi | 21 | 10 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | README.md:211, README.md:238, README.md:250 |
| registry.modelcontextprotocol.io | 3 | 2 | config_or_data, other | T3-content-static | third_party | distribution/mcp-directories.json:89, distribution/mcp-directories.json:101, scripts/check-mcp-distribution.js:13 |
| registry.npmjs.org | 2 | 1 | docs_content | T3-content-static | third_party | sdk/README.md:10, sdk/README.md:11 |
| retired.invalid | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-retired-monitor.js:16 |
| return.decide.fyi | 10 | 5 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | README.md:213, README.md:240, README.md:260 |
| ring.com | 36 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:393, public/rules/cancel-policy-sources.json:396, public/rules/cancel-policy-sources.json:397 |
| run-blocked.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:327 |
| secret.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:89 |
| secure.wsj-asia.com | 6 | 6 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:625, public/rules/policy-sources.json:546, public/rules/return-policy-sources.json:544 |
| shared.example.test | 1 | 1 | other | T3-content-static | third_party | scripts/test-gemini-usage-budget.js:120 |
| slack.com | 17 | 17 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:413, public/rules/policy-sources.json:379, public/rules/return-policy-sources.json:377 |
| smithery.ai | 4 | 3 | config_or_data, docs_content, other | T3-content-static | third_party | DISTRIBUTION.md:46, distribution/mcp-directories.json:111, distribution/mcp-directories.json:123 |
| soundcloud.com | 6 | 6 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:599, public/rules/return-policy-sources.json:597, public/rules/trial-policy-sources.json:575 |
| static.modelcontextprotocol.io | 2 | 2 | config_or_data, other | T3-content-static | third_party | lib/policy-mcp-metadata.js:80, server.json:2 |
| store.playstation.com | 3 | 3 | config_or_data | T3-content-static | third_party | rules/trial-policy-confirmed-baseline.json:465, rules/trial-policy-coverage-state.json:1206, rules/trial-policy-semantic-state.json:844 |
| store.ubisoft.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:499, rules/trial-policy-confirmed-baseline.json:633, rules/trial-policy-coverage-state.json:1850 |
| streak.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:336 |
| substack.com | 8 | 6 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:562, public/rules/return-policy-sources.json:560, public/rules/trial-policy-sources.json:527 |
| support.1password.com | 21 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:14, public/rules/cancel-policy-sources.json:17, public/rules/policy-sources.json:6 |
| support.amcplus.com | 6 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:691, public/rules/cancel-policy-sources.json:692, rules/cancel-policy-confirmed-baseline.json:38 |
| support.anthropic.com | 12 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:107, public/rules/cancel-policy-sources.json:110, public/rules/policy-sources.json:100 |
| support.apple.com | 68 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:43, public/rules/cancel-policy-sources.json:51, public/rules/cancel-policy-sources.json:55 |
| support.calm.com | 25 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:79, public/rules/cancel-policy-sources.json:82, public/rules/policy-sources.json:73 |
| support.claude.com | 10 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:97, public/rules/return-policy-sources.json:95, rules/policy-confirmed-baseline.json:122 |
| support.dashlane.com | 16 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:503, public/rules/policy-sources.json:460, public/rules/policy-sources.json:463 |
| support.discord.com | 16 | 8 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:137, public/rules/cancel-policy-sources.json:140, public/rules/policy-sources.json:127 |
| support.duolingo.com | 3 | 3 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:169, rules/cancel-policy-semantic-state.json:351, rules/cancel-policy-sources.json:169 |
| support.example.com | 3 | 1 | other | T3-content-static | third_party | scripts/test-policy-vendor-candidates.js:105, scripts/test-policy-vendor-candidates.js:110, scripts/test-policy-vendor-candidates.js:146 |
| support.fubo.tv | 23 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:201, public/rules/cancel-policy-sources.json:205, public/rules/policy-sources.json:192 |
| support.google.com | 53 | 18 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:217, public/rules/cancel-policy-sources.json:221, public/rules/cancel-policy-sources.json:491 |
| support.grammarly.com | 24 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:226, public/rules/cancel-policy-sources.json:229, public/rules/policy-sources.json:217 |
| support.lastpass.com | 3 | 3 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:507, rules/cancel-policy-confirmed-baseline.json:304, rules/cancel-policy-sources.json:507 |
| support.microsoft.com | 20 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:308, public/rules/cancel-policy-sources.json:312, public/rules/policy-sources.json:290 |
| support.monday.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:65, docs/reviews/policy-candidate-applicability-20260906.md:35, rules/policy-vendor-candidates.json:255 |
| support.myfitnesspal.com | 19 | 13 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:536, public/rules/cancel-policy-sources.json:545, public/rules/policy-sources.json:480 |
| support.nfl.com | 5 | 5 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:597, rules/cancel-policy-confirmed-baseline.json:367, rules/cancel-policy-semantic-state.json:1316 |
| support.nordvpn.com | 20 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:336, public/rules/cancel-policy-sources.json:340, public/rules/policy-sources.json:319 |
| support.patreon.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:565, rules/cancel-policy-confirmed-baseline.json:402, rules/cancel-policy-coverage-state.json:1700 |
| support.reddithelp.com | 11 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:654, public/rules/policy-sources.json:583, public/rules/return-policy-sources.json:581 |
| support.scribd.com | 14 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:401, public/rules/policy-sources.json:367, public/rules/return-policy-sources.json:365 |
| support.spotify.com | 8 | 7 | config_or_data, data_source, docs_content | T3-content-static | third_party | docs/POLICY_SCOPE_REVIEW_20261006.md:17, docs/POLICY_SCOPE_REVIEW_20261006.md:18, public/rules/cancel-policy-sources.json:422 |
| support.squarespace.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:426, public/rules/policy-sources.json:392, public/rules/return-policy-sources.json:390 |
| support.strava.com | 8 | 8 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:430, public/rules/policy-sources.json:396, public/rules/return-policy-sources.json:394 |
| support.substack.com | 21 | 17 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:633, public/rules/policy-sources.json:558, public/rules/policy-sources.json:561 |
| support.surfshark.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:434, public/rules/policy-sources.json:400, public/rules/return-policy-sources.json:398 |
| support.thinkific.com | 9 | 3 | config_or_data, docs_content | T3-content-static | third_party | docs/reviews/policy-candidate-applicability-20260906.json:149, docs/reviews/policy-candidate-applicability-20260906.md:59, rules/policy-vendor-candidates.json:310 |
| support.tidal.com | 22 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:438, public/rules/cancel-policy-sources.json:442, public/rules/policy-sources.json:404 |
| support.wix.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:483, public/rules/policy-sources.json:440, public/rules/return-policy-sources.json:438 |
| support.xbox.com | 15 | 13 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:487, public/rules/policy-sources.json:444, public/rules/return-policy-sources.json:442 |
| support.zoom.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:697, public/rules/policy-sources.json:625, public/rules/return-policy-sources.json:623 |
| surfshark.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:399, rules/trial-policy-confirmed-baseline.json:584, rules/trial-policy-coverage-state.json:1396 |
| telegram.org | 23 | 19 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:658, public/rules/policy-sources.json:591, public/rules/return-policy-sources.json:589 |
| tidal.com | 10 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:441, public/rules/policy-sources.json:408, public/rules/return-policy-sources.json:405 |
| tinder.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:411, rules/trial-policy-confirmed-baseline.json:605, rules/trial-policy-coverage-state.json:1418 |
| todoist.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:419, rules/trial-policy-confirmed-baseline.json:612, rules/trial-policy-coverage-state.json:1440 |
| trial.decide.fyi | 10 | 5 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | README.md:214, README.md:241, README.md:265 |
| tv.youtube.com | 22 | 20 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:495, public/rules/policy-sources.json:452, public/rules/return-policy-sources.json:450 |
| unapproved.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-result-semantics.js:69 |
| vendor.example | 1 | 1 | other | T3-content-static | third_party | scripts/test-policy-vendor-lifecycle.js:94 |
| vercel.com | 2 | 1 | docs_content | T3-content-static | third_party | docs/CLOUDFLARE_ORIGIN_GUARD.md:142, docs/CLOUDFLARE_ORIGIN_GUARD.md:143 |
| wrong.example | 2 | 2 | other | T3-content-static | third_party | scripts/test-policy-evidence-snapshot.js:50, scripts/test-typeform-cancellation-integration.js:44 |
| www.adobe.com | 25 | 21 | config_or_data, data_source, docs_content | T3-content-static | third_party | docs/POLICY_STRENGTHENING_20261006.md:13, public/replay/rulebook-v1/cancel-policy-notary-penalty.json:221, public/replay/rulebook-v1/cancel-policy-notary-penalty.json:427 |
| www.amazon.com | 111 | 21 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:26, public/rules/cancel-policy-sources.json:29, public/rules/cancel-policy-sources.json:30 |
| www.amcplus.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:688, public/rules/policy-sources.json:621, public/rules/return-policy-sources.json:619 |
| www.anthropic.com | 8 | 8 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:111, public/rules/policy-sources.json:101, public/rules/return-policy-sources.json:99 |
| www.apache.org | 2 | 1 | other | T3-content-static | third_party | sdk/LICENSE:3, sdk/LICENSE:195 |
| www.apple.com | 31 | 18 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:47, public/rules/cancel-policy-sources.json:50, public/rules/policy-sources.json:44 |
| www.audible.com | 21 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:66, public/rules/policy-sources.json:57, public/rules/policy-sources.json:60 |
| www.britbox.com | 16 | 16 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:684, public/rules/policy-sources.json:617, public/rules/return-policy-sources.json:615 |
| www.calm.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:83, public/rules/policy-sources.json:77, public/rules/return-policy-sources.json:75 |
| www.canva.com | 38 | 18 | config_or_data, data_source, docs_content | T3-content-static | third_party | docs/POLICY_SCOPE_REVIEW_20261006.md:9, docs/POLICY_SCOPE_REVIEW_20261006.md:10, public/rules/cancel-policy-sources.json:87 |
| www.coursera.org | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:103, rules/trial-policy-confirmed-baseline.json:129, rules/trial-policy-semantic-state.json:271 |
| www.coursera.support | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:115, public/rules/policy-sources.json:105, public/rules/return-policy-sources.json:103 |
| www.crunchyroll.com | 6 | 6 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/trial-policy-sources.json:107, rules/policy-events.ndjson:21, rules/trial-policy-confirmed-baseline.json:136 |
| www.dashlane.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:464, public/rules/return-policy-sources.json:462, public/rules/trial-policy-sources.json:459 |
| www.decide.fyi | 49 | 23 | config_or_data, docs_content, frontend, other | T2-first-party-surface | first_party | DISTRIBUTION.md:16, README.md:22, README.md:640 |
| www.deezer.com | 17 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:133, public/rules/policy-sources.json:123, public/rules/return-policy-sources.json:121 |
| www.discoveryplus.com | 16 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:670, public/rules/cancel-policy-sources.json:671, public/rules/policy-sources.json:604 |
| www.disneyplus.com | 25 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:153, public/rules/cancel-policy-sources.json:177, public/rules/policy-sources.json:135 |
| www.doordash.com | 4 | 2 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:140, public/rules/trial-policy-sources.json:141, rules/trial-policy-sources.json:140 |
| www.dropbox.com | 29 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:164, public/rules/cancel-policy-sources.json:165, public/rules/policy-sources.json:152 |
| www.duolingo.com | 15 | 14 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/policy-sources.json:160, public/rules/return-policy-sources.json:158, public/rules/trial-policy-sources.json:153 |
| www.ea.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:518, public/rules/return-policy-sources.json:516, public/rules/trial-policy-sources.json:495 |
| www.espn.com | 28 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:173, public/rules/cancel-policy-sources.json:176, public/rules/policy-sources.json:164 |
| www.example.com | 2 | 1 | other | T3-content-static | third_party | scripts/test-check-policies.js:944, scripts/test-check-policies.js:956 |
| www.expressvpn.com | 33 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:189, public/rules/cancel-policy-sources.json:192, public/rules/cancel-policy-sources.json:193 |
| www.figma.com | 17 | 17 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:197, public/rules/policy-sources.json:188, public/rules/return-policy-sources.json:186 |
| www.fitbit.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:532, public/rules/policy-sources.json:476, public/rules/return-policy-sources.json:474 |
| www.fubo.tv | 12 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:204, public/rules/policy-sources.json:195, public/rules/return-policy-sources.json:193 |
| www.grammarly.com | 10 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:230, public/rules/policy-sources.json:221, public/rules/return-policy-sources.json:219 |
| www.headspace.com | 12 | 10 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:238, public/rules/policy-sources.json:229, public/rules/return-policy-sources.json:227 |
| www.hellofresh.com | 26 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:242, public/rules/cancel-policy-sources.json:245, public/rules/cancel-policy-sources.json:246 |
| www.help.tinder.com | 33 | 17 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:446, public/rules/cancel-policy-sources.json:449, public/rules/cancel-policy-sources.json:450 |
| www.hulu.com | 19 | 19 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:266, public/rules/policy-sources.json:249, public/rules/return-policy-sources.json:247 |
| www.instacart.com | 32 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:274, public/rules/cancel-policy-sources.json:277, public/rules/cancel-policy-sources.json:278 |
| www.keepersecurity.com | 15 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:519, public/rules/policy-sources.json:472, public/rules/return-policy-sources.json:470 |
| www.krafthaus.app | 1 | 1 | docs_content | T3-content-static | third_party | decide-policy-notaries/README.md:34 |
| www.lastpass.com | 19 | 18 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:515, public/rules/policy-sources.json:468, public/rules/return-policy-sources.json:466 |
| www.linkedin.com | 14 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:290, public/rules/policy-sources.json:273, public/rules/return-policy-sources.json:271 |
| www.masterclass.com | 38 | 20 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:294, public/rules/cancel-policy-sources.json:297, public/rules/cancel-policy-sources.json:298 |
| www.max.com | 6 | 6 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/trial-policy-sources.json:283, rules/policy-events.ndjson:23, rules/trial-policy-confirmed-baseline.json:353 |
| www.microsoft.com | 13 | 11 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:311, public/rules/policy-sources.json:293, public/rules/return-policy-sources.json:291 |
| www.midjourney.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:295, rules/trial-policy-confirmed-baseline.json:367, rules/trial-policy-coverage-state.json:1000 |
| www.mlb.com | 32 | 19 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:601, public/rules/cancel-policy-sources.json:604, public/rules/cancel-policy-sources.json:605 |
| www.myfitnesspal.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:490, public/rules/return-policy-sources.json:488, public/rules/trial-policy-sources.json:475 |
| www.netflix.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:303, rules/trial-policy-confirmed-baseline.json:388, rules/trial-policy-coverage-state.json:977 |
| www.nfl.com | 16 | 16 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:589, public/rules/policy-sources.json:526, public/rules/return-policy-sources.json:524 |
| www.nintendo.com | 13 | 13 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:311, public/rules/return-policy-sources.json:309, public/rules/trial-policy-sources.json:307 |
| www.noom.com | 16 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:332, public/rules/policy-sources.json:315, public/rules/return-policy-sources.json:313 |
| www.notion.com | 12 | 8 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:344, public/rules/cancel-policy-sources.json:347, public/rules/cancel-policy-sources.json:348 |
| www.notion.so | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:323, rules/policy-confirmed-baseline.json:423, rules/policy-semantic-state.json:754 |
| www.npmjs.com | 2 | 2 | docs_content | T3-content-static | third_party | README.md:187, sdk/README.md:9 |
| www.nytimes.com | 14 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:617, public/rules/policy-sources.json:538, public/rules/return-policy-sources.json:536 |
| www.onepeloton.com | 20 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:373, public/rules/cancel-policy-sources.json:376, public/rules/cancel-policy-sources.json:377 |
| www.paramountplus.com | 9 | 7 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:352, public/rules/cancel-policy-sources.json:361, public/rules/trial-policy-sources.json:327 |
| www.patreon.com | 15 | 14 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/policy-sources.json:510, public/rules/return-policy-sources.json:508, public/rules/trial-policy-sources.json:487 |
| www.peacocktv.com | 34 | 18 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:365, public/rules/cancel-policy-sources.json:368, public/rules/cancel-policy-sources.json:369 |
| www.playstation.com | 14 | 14 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:381, public/rules/policy-sources.json:347, public/rules/return-policy-sources.json:345 |
| www.pulsemcp.com | 1 | 1 | config_or_data | T3-content-static | third_party | distribution/mcp-directories.json:159 |
| www.reddit.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:586, public/rules/return-policy-sources.json:584, public/rules/trial-policy-sources.json:552 |
| www.redditinc.com | 6 | 6 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:587, public/rules/return-policy-sources.json:585, public/rules/trial-policy-sources.json:553 |
| www.roblox.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:491, rules/trial-policy-confirmed-baseline.json:493, rules/trial-policy-coverage-state.json:1828 |
| www.scribd.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:363, rules/trial-policy-confirmed-baseline.json:500, rules/trial-policy-coverage-state.json:1229 |
| www.shutterstock.com | 34 | 18 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:405, public/rules/cancel-policy-sources.json:408, public/rules/cancel-policy-sources.json:409 |
| www.siriusxm.com | 31 | 19 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:557, public/rules/cancel-policy-sources.json:560, public/rules/cancel-policy-sources.json:561 |
| www.sling.com | 18 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:417, public/rules/policy-sources.json:383, public/rules/return-policy-sources.json:381 |
| www.smithery.ai | 1 | 1 | other | T3-content-static | third_party | lib/mcp-handler.js:17 |
| www.snap.com | 8 | 8 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:567, public/rules/return-policy-sources.json:565, rules/policy-confirmed-baseline.json:528 |
| www.snapchat.com | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:532, rules/trial-policy-confirmed-baseline.json:535, rules/trial-policy-semantic-state.json:1498 |
| www.spotify.com | 13 | 13 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:388, public/rules/return-policy-sources.json:386, public/rules/trial-policy-sources.json:387 |
| www.squarespace.com | 4 | 4 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:391, rules/trial-policy-confirmed-baseline.json:556, rules/trial-policy-semantic-state.json:984 |
| www.starz.com | 30 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:675, public/rules/cancel-policy-sources.json:679, public/rules/policy-sources.json:608 |
| www.strava.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:395, rules/policy-confirmed-baseline.json:563, rules/policy-semantic-state.json:952 |
| www.todoist.com | 12 | 12 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:454, public/rules/policy-sources.json:420, public/rules/return-policy-sources.json:418 |
| www.twitch.tv | 17 | 15 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:458, public/rules/cancel-policy-sources.json:467, public/rules/policy-sources.json:424 |
| www.uber.com | 32 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:471, public/rules/cancel-policy-sources.json:474, public/rules/cancel-policy-sources.json:475 |
| www.ubisoft.com | 5 | 5 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:577, rules/cancel-policy-confirmed-baseline.json:584, rules/cancel-policy-semantic-state.json:1244 |
| www.w3.org | 1 | 1 | frontend | T3-content-static | third_party | public/index.html:10 |
| www.walmart.com | 16 | 16 | config_or_data, data_source | T3-content-static | third_party | public/rules/cancel-policy-sources.json:479, public/rules/policy-sources.json:436, public/rules/return-policy-sources.json:434 |
| www.washingtonpost.com | 9 | 9 | config_or_data, data_source | T3-content-static | third_party | public/rules/policy-sources.json:554, public/rules/return-policy-sources.json:552, public/rules/trial-policy-sources.json:519 |
| www.weightwatchers.com | 22 | 21 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:549, public/rules/policy-sources.json:494, public/rules/return-policy-sources.json:492 |
| www.wix.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:439, rules/trial-policy-confirmed-baseline.json:668, rules/trial-policy-coverage-state.json:1567 |
| www.wsj.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:515, rules/trial-policy-confirmed-baseline.json:640, rules/trial-policy-coverage-state.json:1958 |
| www.xbox.com | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:443, rules/trial-policy-confirmed-baseline.json:682, rules/trial-policy-coverage-state.json:1544 |
| www.youtube.com | 14 | 12 | config_or_data, data_source, other | T3-content-static | third_party | public/rules/cancel-policy-sources.json:498, public/rules/policy-sources.json:455, public/rules/return-policy-sources.json:453 |
| x.com | 4 | 3 | config_or_data, data_source, docs_content | T3-content-static | third_party | README.md:635, README.md:645, public/rules/trial-policy-sources.json:544 |
| zoom.us | 5 | 5 | config_or_data, data_source | T3-content-static | third_party | public/rules/trial-policy-sources.json:600, rules/trial-policy-confirmed-baseline.json:703, rules/trial-policy-coverage-state.json:2209 |

## 4) Generation Method

```bash
./scripts/generate-project-inventory.sh
```

- URLs are host-normalized (`URL.hostname`) with cleanup for comma-separated URL strings.
- Risk tiers are rule-based and prioritized from runtime-critical to content/static.
- Parse failures are listed in `OUTBOUND_URL_PARSE_ISSUES.md`.
