import { afterEach, expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MOBILE_QUERY } from 'shared/hooks/use-is-mobile.js';
import App from '../../../app/App.jsx';

afterEach(() => vi.unstubAllGlobals());

test('mobile rounds reset scroll on navigation and preserve it during picks', () => {
    const scroll = vi.fn();
    vi.stubGlobal('scrollTo', scroll);
    vi.stubGlobal('scrollY', 120);
    vi.stubGlobal('matchMedia', query => ({
        matches: query === MOBILE_QUERY,
        addEventListener() {},
        removeEventListener() {},
    }));
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Start Quiz' }));
    expect(scroll).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
    expect(screen.getAllByRole('combobox')).toHaveLength(4);
    expect(document.querySelector('.dropzone-content')).toBeNull();

    const picker = screen.getByLabelText('Edit types in Weak-To');
    fireEvent.change(picker, { target: { value: 'Rock' } });
    expect(screen.getByRole('button', { name: 'x2' })).toBeVisible();
    fireEvent.change(picker, { target: { value: 'Rock' } });
    expect(document.querySelector('.dropzone-content')).toBeNull();
    expect(scroll).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Re-select' }));
    expect(scroll).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', { name: 'Start Quiz' })).toBeVisible();
});
