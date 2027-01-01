![SabaLang banner: a mackerel swimming through navy digital waves with chat bubbles](assets/sabalang-banner.jpg)

# SabaLang Official Site

[日本語](README.md) | [English](README.en.md)

The official site and browser playground for [SabaLang](https://github.com/sabalang/sabalang), a beginner-focused Discord bot language. Built with static HTML, CSS, and JavaScript — no build step required.

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

## Overview

| Item | Details |
| --- | --- |
| Live URL | https://sabalang.vercel.app |
| Playground | https://sabalang.vercel.app/playground (`playground.html` / `playground.js`) |
| Core release tracked | [`v0.39.2`](https://github.com/sabalang/sabalang/releases/tag/v0.39.2) (2027-01-01) |
| Latest site tag | `0.38.1` (site-only; no new site tag for docs/version sync) |
| VS Code extension tracked | [`vscode-sabalang v0.3.4`](https://github.com/sabalang/vscode-sabalang/releases/tag/v0.3.4) |
| Hosting | Vercel project `sabalang` (root directory) |
| Themes | Follow OS `prefers-color-scheme` on first visit; a saved Deep Sea / Shallows choice takes precedence |
| Stack | Static HTML / CSS / JS (zero external scripts, zero build step) |
| Source of truth | Language docs live in [`sabalang/sabalang`](https://github.com/sabalang/sabalang); this site summarizes and links back |
| License | [MIT License](LICENSE) |

## Published v0.39.2 Distribution Summary

Only published releases (`sabalang v0.39.2` and `vscode-sabalang v0.3.4`) are listed on the site.

| Channel | Targets | Python | Notes |
| --- | --- | --- | --- |
| One-line installer | Linux (amd64 / arm64), macOS (arm64), Windows (amd64) | Not required | `install.sh` / `install.ps1` (`SHA256SUMS` check, PATH setup, `saba self-update`) |
| Go standalone binary | Linux (amd64 / arm64), macOS (arm64), Windows (amd64) | Not required | `saba-<os>-<arch>` with `SHA256SUMS` |
| Rust standalone binary | Linux (amd64 / arm64), macOS (arm64), Windows (amd64) | Not required | `saba-rust-<os>-<arch>`; media, Win SQLite write, DAVE/video core* |
| PyPI (reference impl) | Python 3.11+ | Required | `pipx install "sabalang[discord]"` (wheel / sdist available) |
| Homebrew / Scoop templates | Release assets | — | `saba.rb`, `saba-rust.rb`, `saba.json`, `saba-rust.json` (external tap/bucket unpublished) |
| VS Code extension | VS Code (`i-mabu.sabalang`) | — | Marketplace or `sabalang-vscode-0.3.4.vsix` release asset |

> *The Rust standalone DAVE and video features (`start_video` / `stop_video`) are mock-tested; live Discord verification is pending.

## Repository Layout

| Path | Purpose |
| --- | --- |
| `index.html` | Official landing page (interactive code preview, v0.39.2 one-line installer/downloads, syntax/CLI filter, safety, examples, runtimes, changelog, FAQ) |
| `playground.html` | Browser-only playground (2-pane workspace and capability table) |
| `style.css` | Shared dark/light ocean-tech design system and responsive layout |
| `main.js` | Theme toggle, copy buttons, tabs, CLI filter, scrollspy, subtle motion |
| `playground.js` | Lexer, basic checker, dry-run simulator, and UI wiring (no network calls) |
| `assets/` | Banner, workflow diagram, and documentation illustrations |
| `test/test_playground.py` | Static safety checks and pure-function unit tests |
| `scripts/check_links.py` | Relative link checker for Markdown and HTML |
| `robots.txt` / `sitemap.xml` / `vercel.json` | SEO and Vercel clean-URL configuration |

## Local Preview & Checks

| Task | Command |
| --- | --- |
| Local preview | `python3 -m http.server 8000 --directory .` |
| JS syntax check | `for f in *.js; do node --check "$f"; done` |
| Unit tests | `python3 -m unittest discover -s test` |
| Relative link check | `python3 scripts/check_links.py` |

## Where to Report Issues

| Scope | Destination |
| --- | --- |
| Site layout, copy, or playground bugs | [This repository's Issues](https://github.com/sabalang/sabalang-site/issues) |
| Core language, binaries, or spec bugs | [`sabalang/sabalang` Issues](https://github.com/sabalang/sabalang/issues) |
| VS Code extension issues | [`sabalang/vscode-sabalang` Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| Security vulnerabilities (private) | Follow [SECURITY.en.md](SECURITY.en.md) |

## Documentation

| Topic | Japanese (canonical) | English |
| --- | --- | --- |
| Contributing | [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) |
| Security policy | [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) |
| Release prep draft | [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) |
| Core manual | [`sabalang/sabalang` README.md](https://github.com/sabalang/sabalang/blob/main/README.md) | [`README.en.md`](https://github.com/sabalang/sabalang/blob/main/README.en.md) |
