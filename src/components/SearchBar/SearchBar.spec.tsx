import type { FormEvent } from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { SearchBar } from './SearchBar.tsx';

const TEST_ID = 'search-bar';

describe('SearchBar', () => {
  it('should render', () => {
    render(<SearchBar data-testid={TEST_ID} />);
    expect(screen.getByTestId(TEST_ID)).toBeInTheDocument();
  });
  it('should not submit the form natively when the user presses enter', async () => {
    const isSubmitPrevented = vi.fn((event: FormEvent) => event.nativeEvent.defaultPrevented);
    render(
      <div onSubmit={isSubmitPrevented}>
        <SearchBar />
      </div>
    );
    await userEvent.type(screen.getByRole('searchbox'), 'hello{Enter}');
    expect(isSubmitPrevented).toHaveBeenCalledOnce();
    expect(isSubmitPrevented).toHaveReturnedWith(true);
  });
});
