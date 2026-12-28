import { useState } from 'react';

import { toBasicISOString, toLocalISOString } from '@douglasneuroinformatics/libjs';
import { getByText, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DateField } from './DateField.tsx';

describe('DateField', () => {
  const setError = vi.fn();
  const setValue = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2025, 0, 1, 22));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('should render an input with an empty string value ', () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('');
  });
  it('should allow typing arbitrary text while focused', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    await userEvent.type(input, 'foo');
    expect(input.value).toBe('foo');
  });
  it('should not initially show the datepicker', () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    expect(() => screen.getByTestId('datepicker')).toThrow();
  });
  it('should show the datepicker when the input is clicked', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input = screen.getByRole('textbox');
    expect(() => screen.getByTestId('datepicker')).toThrow();
    await userEvent.click(input);
    expect(screen.getByTestId('datepicker')).toBeInTheDocument();
  });
  it('should discard invalid text when unfocused, once the date picker is closed', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    await userEvent.type(input, 'foo');
    expect(input.value).toBe('foo');
    const datepicker = screen.getByTestId('datepicker');
    await userEvent.click(datepicker);
    expect(datepicker).toBeInTheDocument();
    await userEvent.type(input, 'foo');
    await userEvent.click(screen.getByText('Date'));
    expect(() => screen.getByTestId('datepicker')).toThrow();
    expect(input.value).toBe('');
  });
  it('should not attempt to set the value if the date is invalid', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    await userEvent.type(input, 'foo');
    expect(input.value).toBe('foo');
    await userEvent.click(screen.getByText('Date'));
    expect(input.value).toBe('');
    expect(setValue).not.toHaveBeenCalled();
  });
  it('should attempt to set the value if the user enters a correct date', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    await userEvent.type(input, '2000-01-01');
    await userEvent.click(screen.getByText('Date'));
    expect(input.value).toBe('2000-01-01');
    expect(setValue).toHaveBeenCalledOnce();
    expect(setValue).toHaveBeenCalledWith(new Date('2000-01-01'));
  });
  it('should allow setting the date using the date picker', async () => {
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    let datepicker: HTMLElement;
    let expectedDate: Date;
    let expectedDateString: string;

    await userEvent.click(input);
    datepicker = screen.getByTestId('datepicker');
    await userEvent.click(getByText(datepicker, '1'));
    expectedDate = new Date(new Date().setDate(1));
    expectedDateString = toLocalISOString(expectedDate).split('T')[0]!;
    expect(toBasicISOString(setValue.mock.lastCall?.[0])).toBe(expectedDateString);

    await userEvent.click(input);
    datepicker = screen.getByTestId('datepicker');
    await userEvent.click(getByText(datepicker, '2'));
    expectedDate = new Date(new Date().setDate(2));
    expectedDateString = toLocalISOString(expectedDate).split('T')[0]!;
    expect(toBasicISOString(setValue.mock.lastCall?.[0])).toBe(expectedDateString);
  });
  it('should render the value provided as a prop', () => {
    const today = new Date();
    render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={today} />);
    const input: HTMLInputElement = screen.getByRole('textbox');
    expect(input.value).toBe(toBasicISOString(today));
  });

  describe('with a stored date', () => {
    const StatefulDateField = ({ initialValue }: { initialValue?: Date }) => {
      const [value, setStatefulValue] = useState(initialValue);
      return (
        <>
          <DateField
            label="Date"
            name="date"
            setError={setError}
            setValue={(updatedValue) => {
              setValue(updatedValue);
              setStatefulValue(updatedValue);
            }}
            value={value}
          />
          <button type="button" onClick={() => setStatefulValue(new Date('1990-06-15'))}>
            Autofill
          </button>
          <button type="button" onClick={() => setStatefulValue(undefined)}>
            Reset
          </button>
        </>
      );
    };

    const renderField = (initialValue?: Date) => {
      render(<StatefulDateField initialValue={initialValue} />);
      return screen.getByRole<HTMLInputElement>('textbox');
    };

    it('should set a date as soon as it is typed in full, before the input loses focus', async () => {
      const input = renderField(new Date('2000-01-01'));
      await userEvent.type(input, '{Backspace}2');
      expect(input).toHaveFocus();
      expect(setValue.mock.calls).toStrictEqual([[new Date('2000-01-02')]]);
    });

    it('should keep the date while its text is incomplete, so fields that depend on it are not removed', async () => {
      const input = renderField(new Date('2000-01-01'));
      await userEvent.type(input, '{Backspace}');
      expect(input.value).toBe('2000-01-0');
      expect(setValue).not.toHaveBeenCalled();
    });

    it('should remove the date along with text that is discarded when unfocused', async () => {
      const input = renderField(new Date('2000-01-01'));
      await userEvent.type(input, '{Backspace}');
      await userEvent.click(screen.getByText('Date'));
      expect(input.value).toBe('');
      expect(setValue.mock.calls).toStrictEqual([[undefined]]);
    });

    it('should remove the date when the text is cleared', async () => {
      await userEvent.clear(renderField(new Date('2000-01-01')));
      expect(setValue.mock.calls).toStrictEqual([[undefined]]);
    });

    it('should not take a day that the month does not have for one in the next month', async () => {
      const input = renderField();
      await userEvent.type(input, '2000-02-31');
      await userEvent.click(screen.getByText('Date'));
      expect(input.value).toBe('');
      expect(setValue).not.toHaveBeenCalled();
    });

    it('should show a date that is set or removed elsewhere', async () => {
      const input = renderField();
      await userEvent.click(screen.getByText('Autofill'));
      expect(input.value).toBe('1990-06-15');
      await userEvent.click(screen.getByText('Reset'));
      expect(input.value).toBe('');
    });

    it('should reduce an initial date with a time of day to its day', () => {
      renderField(new Date('2000-01-01T15:30:00Z'));
      expect(setValue.mock.calls).toStrictEqual([[new Date('2000-01-01')]]);
    });
  });

  describe.each(['Asia/Tokyo', 'UTC', 'America/Toronto'])('in the time zone %s', (timeZone) => {
    beforeEach(() => {
      vi.stubEnv('TZ', timeZone);
    });

    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('should set the day clicked in the date picker, not the one before', async () => {
      render(<DateField label="Date" name="date" setError={setError} setValue={setValue} value={undefined} />);
      const input: HTMLInputElement = screen.getByRole('textbox');
      await userEvent.click(input);
      await userEvent.click(getByText(screen.getByTestId('datepicker'), '15'));
      expect(input.value).toBe('2025-01-15');
      expect(setValue.mock.calls).toStrictEqual([[new Date('2025-01-15')]]);
    });
  });
});
