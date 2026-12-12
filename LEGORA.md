# Exactly where Legora belongs

## The substantive AI step

Each workbench prepares a `workbench.analysis-job/v1` job. Its requested capabilities are:

- Extraction into a structured term matrix / Tabular Review.
- Comparison of correct document versions and material term changes.
- Cross-document dependency and missing-context analysis.
- Targeted candidate clauses, comments, resolution constructions or evidence requests.
- A critique pass checking source support, negations, exceptions, unintended rights and stale assumptions.

The job carries side, round, jurisdiction, stage, date, current/proposed versions, selected closing, user instructions, admitted source spans and a typed response contract. Withheld source text is not included. The prompts expressly distinguish observation, inference, recommendation and abstention. Synthetic examples are not policy or market terms.

## What runs today

`adapters/legora.manual.cjs` prepares, validates and applies a typed job/result exchange. The browser can export the job and import a response from an authorized workflow. It does NOT submit a job to Legora automatically, establish provider identity, read arbitrary uploaded Word/PDF documents, or prove that a particular API supports the contract.

`Load synthetic output example` produces a deterministic example from invented fixture text. It is visibly labelled as a synthetic output example. It is not a model response, latency measurement, extraction benchmark or real provider call.

Native-document references are null in the local demo. The handoff can support analysis of supplied text, but an approved adapter must resolve authorized native versions before a real Word-document comparison. The app does not claim that filenames or pasted text constitute that comparison.

## Returning a result

The result must echo the job identity and input fingerprint, declare no legal clearance, classify claims, cite exact admitted source/hash/span/quote references, and separate candidate drafting, conforming changes, questions and abstentions. Use the exported result template to supply the schema. Examples and malformed-input tests are in `tests/ai.test.cjs`.

The harness checks schema, bounds, job freshness, workflow identity, exact citations and source bytes. It rejects missing/withheld evidence, hash/span/quote mismatch and unrecognized action fields. A passed check means provenance matched the supplied record, NOT that the legal inference is correct. Candidate text remains unreviewed and cannot update approvals, waive conditions, mark evidence completed or release anything.

## The server adapter boundary

`adapters/legora.server.example.cjs` requires caller-supplied authorization and transport callbacks and fails closed if absent or denied. It includes no endpoint, network request, SDK or credentials. It is an integration example, not deployable authentication/authorization infrastructure. Before connecting it, confirm the approved product interfaces, permitted data, retention and routing with the relevant administrators.

A production adapter should authenticate the actual identity, resolve permission-scoped sources on the server, bind a stable version/branch and timestamp, submit via an approved capability, validate responses, and persist the audit trail. It must not trust a browser-supplied matter ID as authorization.

## Institutional knowledge and distribution

Approved client instructions and firm constructions should be retrieved by matter permission, side, jurisdiction, round, topic, stage, scope and effective date. Signed precedent is an observed outcome, not automatically a default position or negotiator preference. No such substantive library is included.

Return the AI's work where the task occurs: Word-oriented candidate text and comments for the drafting lawyer, a concise decision for the partner, a scoped request for the approved specialist, and a closing-specific evidence action for the closing team. The local prototype supplies manual exports; automated distribution requires human approval and a separate authorized integration.
