# Security boundary

This is a local synthetic-data evaluation system, not an authenticated legal workspace. No confidential data should be entered into a publicly distributed demo.

The browser admits context for reasoning but does not enforce source confidentiality. User-entered reviewer names, evidence and waiver references are attestations, not verified identities or legal authority. Job/result fingerprints and exact-quote checks prevent certain stale/unsupported references; they are not provider authentication or a proof that a claim follows from a quote.

Source text can contain malicious instructions. The prompts instruct the analysis capability to treat it as data, and the result schema accepts no executable actions. The UI escapes text and the demo disables external connections. These are bounded safeguards, not a complete prompt-injection or application-security assessment.

The optional pre-commit hook runs generic data/artifact screening. Enable it only if approved using `git config core.hooksPath .githooks`. It does not inspect all Git history or prove that arbitrary text is nonconfidential. Always review the actual staged changes and remote permissions. Do not copy previous matter-specific files into this repository.

Before production: real server-side authorization before retrieval, an approved provider transport, protected storage/retention, immutable auditing, semantic/citation evaluation, approved Word return paths, human-controlled distribution/release and the firm's security/IP/policy review.
