import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from './App.jsx';
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
test('renders movies returned by backend', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ok: true, json: async () => [{id: 1, title: 'Inception', year: 2010}]}));
  render(<App />);
  expect(await screen.findByText(/Inception/)).toBeTruthy();
});
