import { describe, expect, test } from 'vitest';
import { getAllEssays, getAllNotes, getAllProjects } from '../queries';

describe('content integration', () => {
  test('loads all first-version content collections', () => {
    expect(getAllNotes().length).toBeGreaterThan(0);
    expect(getAllEssays().length).toBeGreaterThan(0);
    expect(getAllProjects().length).toBeGreaterThan(0);
  });
});
