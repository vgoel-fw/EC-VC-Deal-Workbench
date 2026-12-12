# Clean Git handoff

The archive contains a source tree, not a remote connection or Git history. Extract into a fresh folder. Do not merge in the earlier matter-oriented application, client demonstration files or old exports.

## Before the first commit

1. Obtain the appropriate firm/IP/security approval for the repository and code release. Synthetic data does not by itself authorize a public repository.
2. Start with an approved private repository unless public release is authorized. This package is marked `private` and `UNLICENSED`; those settings do not enforce repository privacy.
3. Build, run the tests and run the data audit. Optionally supply your confidential release-screening file from outside the repository. Review all source and the staged file list.
4. Do not add runtime exports, private data, compiled demos, screenshots, environment files, dependencies or credentials. Ignore rules are included.

## Git-client route

Initialize a new repository from this source folder, select the main branch, review the staged changes, create the initial commit, add the approved remote through your Git client, and push using your own authenticated account. No remote or credentials are supplied here.

## Command-line equivalent

```sh
npm run build
npm test
npm run audit:data

git init -b main
git add .
git diff --cached --stat
git diff --cached
# Review the complete staged changes before continuing.
git commit -m "Add synthetic-data deal workbench prototype"
git remote add origin <YOUR_APPROVED_REPOSITORY_URL>
git push -u origin main
```

The placeholder must be replaced with your approved repository URL; never put access tokens in it. The standalone demo is generated under an ignored build directory. Share or deploy it only through the approved process.

For later changes, repeat the staged-content review and relevant tests. Keep actual sources and institutional positions in an authorized private service, not in this source history.
