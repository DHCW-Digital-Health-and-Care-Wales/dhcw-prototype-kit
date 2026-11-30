import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'

import { starterDirectory, startPrototype } from '../helpers.js'

describe('the starter prototype', () => {
  let prototype

  before(async () => {
    prototype = await startPrototype({ prototypeDirectory: starterDirectory })
  })

  after(() => prototype.stop())

  it('shows the starter page', async () => {
    const response = await prototype.get('/')
    assert.equal(response.status, 200)
    assert.match(response.body, /<h1 class="nhsw-h1">Your prototype<\/h1>/)
    assert.match(response.body, /class="nhsw-site-header"/)
    assert.match(response.body, /class="nhsw-phase-banner/)
    assert.match(response.body, /id="maincontent"/)
    assert.match(response.body, /class="nhsw-site-footer"/)
  })

  it('lays the page out in the 960px width container, with the header, banner and footer to match', async () => {
    const { body } = await prototype.get('/')
    assert.match(body, /<div class="nhsw-width-container">/)
    assert.match(body, /nhsw-site-header__container nhsw-site-header__container--width/)
    assert.doesNotMatch(body, /nhsw-fluid-container|__container--fluid/)
  })

  for (const path of ['/stylesheets/main.css', '/scripts/main.js']) {
    it(`serves ${path}`, async () => {
      assert.equal((await prototype.get(path)).status, 200)
    })
  }
})
