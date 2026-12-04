/**
 * @file Verifies the PokeIQ landing page renders without a backend.
 */
import { render, screen } from '@testing-library/react';
import Homepage from './Homepage.jsx';

test('introduces PokeIQ and tells players how to start', () => {
  render(<Homepage />);

  expect(screen.getByRole('heading', { name: 'Welcome' })).toBeInTheDocument();
  expect(screen.getByText(/PokeIQ is a collection of many Pokémon-related quizzes/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Get Started' })).toBeInTheDocument();
});
