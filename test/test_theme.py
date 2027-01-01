# 📌 サイトテーマの初期設定テスト
"""初回訪問ではOS配色を使い、保存済みの明示選択を優先する。"""
import base64
import json
import shutil
import subprocess
import unittest
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent


class InlineScripts(HTMLParser):
    """ページ内のinline scriptを順序を保って集める。"""
    def __init__(self) -> None:
        super().__init__()
        self.scripts: list[str] = []
        self.current: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "script" and not dict(attrs).get("src"):
            self.current = []

    def handle_data(self, data: str) -> None:
        if self.current is not None:
            self.current.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self.current is not None:
            self.scripts.append("".join(self.current))
            self.current = None


NODE_HARNESS = r"""
const vm = require('node:vm');
const pages = process.argv.slice(1).map(encoded => Buffer.from(encoded, 'base64').toString());
const scenarios = [
  {preferred: 'light', saved: null, expected: 'light'},
  {preferred: 'dark', saved: null, expected: 'dark'},
  {preferred: 'dark', saved: 'light', expected: 'light'},
  {preferred: 'light', saved: 'dark', expected: 'dark'},
  {preferred: 'light', saved: 'invalid', expected: 'light'},
  {preferred: 'light', saved: null, throws: true, expected: 'light'},
  {preferred: null, saved: null, noMatchMedia: true, expected: 'dark'},
];
const results = pages.map(script => scenarios.map(scenario => {
  const root = {dataset: {}};
  const context = {
    window: scenario.noMatchMedia ? {} : {
      matchMedia: () => ({matches: scenario.preferred === 'light'})},
    localStorage: {getItem: () => {
      if (scenario.throws) throw new Error('storage unavailable');
      return scenario.saved;
    }},
    document: {documentElement: root},
  };
  vm.runInNewContext(script, context);
  return root.dataset.theme;
}));
console.log(JSON.stringify(results));
"""


class ThemeInitializationTest(unittest.TestCase):
    def test_os_preference_and_saved_choice_on_both_pages(self) -> None:
        node = shutil.which("node")
        self.assertIsNotNone(node, "Node.js でinline初期化コードを検証します")
        scripts: list[str] = []
        for filename in ("index.html", "playground.html"):
            parser = InlineScripts()
            parser.feed((SITE / filename).read_text(encoding="utf-8"))
            theme_script = next(
                (script for script in parser.scripts if "sabalang-theme" in script),
                None,
            )
            self.assertIsNotNone(theme_script, f"{filename} にテーマ初期化がありません")
            self.assertIn("prefers-color-scheme: light", theme_script)
            scripts.append(theme_script)

        encoded = [base64.b64encode(s.encode()).decode() for s in scripts]
        result = subprocess.run(
            [node, "-e", NODE_HARNESS, *encoded],
            capture_output=True, text=True, encoding="utf-8", check=True,
        )
        actual = json.loads(result.stdout)
        expected = ["light", "dark", "light", "dark", "light", "light", "dark"]
        self.assertEqual(actual, [expected, expected])


if __name__ == "__main__":
    unittest.main()
