import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as lab from '../src/lib/archive.js'

const garlic = { id: 402, name: 'Roasted Garlic', author: 'miso', categories: ['savory'], description: 'Salty', ingredients: ['Miso'], likes: 648, dislikes: 54, noteCount: 83, notes: [] }
const squid = { ...garlic, id: 411, name: 'Squid Ink', author: 'abyss', categories: ['pickled'], ingredients: ['Yuzu'], likes: 118, dislikes: 123 }

test('scores match the design, and an unvoted batch has none', () => {
  assert.equal(lab.scoreOf(garlic), 92)
  assert.equal(lab.scoreOf(squid), 49)
  assert.equal(lab.scoreOf({ likes: 0, dislikes: 0 }), null)
})

test('votes and notes are added on top of the starting numbers', () => {
  const [first] = lab.buildArchive([garlic], { votes: { 402: 'up' }, notes: { 402: [{ id: 'x', text: 'hi' }] }, batches: [] })
  assert.equal(first.likes, 649)
  assert.equal(first.dislikes, 54)
  assert.equal(first.noteCount, 84)
  assert.equal(first.notes[0].text, 'hi')
})

test('a vote can be switched or taken back', () => {
  assert.deepEqual(lab.toggleVote({}, 402, 'up'), { 402: 'up' })
  assert.deepEqual(lab.toggleVote({ 402: 'up' }, 402, 'down'), { 402: 'down' })
  assert.deepEqual(lab.toggleVote({ 402: 'up' }, 402, 'up'), {})
})

test('search covers name, batch number, handle and ingredients', () => {
  const ids = (options) => lab.searchFlavors([garlic, squid], options).map((flavor) => flavor.id)
  assert.deepEqual(ids({ query: 'GARLIC' }), [402])
  assert.deepEqual(ids({ query: '#411' }), [411])
  assert.deepEqual(ids({ query: '@abyss yuzu' }), [411])
  assert.deepEqual(ids({ category: 'savory' }), [402])
  assert.deepEqual(ids({ query: 'garlic', category: 'pickled' }), [])
})

test('the board ranks by likes and new batches get the next number', () => {
  assert.deepEqual(lab.topFlavors([squid, garlic], 1).map((flavor) => flavor.id), [402])
  assert.equal(lab.nextBatchId([squid, garlic]), 412)
})

test('handles and mixes are validated', () => {
  assert.equal(lab.handleProblem('@Chef_Chaos'), '')
  assert.ok(lab.handleProblem('no spaces'))
  assert.deepEqual(Object.keys(lab.mixProblems({ name: '', category: '', mixins: [], description: '' })), ['name', 'mixins', 'category', 'description'])
})

test('makers in the archive cannot be impersonated', () => {
  assert.match(lab.handleProblem('@Miso', ['miso']), /already works here/)
  assert.equal(lab.handleProblem('miso2', ['miso']), '')
})

test('sorting puts unvoted batches last by score, both ways', () => {
  const list = [{ id: 1, score: null, likes: 0 }, { id: 2, score: 90, likes: 5 }, { id: 3, score: 40, likes: 9 }]
  const ids = (sort) => lab.sortFlavors(list, sort).map((flavor) => flavor.id)
  assert.deepEqual(ids('score'), [2, 3, 1])
  assert.deepEqual(ids('cursed'), [3, 2, 1])
  assert.deepEqual(ids('liked'), [3, 2, 1])
  assert.deepEqual(ids('newest'), [3, 2, 1])
  assert.deepEqual(ids(''), [1, 2, 3])
})

test('tastes add up to a ceiling and drive the chaos level', () => {
  assert.deepEqual(lab.blendTaste([[4, 0, 0, 0, 0], [0, 4, 0, 0, 5], [0, 4, 0, 0, 2]]), [4, 5, 0, 0, 5])
  assert.equal(lab.chaosOf([4, 0, 0, 0, 0]).label, 'Suspiciously normal')
  assert.equal(lab.chaosOf([0, 5, 5, 5, 5]).percent, 100)
})

test('related batches share a shelf and never include the batch itself', () => {
  assert.deepEqual(lab.relatedFlavors([garlic, squid], garlic), [])
  assert.deepEqual(lab.relatedFlavors([garlic, { ...squid, categories: ['savory'] }], garlic).map((flavor) => flavor.id), [411])
})
