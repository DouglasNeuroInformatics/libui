import type { ComponentPropsWithoutRef, FC } from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { OneTimePasswordInput } from './OneTimePasswordInput.tsx';

type Props = ComponentPropsWithoutRef<typeof OneTimePasswordInput>;

const TEST_ID = 'OneTimePasswordInput';

const TestOneTimePasswordInput: FC<Partial<Props>> = (props) => {
  return <OneTimePasswordInput data-testid={TEST_ID} {...(props as Props)} />;
};

describe('OneTimePasswordInput', () => {
  it('should render', () => {
    render(<TestOneTimePasswordInput />);
    expect(screen.getByTestId(TEST_ID)).toBeInTheDocument();
  });

  it('should render each digit input with a numeric input mode', () => {
    render(<TestOneTimePasswordInput />);
    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(6);
    for (const input of inputs) {
      expect(input).toHaveAttribute('inputmode', 'numeric');
    }
  });
});
