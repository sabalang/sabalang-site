# Security Policy

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## Reporting a Vulnerability

Please do not open a public issue for security problems. Never include real tokens or other secrets in a report.

| Priority | Channel | Steps |
| --- | --- | --- |
| 1 (recommended) | GitHub private vulnerability reporting | Open the **Security** tab → **Report a vulnerability** |
| 2 (fallback) | Contact-only issue | Open an issue with no details asking only for a private contact route |

## Scope

| Category | Description | Where to report |
| --- | --- | --- |
| In scope | Secret leakage, unintended external requests/connections, or crafted input causing XSS, crashes, or code execution in `sabalang/sabalang-site` | Private report in this repository |
| Core repo | Vulnerabilities in the language core, standalone binaries, or voice sidecar | [`sabalang/sabalang` SECURITY.en.md](https://github.com/sabalang/sabalang/blob/main/SECURITY.en.md) |
| Extension repo | Vulnerabilities in the VS Code extension | Private report in [`sabalang/vscode-sabalang`](https://github.com/sabalang/vscode-sabalang) |

## Playground Safety Guarantees

| Area | Guarantee |
| --- | --- |
| Network | No `fetch`, `XMLHttpRequest`, `WebSocket`, or `sendBeacon` (enforced by CI) |
| Scripts | Zero external script tags (enforced by CI) |
| Output | Rendered exclusively with `textContent`; no `innerHTML` |
| Secrets | Token-like strings halt execution without echoing or transmitting the value |

## Response

This is a small personal project, so response times may vary. Fixes ship in the next release where feasible.
