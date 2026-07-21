import test from 'node:test'
import assert from 'node:assert/strict'
import { countLayers, matchesRecipe } from './game-utils.js'

test('counts prompt layers by tray type', () => {
  assert.deepEqual(countLayers([0, 2, 0, 1, 2]), [2, 1, 2])
})

test('accepts only an exact task recipe', () => {
  assert.equal(matchesRecipe([0, 0, 0, 1, 2, 2], [3, 1, 2]), true)
  assert.equal(matchesRecipe([0, 0, 1, 2, 2, 2], [3, 1, 2]), false)
})
