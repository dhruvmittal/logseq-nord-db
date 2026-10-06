import { access, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const requiredFiles = [
  'LICENSE',
  'README.md',
  'icon.svg',
  'main.css',
  'cachyos.css',
  'package.json',
  'integrations/logseq-tabs/README.md',
  'integrations/logseq-tabs/nord-tabs.css',
]

for (const file of requiredFiles) {
  await access(join(root, file))
}

const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
const css = await readFile(join(root, 'main.css'), 'utf8')
const cachyCss = await readFile(join(root, 'cachyos.css'), 'utf8')
const iconSvg = await readFile(join(root, 'icon.svg'), 'utf8')
const tabsCss = await readFile(
  join(root, 'integrations/logseq-tabs/nord-tabs.css'),
  'utf8',
)

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

assert(pkg.name === 'logseq-nord-db', 'Unexpected package name')
assert(pkg.logseq?.id === 'logseq-nord-db', 'Unexpected Logseq plugin ID')
assert(pkg.license === 'MIT', 'The package must declare the MIT license')
assert(
  /^\d+\.\d+\.\d+$/.test(pkg.version),
  'Version must be a plain semantic version',
)
assert(pkg.supportsDB === true, 'supportsDB must be true')
assert(pkg.supportsDBOnly === true, 'supportsDBOnly must be true')
assert(pkg.effect === false, 'The theme must remain effect-free')
assert(
  pkg.logseq?.unsupportedGraphType === 'file',
  'File graphs must be explicitly unsupported',
)
assert(
  iconSvg.includes('<rect width="128" height="128" fill="#2e3440"/>'),
  'The icon must have an opaque full-canvas background',
)
assert(
  !iconSvg.includes('<image') && !iconSvg.includes('data:image'),
  'The icon must remain a native vector without embedded raster images',
)

const themes = pkg.logseq?.themes
assert(Array.isArray(themes) && themes.length >= 2, 'Expected at least two theme entries')
assert(
  themes.some((t) => t.mode === 'light') && themes.some((t) => t.mode === 'dark'),
  'Expected both light and dark registrations',
)

const cssMarkers = [
  'html[data-theme="dark"]',
  'html[data-theme="light"]',
  '--ls-primary-background-color',
  '--lx-gray-01',
  '--rx-logseq-01',
  '--background',
  'a.tag[data-ref="border" i]',
  '.cp__header',
  'tabler-icons',
]

for (const marker of cssMarkers) {
  assert(css.includes(marker), `main.css is missing marker: ${marker}`)
}

for (const marker of [
  'html[data-theme="dark"]',
  '--ls-primary-background-color',
  '--lx-gray-01',
  '--rx-logseq-01',
  '--background',
  'a.tag[data-ref="border" i]',
  '.cp__header',
  'tabler-icons',
]) {
  assert(cachyCss.includes(marker), `cachyos.css is missing marker: ${marker}`)
}

assert(!css.includes('data-uuid='), 'Border styling must not use a tag UUID')
assert(!css.includes('data-refs-self*='), 'Border styling must not use substring tag matching')

assert(
  (css.match(/{/g) ?? []).length === (css.match(/}/g) ?? []).length,
  'main.css has unbalanced braces',
)

assert(
  (cachyCss.match(/{/g) ?? []).length === (cachyCss.match(/}/g) ?? []).length,
  'cachyos.css has unbalanced braces',
)

assert(
  (tabsCss.match(/{/g) ?? []).length === (tabsCss.match(/}/g) ?? []).length,
  'nord-tabs.css has unbalanced braces',
)

console.log(
  `Validated ${pkg.name} ${pkg.version}: adaptive DB theme, titlebar coverage, font protection, and CachyOS variant verified.`,
)
