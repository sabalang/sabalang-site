# Contributing

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Thank you for your interest in `sabalang/sabalang-site`. The Japanese documentation ([CONTRIBUTING.md](CONTRIBUTING.md)) is canonical.

## Where to Report Issues

| Scope | Destination |
| --- | --- |
| Site layout, copy, or playground bugs | [`sabalang/sabalang-site` Issues](https://github.com/sabalang/sabalang-site/issues) |
| Core language, binaries, IR, or examples | [`sabalang/sabalang` Issues](https://github.com/sabalang/sabalang/issues) |
| VS Code extension | [`sabalang/vscode-sabalang` Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| Security vulnerabilities (private) | Follow [SECURITY.en.md](SECURITY.en.md) |

Include the **version, OS, reproduction steps, and expected vs actual results**. Never paste tokens or personal secrets.

## Pull Request Workflow

| Step | Action |
| --- | --- |
| 1. Branch | Create a working branch from `main` (never push directly to `main`) |
| 2. Edit | Keep changes focused and add tests under `test/` when behavior changes |
| 3. Verify | Run all three checks below locally |
| 4. Open PR | Explain what changed and why, and confirm the `check` CI job passes |

## Local Verification Commands

| Check | Command |
| --- | --- |
| JS syntax | `for f in *.js; do node --check "$f"; done` |
| Unit tests | `python3 -m unittest discover -s test` |
| Relative links | `python3 scripts/check_links.py` |

## Conventions

| Rule | Details |
| --- | --- |
| Canonical language | Japanese (`*.md`) is canonical; English lives in `*.en.md` |
| Release accuracy | Only document already-published core/extension releases |
| Playground safety | No network calls, external scripts, or `innerHTML`; use `textContent` |
| Deployment | Merging into `main` triggers Vercel production deployment |
