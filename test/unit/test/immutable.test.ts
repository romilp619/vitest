import im from 'immutable'
import { expect, test } from 'vitest'

test('basic', () => {
  expect(im.List([{ x: 1 }])).toEqual(im.List([{ x: 1 }]))
  expect(im.List([{ x: 1 }])).toEqual(im.List([1]).map((i) => ({ x: i })))
  expect(im.List([{ x: 1 }])).not.toEqual(im.List([{ x: 2 }]))
  expect(im.List([{ x: 1 }])).not.toEqual(im.List([]))
})

test('set pairs each value with a distinct counterpart', () => {
  expect(im.Set([{ a: 1 }, { a: 1 }])).not.toEqual(im.Set([{ a: 1 }, { a: 2 }]))
  expect(im.Set([{ a: 1 }, { a: 2 }])).not.toEqual(im.Set([{ a: 1 }, { a: 1 }]))
  expect(im.Set([im.Map({ a: 1 }), 'foo'])).toEqual(
    im.Set([im.Map({ a: 1 }), expect.stringContaining('fo')]),
  )
  expect(im.Set([im.Map({ a: 1 }), expect.stringContaining('fo')])).toEqual(
    im.Set([im.Map({ a: 1 }), 'foo']),
  )
})
