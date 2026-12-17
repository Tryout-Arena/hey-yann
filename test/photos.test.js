import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { heroPhotos, featurePhoto, extraPhotos, storySections, classifiedItems } from '../src/data/yannData.js'

test('all seven portraits have valid compatible JPEG candidates and an independent fallback', () => {
  const photos = [...heroPhotos, featurePhoto, ...extraPhotos]
  assert.equal(photos.length, 7)
  for (const photo of photos) {
    for (const item of photo.srcSet.split(', ')) {
      const name = item.split(' ')[0]
      const bytes = readFileSync(new URL('../public' + name, import.meta.url))
      assert.deepEqual([...bytes.subarray(0, 2)], [255, 216])
      assert.ok(bytes.length > 1024)
    }
    assert.ok(existsSync(new URL('../public' + photo.fallback, import.meta.url)))
  }
})
test('the shorter story has no removed navigation anchors and keeps three questions', () => {
  assert.equal(storySections.length, 7)
  assert.equal(classifiedItems.length, 3)
  const components = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(components, /YannFile/)
  assert.ok(!storySections.some(({ id }) => id === 'the-file'))
})
