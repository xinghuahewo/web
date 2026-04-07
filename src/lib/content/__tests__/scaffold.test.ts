import { describe, expect, test } from 'vitest';

import { buildTemplate, getTargetFilePath, slugifyTitle } from '../scaffold';

describe('content scaffold helpers', () => {
  test('slugifies titles into stable file names', () => {
    expect(slugifyTitle('My First Essay')).toBe('my-first-essay');
  });

  test('builds note template with frontmatter', () => {
    const template = buildTemplate('note', 'weekly-fragment-002', '每周碎片 002');

    expect(template).toContain('title: "每周碎片 002"');
    expect(template).toContain('draft: false');
  });

  test('returns the correct target path for each content type', () => {
    expect(getTargetFilePath('project', 'personal-site-lab')).toContain(
      'content\\projects\\personal-site-lab.mdx',
    );
  });
});
