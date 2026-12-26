import { renderToString } from 'react-dom/server';
import { pages } from './pages.js';

export { pages };
export function render(key) {
  const { Component } = pages[key];
  return renderToString(<Component />);
}
