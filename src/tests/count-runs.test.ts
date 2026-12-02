import { expect, test } from 'vitest';
import { countRuns } from '@/count-runs';

test('counts consecutive bits in input order', () => {
  expect(countRuns('111001')).toEqual([
    { bit: '1', count: 3 },
    { bit: '0', count: 2 },
    { bit: '1', count: 1 },
  ]);
});

test('groups a repeated bit into a single run', () => {
  expect(countRuns('0000')).toEqual([{ bit: '0', count: 4 }]);
});

test('treats alternating bits as separate runs of one', () => {
  const runs = countRuns('1010');

  expect(runs).toHaveLength(4);
  expect(runs).toEqual([
    { bit: '1', count: 1 },
    { bit: '0', count: 1 },
    { bit: '1', count: 1 },
    { bit: '0', count: 1 },
  ]);
});

test('returns one run for a single bit', () => {
  expect(countRuns('1')).toEqual([{ bit: '1', count: 1 }]);
});

test('returns an empty array for an empty string', () => {
  expect(countRuns('')).toEqual([]);
});
