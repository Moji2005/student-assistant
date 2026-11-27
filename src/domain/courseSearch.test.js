import test from 'node:test';
import assert from 'node:assert/strict';
import { groupCourses, searchCourseGroups } from './courseSearch.js';

const groups = groupCourses([
  { name: 'کامپیوتر', teacher: 'کریمی', offerCode: 'sb-10', code: '123' },
  { name: 'کامپیوتر', teacher: 'احمدی', offerCode: 'sb-11', code: '123' },
  { name: 'ریاضی', teacher: 'احمدی', offerCode: 'sb-12', code: '456' },
]);

test('matches Arabic and Persian letter variants', () => {
  assert.equal(searchCourseGroups(groups, 'كامپيوتر')[0].offers.length, 2);
});

test('filters individual offers by teacher and code', () => {
  assert.equal(searchCourseGroups(groups, 'sb-11')[0].offers.length, 1);
  assert.equal(searchCourseGroups(groups, 'احمدی').length, 2);
  assert.equal(searchCourseGroups(groups, 'not found').length, 0);
});

test('groups equivalent course names and prefers clean spelling', () => {
  const result = groupCourses([{ name: 'ریاضی‌ عمومی' }, { name: 'ریاضی عمومی' }]);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'ریاضی عمومی');
  assert.equal(result[0].offers.length, 2);
});
