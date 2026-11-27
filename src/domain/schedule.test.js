import test from 'node:test';
import assert from 'node:assert/strict';
import { coursesOverlap, examConflict, intervalsOverlap, parseTime } from './schedule.js';

test('validates clock values', () => {
  assert.equal(parseTime('09:30'), 570);
  assert.equal(parseTime('25:00'), null);
  assert.equal(parseTime('09:75'), null);
  assert.equal(parseTime('9:3'), null);
});

test('detects overlapping intervals but allows adjacent classes', () => {
  const morning = { start: '09:00', end: '10:30' };
  assert.equal(intervalsOverlap(morning, { start: '10:00', end: '11:00' }), true);
  assert.equal(intervalsOverlap(morning, { start: '10:30', end: '11:00' }), false);
  assert.equal(intervalsOverlap(morning, { start: '11:00', end: '10:00' }), false);
});

test('checks all class slots on matching days', () => {
  const first = { schedule: [{ day: 'شنبه', start: '09:00', end: '10:30' }] };
  assert.equal(coursesOverlap(first, { schedule: [{ day: 'یکشنبه', start: '09:00', end: '10:30' }] }), false);
  assert.equal(coursesOverlap(first, { schedule: [{ day: 'شنبه', start: '10:00', end: '11:00' }] }), true);
  assert.equal(coursesOverlap(first, {}), false);
});

test('distinguishes exam overlap from an unknown time on the same date', () => {
  const first = { exam: { date: '1405/10/13', start: '09:00', end: '11:00' } };
  assert.equal(examConflict(first, { exam: { date: '1405/10/13', start: '10:00', end: '12:00' } }), 'overlap');
  assert.equal(examConflict(first, { exam: { date: '1405/10/13', start: '', end: '' } }), 'same-day');
  assert.equal(examConflict(first, { exam: { date: '1405/10/13', start: '11:00', end: '12:00' } }), null);
  assert.equal(examConflict(first, { exam: { date: '1405/10/14', start: '10:00', end: '12:00' } }), null);
  assert.equal(examConflict(first, {}), null);
});
