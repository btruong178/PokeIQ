import { expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';

test('opens the setup form without the footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'PokeIQ' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Start Quiz' })).toBeEnabled();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
});

test('Random Mode swaps manual selection for random defender options', () => {
    render(<App />);
    const toggle = screen.getByRole('switch', { name: 'Random Mode' });
    expect(toggle).toBeChecked();
    fireEvent.click(toggle);
    expect(toggle).not.toBeChecked();
    expect(screen.getByLabelText('Choose a Type')).toBeVisible();
    fireEvent.click(toggle);
    expect(toggle).toBeChecked();
    expect(screen.queryByLabelText('Choose a Type')).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Pokemon' })).toBeInTheDocument();
});

test('turning off random Pokémon mode restores a blank manual selection', () => {
    render(<App />);
    const mode = screen.getByLabelText('Type Mode');
    fireEvent.change(mode, { target: { value: 'Pokemon' } });
    fireEvent.click(screen.getByRole('switch', { name: 'Random Mode' }));
    expect(mode).toHaveValue('Single');
    expect(screen.getByLabelText('Choose a Type')).toHaveValue('');
    expect(screen.queryByRole('option', { name: 'Pokemon' })).not.toBeInTheDocument();
});
