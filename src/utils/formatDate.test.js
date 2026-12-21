import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDateTime } from './formatDate.js'

test('formats an order date and time in India time', () => {
  assert.equal(formatDateTime('2026-12-20T03:12:00.000Z'), '20 Dec 2026, 8:42 AM')
})

test('returns an empty string for an invalid date', () => {
  assert.equal(formatDateTime('not-a-date'), '')
})
