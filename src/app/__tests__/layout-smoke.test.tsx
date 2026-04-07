import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import RootLayout from '../layout';

test('renders the site shell with primary navigation and footer', () => {
  const markup = renderToStaticMarkup(
    React.createElement(RootLayout, null, React.createElement('div', null, 'body')),
  );
  const parsed = new DOMParser().parseFromString(markup, 'text/html');

  expect(parsed.documentElement.getAttribute('lang')).toBe('zh-CN');
  expect(parsed.body.textContent).toContain('个人实验室');
  expect(parsed.querySelector('nav[aria-label="Primary"]')).not.toBeNull();
  expect(parsed.body.textContent).toContain('Notes');
  expect(parsed.body.textContent).toContain('Essays');
  expect(parsed.body.textContent).toContain('Projects');
  expect(parsed.body.textContent).toContain('About');
  expect(parsed.body.textContent).toContain('一个持续生长的中文数字花园');
});
