# Deal Workbench — synthetic developer edition

The complete **implemented local prototype**, packaged as source rather than a matter-specific HTML file. The three connected tools are the Deal Turn Constructor, Consent Compiler, and Closing Exception Desk. All included examples are invented. No client documents, source excerpts, original deal values, source-document fingerprints, work snapshots, credentials, repository remotes or Git history are included.

**AI-oriented, not falsely connected:** the primary workflow prepares a source-bounded Legora analysis job, imports a typed result, validates source/version/span provenance and freshness, then requires a lawyer decision. The synthetic output button demonstrates that contract without calling a model. Provider access, backend authorization, a live Word add-in and document-management integration are not implemented.

## Run the complete local prototype

Prerequisite: Node.js 20 or later. Building and core tests use only Node built-ins; there is no runtime dependency installation.

```sh
npm run build
npm test
npm run audit:data
npm start
```

Open the loopback address on port 4177 in your browser. The generated `dist/index.html` also works as a standalone file. Build output is deterministic and Git-ignored.

For browser journeys, install the exact development dependency in an approved environment and its browser binary:

```sh
npm install
npx playwright install chromium
npm run test:browser
```

No dependency download or provider connection is attempted by the application. Review and commit the lockfile produced by your authorized dependency installation before enabling CI. The browser dependency is pinned, but no invented dependency integrity/lock metadata is supplied in this source release.

## First useful task

1. Select a synthetic profile, stage, side and reviewer. Example dates are intentionally fictional.
2. Load a synthetic scenario or enter nonconfidential test text. Identify both versions.
3. Choose **Prepare Legora analysis**. Inspect/export the job; no provider request is sent.
4. Use **Load synthetic output example** to exercise the loop, or import a result from an actually authorized external workflow using the specified schema.
5. Review the exact cited spans, questions, candidate language and conforming changes. A passed provenance check is not semantic or legal verification.
6. Record a conditional drafting decision and carry it into approvals. Model only a verified electorate/denominator.
7. In closing, record actual review states separately for each closing. A received item is not completed; even complete local tasks never release signatures or money.
8. Export work explicitly before reloading. The local demo has no persistent database.

The Word handoff is an editable RTF review pack, **not** a tracked-changes DOCX or live Word integration.

## Testing and validation — actual executed evidence

The clean source release was rebuilt and tested independently of the earlier matter-specific prototype. These are **software/workflow tests on invented examples**, not a count of reviewed filings.

| Validation | Executed result | What it establishes |
|---|---|---|
| Core, workflow, AI-contract and privacy checks | **125 passed / 125 executed; 0 failed** | Bounded behavior of the included models, state transitions, analysis contracts and release controls. |
| Browser journeys | **17 passed / 17 executed; 0 failed** | Actual interface flows for job export/import, candidate review, approvals, evidence, snapshots, Word-compatible export and feedback. |
| Browser page errors / external HTTP requests | **0 / 0** | No recorded page errors or external HTTP requests during those journeys; not a full security audit. |
| Fresh archive extraction | **Rebuilt successfully; all 125 core/contract/privacy checks passed again** | The packaged source works without the prior project or its private data. |
| Source, generated demo and final archive screening | **No matches to the confidential comparison criteria used for release** | No detected prior identifiers, distinctive values, original source paths or original document fingerprints. Not a complete de-identification or policy certification. |
| Live AI extraction / large-filings benchmark | **Not performed** | No broad-filings accuracy or model-quality claim is supported. |

### Breadth of the software checks

The tests exercise three invented financing-round profiles and all six stages, cross-matter/date/source isolation, exact source hashing, withheld and fabricated citations, malformed AI responses, version-only review invalidation, proper abstention and provenance labels, vote/price/dilution boundaries, review/waiver gates, separate closing ledgers, snapshot re-review, user-input escaping and exports. The test suite also checks that no provider transport runs without the supplied authorization contract.

A development rerun exposed a test-harness synchronization issue: a snapshot assertion ran before asynchronous file import completed. The runner was corrected to await the completed import; repeated and final runs passed. It is documented rather than hidden in the pass count.

### What we cannot claim

