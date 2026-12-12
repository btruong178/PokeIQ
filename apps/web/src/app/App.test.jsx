import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('opens the setup form without the footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Damage Relations' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Start quiz' })).toBeEnabled();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
});
