# Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the SabaLang site; this file is a summary. Format follows Keep a Changelog. Site versions are independent of SabaLang core releases; core version labels and distribution information continue to refer only to published core releases.

## Version Summary

| Version | Date | Highlights |
| --- | --- | --- |
| `[Unreleased]` | — | Full site, playground, and table-based documentation redesign |
| [`0.38.1`](#0381---2027-01-01) | 2027-01-01 | Site only: follow OS color preference on first visit (core remains published v0.38.0) |
| [`0.38.0`](#0380---2026-12-31) | 2026-12-31 | Tracked core v0.38.0, Japanese-canonical docs, CI refresh, visual assets |
| [`0.37.0`](#0370---2026-12-29) | 2026-12-29 | Initial standalone repository split from core |

## [Unreleased]

### Changed

- Synced version labels, download links, exact binary sizes, and install guidance to published releases (`index.html`, `playground.html`, `README(.en).md`, `docs/release-draft(.en).md`): core `v0.39.4` (all-7-IR-VM `property` evaluation-order fix; `v0.39.2`/`v0.39.1` history entries retained), one-line installers (`install.sh` / `install.ps1`), `saba self-update --check`, attached Homebrew/Scoop templates (external tap/bucket unpublished), and VS Code extension `v0.3.4` (`sabalang-vscode-0.3.4.vsix`). No new site release tag created for this docs/version-label sync.
- Redesigned `index.html`, `style.css`, and `main.js` with a 2-column hero, tabbed `.saba` code preview, published `v0.38.0` Go/Rust standalone binary download table + PyPI tab, integrated workflow/docs illustrations, CLI category filter, scrollspy, FAQ accordions, and updated `v0.38.0` / `v0.37.1` changelog entries.
- Updated VS Code extension references to published release `v0.3.2` (`i-mabu.sabalang` / `sabalang-vscode-0.3.2.vsix`) and fixed the `Getting Started (English)` link to `GETTING_STARTED.en.md`.
- Redesigned `playground.html` and `playground.js` into a 2-pane IDE-style workspace with a capability table, line/character count, status pill, and `Ctrl/Cmd+Enter` shortcut while keeping zero network calls and `textContent`-only output.
- Restructured `README`, `CONTRIBUTING`, `SECURITY`, `CHANGELOG`, and `docs/release-draft` (JP/EN) around scannable tables.

## [0.38.1] - 2027-01-01

### Changed

- Match the initial theme to the OS `prefers-color-scheme`, while preserving a saved user choice (Deep Sea / Shallows) on both the landing page and playground.
- Site-only patch version. The latest published core remains `v0.38.0`; core labels and download information are unchanged.

## [0.38.0] - 2026-12-31

- Tracked SabaLang `v0.38.0` and switched install copy to PyPI (`pipx install "sabalang[discord]"`).
- Added banner, explanatory illustrations, flow diagram, `robots.txt`, `sitemap.xml`, relative-link checking, and Japanese-canonical docs.
- Updated CI to Node.js 24 and Python 3.13 with concurrency cancellation and Dependabot grouping.

## [0.37.0] - 2026-12-29

- Initial standalone repository split from core `sabalang/sabalang` and synced with `v0.37.0`.