**125 checks do not mean 125 filings.** No real client filing corpus is shipped or evaluated by a live model in this clean edition. The package does not establish accuracy on public filings, unseen transaction documents, independent lawyer judgments, legal sufficiency or human productivity. It would be inaccurate to market it as “tested on a large number of filings” on this evidence alone.

To earn that claim, run a separately authorized benchmark: define the filing/document population and representative stages; hold documents out of development and retrieval; have qualified reviewers label the material issues; execute the actual connected extraction/analysis pipeline; report unique-document and unique-matter counts, field/issue-level errors, abstentions, citation/semantic support and material misses; preserve the failed cases. Publish only aggregate results and approved synthetic/de-identified fixtures, never the source matters by default.

### Reproduce and inspect

`npm test` runs the 125 core/contract/privacy checks. `npm run test:browser` runs the 17 browser journeys once its approved development dependencies are installed. `npm run audit:data` performs generic release screening; confidential comparison criteria, if used, must remain outside the repository. See `docs/VALIDATION.md`, `docs/validation.json`, `docs/validation-browser.json`, the test source and `docs/RELEASE-CHECK.md` for evidence and limits.

## Repository contents

| Location | Responsibility |
|---|---|
| `src/model.js` | Context, version binding, five construction families, review decisions, arithmetic, risk and closing state, snapshots and RTF export. No client-specific branches. |
| `src/ai.js` | Job orchestration, typed-result validation, exact source/span/hash checks, freshness checks, explicit demo result. |
| `prompts/analysis.json` | Substantive extraction/comparison/drafting/critique instructions for an authorized Legora step. |
| `adapters/` | Working manual handoff and a fail-closed server-transport example. No configured endpoint or SDK. |
| `src/ui.js`, template and styles | Unified browser interface, source inspection, manual AI exchange and attorney handoffs. |
| `fixtures/demo.json` | Clearly synthetic profiles, source spans, invented values and availability dates. Not law, market data or approved policy. |
| `scripts/` | Dependency-free build, loopback-only server and release/data screening. |
| `tests/` | New synthetic core, analysis-contract, privacy and browser tests. Historical matter-specific tests are not copied. |
| `docs/` | Architecture, Legora integration responsibilities, sanitization, Git handoff, validation and production limits. |

## What the AI is meant to do

Legora performs substantive extraction, structured term review, document comparison, dependency analysis, targeted drafting and critique through an approved integration. The harness must supply authorized current context, distinguish draft/executed/training status, validate returned references, run deterministic calculations, invalidate stale decisions and distribute reviewable outputs. Institutional retrieval must return applicable approved guidance separately from observed precedent. That retrieval service is not bundled.

Current transport: job/result files. See [the integration guide](docs/LEGORA.md) for what is actually implemented and what remains a production integration. There is no claim of an available undocumented API.

## Push through your own Git connection

Start with a **new approved repository or a new clean source tree**, not the earlier matter-specific bundle or its history. Do not copy previous documents, demo exports or screenshots alongside this package. The package grants no permission to publish proprietary code; `private: true` and `UNLICENSED` are deliberate defaults, not confidentiality controls.

After extracting this source package, use your Git client to initialize a repository, review the staged files, make the first commit, add your approved remote, and push. A command-line equivalent is in [the Git handoff guide](docs/GIT-HANDOFF.md). No remote or credentials are preconfigured. Prefer an approved private repository until firm/IP/security review authorizes otherwise.

## Data and safety boundaries

- Never put real matter data in `fixtures/`, prompts, tests, committed reports or the compiled public demo. `.gitignore` is a safeguard, not proof of confidentiality.
- Private data belongs in an independently approved, authenticated source service, outside the source repository and browser bundle. Do not embed credentials in frontend code.
- Browser source filtering is not an access-control boundary. The server example is not production authorization middleware.
- Source/citation matching does not establish semantic truth, legal sufficiency, completion, consent or waiver effectiveness.
- Reviewer names and evidence entries are user attestations. No identity, funding or signature system verifies them here.
- Local history is mutable application state, not an immutable audit store. Production must implement authorized persistence, retention and review trails.
- Pattern scanning cannot certify firm-policy compliance or code-release rights. See [sanitization scope](docs/SANITIZATION.md).

See [validation](docs/VALIDATION.md) for newly executed results, separate from the prior prototype's counts.
