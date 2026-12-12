# Sanitization and release scope

This edition was assembled from reusable workflow concepts and generic styling, not by zipping the prior matter-oriented application. Matter-specific rule branches, values and wording were replaced by configurable, invented examples. Prompts are generic and contain no substantive firm policy. The source schema and functions use neutral names.

## Excluded from the source release

Client and counterparty names; actual agreement excerpts and economic values; actual matter/source identifiers and source-document hashes; underlying legal documents; previous compiled application; screenshots; work snapshots and analysis exports; old implementation bundles; baseline/history directories; private configuration; credentials; repository remotes and Git history.

The fresh standalone demonstration is rebuilt only from the invented fixture layer. It is delivered separately and is not included as source or as a committed generated artifact.

## Checks

- Generic repository screening rejects document/binary/export artifacts, private-data locations, local environment files, known credential forms and internal source-location leakage.
- All fixtures must be explicitly classified synthetic; all example source hashes are recomputed from invented text.
- A confidential comparison screen can be provided externally to `scripts/audit.cjs --deny-list <outside-repository-file>`. It must NOT be committed. The initial release comparison criteria were retained outside this package; the report records outcomes without reproducing the criteria.
- The complete deliverable and archive entries are checked separately so ignored files cannot accidentally enter the archive.

This is technical screening, not an assertion that every possible identifier is detectable by patterns. It is not certification of firm-policy compliance, privilege handling, ownership, licensing or authorization to publish. Do not put new real matter data into synthetic fixtures and assume that a label makes it safe.

## Future matter data

Keep it in an approved source/storage service with server-side permissions, retention and audit controls. Local uploads and exports are Git-ignored as an extra safeguard, but a user can override ignore rules. Review staged content and destination permissions before every push. Deleting a secret or client record from the latest commit does not remove it from history; use the approved incident/remediation process if that occurs.
