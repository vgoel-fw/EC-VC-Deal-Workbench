# Architecture and implementation boundaries

## An AI workflow harness, not a document cabinet

The product's unit of work is a reviewed construction and its downstream obligations. An attorney supplies current/proposed versions and instructions. The harness admits the stage-appropriate source spans, prepares a Legora job, validates the returned references, presents candidate work product, and carries the lawyer's decision into approval and closing work. Source inspection supports that action; it is not the primary product.

## Layers

**Interface:** three workbenches share context and state. AI preparation is first-class in each. Output can be edited, copied or exported for Word. There are no external sends.

**Workflow core:** source gating, explicit unknowns, conditional construction starters, arithmetic, reasoned drafting decisions, separate closing ledgers, waiver-reference gates, retained risk dispositions and snapshot handling. Material changes increase the revision; returning to the same wording does not reactivate an old approval. Navigation alone does not invalidate a drafting decision.

**AI orchestration:** instructions for extraction, comparison, structured term review, cross-document reasoning, drafting and critique. Job identity and input fingerprint bind the result to the exact context. A result cannot advance legal approvals or evidence states.

**Provenance validation:** exact source ID, hash, span and quote checks; observed/inferred claims require citations; inferences require rationale; unknown executable-action fields are rejected. This is not a semantic entailment classifier. An inverted inference can still have a real citation, so the critique and responsible lawyer remain essential.

**Data:** a deliberately synthetic local fixture set. Every included source is labelled `synthetic-example`; source hashes cover only that invented text. No original matter records, original source hashes or trained retrieval index are embedded.

## State and forward-looking context

Round, jurisdiction, side, stage and evidence date shape the admitted context. Sources from other profiles, future stages, future dates or explicit exclusions are withheld. Going backward clears later work product, model inputs and attestations while preserving the navigation topic. Source-selection changes reset evidence/scope for re-review. Snapshots are local exports; imports reset current approvals and evidence.

Availability dates in these examples are invented test inputs. A production source service must distinguish document effective date, received date, version/branch identity, source permission and proposal/execution status. None can be inferred reliably from filename alone.

## Deliberate nonfeatures

No live provider, document store, embedding database, backend, authenticated reviewer, email dispatcher, Word add-in, banking connection or electronic signature workflow is hidden in this package. There is no approved substantive playbook. Resolution text is a skeleton; calculations require a verified legal basis; readiness is for lawyer review only.

## Production integration sequence

1. Approved identity and matter-scoped source service, with permission checks BEFORE retrieval.
2. Approved Legora transport using actual supported APIs/connectors or supervised workflow; no credential in the browser.
3. Structured extraction and source-span verification; cite/semantic quality evaluation on genuinely held-out material.
4. Scoped client instructions and approved institutional constructions, with author, approver, scope, effective date and expiry.
5. Real Word return path and authorized owner-specific task delivery.
6. Immutable audit/persistence, retention, incident handling, real-lawyer validation and approved release controls.

The current manual transport is useful for developing the contracts and workflow before those services exist. It is not a substitute for them.
