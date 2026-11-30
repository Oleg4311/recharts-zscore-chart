import test from 'node:test'
import assert from 'node:assert'
import { addZScore, isOutlier, mean, stdDev } from '../lib/zscore.ts'

test('mean and population standard deviation', () => {
  const values = [2, 4, 4, 4, 5, 5, 7, 9]
  assert.strictEqual(mean(values), 5)
  assert.strictEqual(stdDev(values), 2)
})

test('addZScore adds a z-score and keeps the source data', () => {
  const source = [2, 4, 4, 4, 5, 5, 7, 9].map((pv) => ({ pv }))
  const result = addZScore(source, 'pv')
  assert.deepStrictEqual(result.map((d) => d.pvZ), [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2])
  assert.strictEqual(source[0].pvZ, undefined)
})

test('constant series gives zero instead of NaN', () => {
  assert.deepStrictEqual(addZScore([{ uv: 3 }, { uv: 3 }], 'uv').map((d) => d.uvZ), [0, 0])
})

test('only |z| strictly above 1 is highlighted', () => {
  assert.deepStrictEqual([-1.5, -1, 0, 1, 1.01, undefined].map(isOutlier), [true, false, false, false, true, false])
})
