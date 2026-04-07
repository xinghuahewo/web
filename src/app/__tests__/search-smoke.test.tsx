import React from 'react';
import { render, screen } from '@testing-library/react';

import SearchPage from '../search/page';

test('search page renders title and empty-state guidance', () => {
  render(<SearchPage />);

  expect(screen.getByText('Search')).toBeInTheDocument();
  expect(screen.getByText('输入关键词以搜索公开内容')).toBeInTheDocument();
});
