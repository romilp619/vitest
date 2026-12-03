import im from 'immutable'
import { expect, test } from 'vitest'

test('basic', () => {
  expect(im.List([{ x: 1 }])).toEqual(im.List([{ x: 1 }]))
  expect(im.List([{ x: 1 }])).toEqual(im.List([1]).map((i) => ({ x: i })))
  expect(im.List([{ x: 1 }])).not.toEqual(im.List([{ x: 2 }]))
  expect(im.List([{ x: 1 }])).not.toEqual(im.List([]))
})

test('set pairs each value with one counterpart', () => {
  expect(im.Set(['foo', 'foobar'])).not.toEqual(
    im.Set([expect.stringContaining('foo'), expect.stringContaining('xxx')]),
  )
  expect(im.Set(['abc', 'ab', 'a'])).toEqual(
    im.Set([
      expect.stringContaining('a'),
      expect.stringContaining('ab'),
      expect.stringContaining('abc'),
    ]),
  )
  expect(im.Set([im.Map({ a: 1 }), 'foo'])).toEqual(
    im.Set([im.Map({ a: 1 }), expect.stringContaining('fo')]),
  )
  expect(im.Set([im.Map({ a: 1 }), expect.stringContaining('fo')])).toEqual(
    im.Set([im.Map({ a: 1 }), 'foo']),
  )
})
