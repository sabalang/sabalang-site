# Changelog

All notable changes to SabaLang site are documented here.
The format follows Keep a Changelog and Semantic Versioning.
The site version follows the core SabaLang release; entries below
record what changed on the site for each core version.

## [Unreleased]

### Added

- `robots.txt` and `sitemap.xml` (top page and playground), checked in CI.

### Added

- CI now also checks `style.css`, `og-image.png`, and both READMEs;
  Dependabot is grouped and capped like the other organization
  repositories, and Python bytecode is git-ignored.

### Changed

- Follow core v0.37.1 in the version display and install command.
- Switch the install command to the PyPI form now that 0.37.1 is published.
- Add Open Graph / Twitter card images.
- Document how to run tests and where to report issues.

## [0.37.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
- Synced with the core v0.37.0 site content.
- Fixed the VSIX install instructions to point at the extension
  repository and version 0.3.0.
