import assert from 'node:assert/strict'
import test from 'node:test'
import { inviteChoices } from '../src/data/yannData.js'
import { MAHAK_WHATSAPP, whatsappReplyUrl } from '../src/data/whatsapp.js'

test('all three choices open a valid WhatsApp reply to Mahak without automatic sending', () => {
  assert.equal(inviteChoices.length, 3)
  assert.match(MAHAK_WHATSAPP, /^1\d{10}$/)
  for (const choice of inviteChoices) {
    const url = new URL(whatsappReplyUrl(choice.message))
    assert.equal(url.origin, 'https://wa.me')
    assert.equal(url.pathname, '/' + MAHAK_WHATSAPP)
    assert.equal(url.searchParams.get('text'), choice.message)
  }
})
test('blank WhatsApp replies are rejected', () => {
  assert.throws(() => whatsappReplyUrl('  '), TypeError)
})
