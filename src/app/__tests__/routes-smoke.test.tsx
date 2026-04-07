import React from 'react';
import { render, screen } from '@testing-library/react';

import HomePage from '../page';
import NotesPage from '../notes/page';

test('home page shows recent notes and essays sections', () => {
  render(<HomePage />);

  expect(screen.getByText('最近笔记')).toBeInTheDocument();
  expect(screen.getByText('最近文章')).toBeInTheDocument();
});

test('notes page renders note entries', () => {
  render(<NotesPage />);

  expect(screen.getByText('这个站的第一个碎片')).toBeInTheDocument();
});
