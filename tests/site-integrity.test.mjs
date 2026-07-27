import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

const rootDir = process.cwd()
const siteUrl = 'https://hovoypetro.com'

function outputPathFor(routePath) {
  if (routePath === '/') {
    return path.join(rootDir, 'dist', 'index.html')
  }

  return path.join(rootDir, 'dist', routePath.replace(/^\/+|\/+$/g, ''), 'index.html')
}

async function sitemapRoutes() {
  const sitemap = await readFile(path.join(rootDir, 'public', 'sitemap.xml'), 'utf8')
  return [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
}

test('every sitemap route has prerendered HTML with its own canonical URL', async () => {
  const routes = await sitemapRoutes()

  for (const routePath of routes) {
    const html = await readFile(outputPathFor(routePath), 'utf8')
    const expectedCanonical = `${siteUrl}${routePath}`

    assert.match(
      html,
      new RegExp(`<link rel="canonical" href="${expectedCanonical.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`),
      `Expected ${routePath} to use its own canonical URL`,
    )
  }
})

test('the dissolvable bridge plug is a standalone prerendered product page', async () => {
  const html = await readFile(
    outputPathFor('/well-completion/dissolvable-bridge-plug'),
    'utf8',
  )

  assert.match(html, /<h1>Dissolvable Bridge Plug<\/h1>/)
  assert.match(html, /Dissolvable Bridge Plug Supplier/)
  assert.doesNotMatch(html, /<h1>Dissolvable Frac Plug<\/h1>/)
})

test('the frac plug versus bridge plug guide links both product intents', async () => {
  const html = await readFile(outputPathFor('/resources/frac-plug-vs-bridge-plug'), 'utf8')

  assert.match(html, /<h1>Dissolvable Frac Plug vs Bridge Plug<\/h1>/)
  assert.match(html, /href="\/well-completion\/dissolvable-bridge-plug"/)
  assert.match(html, /href="\/well-completion\/dissolvable-frac-plug"/)
})

test('the corrosion coupon page includes selection, traceability, and current standards context', async () => {
  const html = await readFile(
    outputPathFor('/corrosion-monitoring/corrosion-coupons'),
    'utf8',
  )

  assert.match(html, /corrosion-coupon-family-[A-Za-z0-9_-]+\.jpg/)
  assert.match(html, /Select geometry from the monitoring objective/)
  assert.match(html, /ASTM G1-25/)
  assert.match(html, /NACE SP0775-2023/)
  assert.match(html, /href="\/resources\/corrosion-coupon-selection-guide"/)
  assert.doesNotMatch(html, /ASTM G4/)
})

test('well completion pages use partner product photography and qualified parameters', async () => {
  const bridgeHtml = await readFile(
    outputPathFor('/well-completion/dissolvable-bridge-plug'),
    'utf8',
  )
  const fracHtml = await readFile(
    outputPathFor('/well-completion/dissolvable-frac-plug'),
    'utf8',
  )
  const combinedHtml = `${bridgeHtml}\n${fracHtml}`

  assert.match(bridgeHtml, /partner-dissolvable-bridge-plug\.jpg/)
  assert.match(fracHtml, /partner-all-metal-dissolvable-plug\.jpg/)
  assert.match(combinedHtml, /30°C–150°C/)
  assert.doesNotMatch(combinedHtml, /350°F|48–168 hours|30-50%/)
})
