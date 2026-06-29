import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord ReservFlow', () => {
  render(<App />);
  const title = screen.getByText('Plateforme Pro');
  expect(title).toBeInTheDocument();
});
