import assert from 'node:assert/strict';
import test from 'node:test';
import projects from '../dist/validators/project.js';
import tasks from '../dist/validators/task.js';

test('project creation accepts valid data and rejects unknown statuses', () => {
  const input = { name: 'Sample project', user: 'user-1', client: 'client-1', status: 'NOT_STARTED' };
  assert.deepEqual(projects.create.parse(input), input);
  assert.equal(projects.create.safeParse({ ...input, status: 'DRAFT' }).success, false);
});

test('task updates require an id but allow partial fields', () => {
  assert.equal(tasks.update.safeParse({ status: 'COMPLETED' }).success, false);
  assert.deepEqual(tasks.update.parse({ id: 'task-1', status: 'COMPLETED' }), {
    id: 'task-1',
    status: 'COMPLETED',
  });
});
