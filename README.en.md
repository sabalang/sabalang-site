![SabaLang banner: a mackerel swimming through navy digital waves with chat bubbles](assets/sabalang-banner.jpg)

# 🐟 SabaLang official site

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](README.md) | [English](README.en.md)

The official site and playground for [SabaLang](https://github.com/sabalang/sabalang), published at https://sabalang.vercel.app.

Static HTML/CSS/JS with no build step. The language documentation in the
core repository is the source of truth; this site is the entrance and summary.

Local preview:

```bash
python3 -m http.server 8000 --directory .
```

## Development

Run the tests before opening a pull request:

```bash
for f in *.js; do node --check "$f"; done
python3 -m unittest discover -s test
```

The language documentation in the
[core repository](https://github.com/sabalang/sabalang) is the source
of truth; this site only summarizes it and links back. Version numbers
shown on the site follow the core release.

Report site bugs and wording problems in this repository's issues.
Language bugs and feature requests belong in the
[core repository](https://github.com/sabalang/sabalang/issues).

## 📚 Documentation

- [Contributing](CONTRIBUTING.en.md) / [Security](SECURITY.en.md)
- [Changelog](CHANGELOG.en.md)
- [Release preparation draft](docs/release-draft.en.md)
