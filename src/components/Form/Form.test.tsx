import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Mock } from 'vitest';
import { z } from 'zod/v4';

import { Form } from './Form.tsx';

describe('Form', () => {
  const testid = 'test-form';
  const onError = vi.fn();
  const onSubmit = vi.fn();

  describe('conditional rendering', () => {
    beforeEach(() => {
      render(
        <Form
          content={{
            a: {
              kind: 'boolean',
              label: 'Field A',
              variant: 'checkbox'
            },
            b: {
              deps: ['a'],
              kind: 'dynamic',
              render: (data) => {
                if (!data?.a) {
                  return null;
                }
                return {
                  kind: 'string',
                  label: 'Field B',
                  variant: 'input'
                };
              }
            }
          }}
          data-testid={testid}
          validationSchema={z
            .object({
              a: z.boolean().default(false),
              b: z.string().optional()
            })
            .refine((data) => !data.a || data.b)}
          onError={onError}
          onSubmit={onSubmit}
        />
      );
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should render', () => {
      expect(screen.getByTestId(testid)).toBeInTheDocument();
    });

    it('should initially display field a, but not field b', () => {
      expect(screen.getByLabelText('Field A')).toBeInTheDocument();
      expect(() => screen.getByLabelText('Field B')).toThrow();
    });

    it('should display field b after checking field a, then remove field b when a is unchecked', () => {
      const a = screen.getByLabelText('Field A');
      expect(a).toHaveAttribute('data-state', 'unchecked');
      fireEvent.click(a);
      expect(a).toHaveAttribute('data-state', 'checked');
      expect(screen.getByLabelText('Field B')).toBeInTheDocument();
      fireEvent.click(a);
      expect(() => screen.getByLabelText('Field B')).toThrow();
    });

    it('should allow submitting the form if field A is not checked', async () => {
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      expect(onError).not.toBeCalled();
    });

    it('should not allow submitting the form if field A has been checked', async () => {
      fireEvent.click(screen.getByLabelText('Field A'));
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onError).toHaveBeenCalledOnce());
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('should allow submitting the form if field A has been checked and then unchecked', async () => {
      const a = screen.getByLabelText('Field A');
      expect(a).toHaveAttribute('data-state', 'unchecked');
      fireEvent.click(a);
      expect(a).toHaveAttribute('data-state', 'checked');
      fireEvent.click(a);
      expect(a).toHaveAttribute('data-state', 'unchecked');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      expect(onError).not.toBeCalled();
    });

    it('should delete the data associated when field b when it is removed from the DOM', async () => {
      const a = screen.getByLabelText('Field A');
      fireEvent.click(a);
      let b: HTMLInputElement = screen.getByLabelText('Field B');
      await userEvent.type(b, 'TEST');
      expect(b.value).toBe('TEST');
      fireEvent.click(a);
      expect(b).not.toBeInTheDocument();
      fireEvent.click(a);
      b = screen.getByLabelText('Field B');
      expect(b).toBeInTheDocument();
      expect(b.value).toBe('');
      fireEvent.click(a);
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      expect(onSubmit.mock.lastCall?.[0].b).toBeUndefined();
    });
  });

  describe('dynamic field deps', () => {
    it('preserves the field value when switching between two active dependencies', () => {
      const form = (key: 'a' | 'b') => (
        <Form
          content={{
            a: { kind: 'boolean', label: 'Field A', variant: 'checkbox' },
            b: { kind: 'boolean', label: 'Field B', variant: 'checkbox' },
            c: {
              deps: [key],
              kind: 'dynamic',
              render: (data) => (data[key] ? { kind: 'string', label: 'Field C', variant: 'input' } : null)
            }
          }}
          initialValues={{ a: true, b: true, c: 'draft' }}
          validationSchema={z.object({ a: z.boolean(), b: z.boolean(), c: z.string().optional() })}
          onSubmit={onSubmit}
        />
      );
      const { rerender } = render(form('a'));
      rerender(form('b'));
      expect(screen.getByLabelText('Field C')).toHaveValue('draft');
    });

    it('stops passing removed dependencies even when the remaining values are unchanged', () => {
      const renderField = vi.fn((_data: { a?: boolean; b?: string }) => null);
      const form = (deps: ('a' | 'b')[]) => (
        <Form
          content={{
            a: { kind: 'boolean', label: 'Field A', variant: 'checkbox' },
            b: { kind: 'string', label: 'Field B', variant: 'input' },
            c: { deps, kind: 'dynamic', render: renderField }
          }}
          initialValues={{ a: true, b: 'text' }}
          validationSchema={z.object({ a: z.boolean(), b: z.string(), c: z.string().optional() })}
          onSubmit={onSubmit}
        />
      );
      const { rerender } = render(form(['a', 'b']));
      expect(renderField.mock.lastCall?.[0]).toStrictEqual({ a: true, b: 'text' });
      rerender(form(['a']));
      expect(renderField.mock.lastCall?.[0]).toStrictEqual({ a: true });
    });

    it('should pass only the values named in deps to the render function', async () => {
      const renderField = vi.fn((data: { a?: boolean; b?: string; c?: string }) => {
        return data.a ? ({ kind: 'string', label: 'Field C', variant: 'input' } as const) : null;
      });
      render(
        <Form
          content={{
            a: { kind: 'boolean', label: 'Field A', variant: 'checkbox' },
            b: { kind: 'string', label: 'Field B', variant: 'input' },
            c: { deps: ['a'], kind: 'dynamic', render: renderField }
          }}
          data-testid={testid}
          validationSchema={z.object({ a: z.boolean().optional(), b: z.string().optional(), c: z.string().optional() })}
          onSubmit={onSubmit}
        />
      );
      await userEvent.type(screen.getByLabelText('Field B'), 'abc');
      fireEvent.click(screen.getByLabelText('Field A'));
      await waitFor(() => expect(screen.getByLabelText('Field C')).toBeInTheDocument());
      expect(renderField.mock.lastCall?.[0]).toStrictEqual({ a: true });
      for (const [data] of renderField.mock.calls) {
        expect(data).not.toHaveProperty('b');
      }
    });
  });

  describe('inline block', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should render arbitrary JSX from a block inlined amongst groups', () => {
      render(
        <Form
          content={[
            {
              fields: {
                name: { kind: 'string', label: 'Name', variant: 'input' }
              },
              title: 'Group A'
            },
            {
              kind: 'block',
              render: () => <div data-testid="inline-block">Hello from a block</div>
            }
          ]}
          data-testid={testid}
          validationSchema={z.object({ name: z.string() })}
          onError={onError}
          onSubmit={onSubmit}
        />
      );
      expect(screen.getByTestId('inline-block')).toHaveTextContent('Hello from a block');
    });

    it('should pass the current form values to the block render function', async () => {
      render(
        <Form
          content={[
            {
              fields: {
                name: { kind: 'string', label: 'Name', variant: 'input' }
              },
              title: 'Group A'
            },
            {
              kind: 'block',
              render: (data) => <div data-testid="inline-block">{data.name ?? '(empty)'}</div>
            }
          ]}
          data-testid={testid}
          validationSchema={z.object({ name: z.string() })}
          onError={onError}
          onSubmit={onSubmit}
        />
      );
      expect(screen.getByTestId('inline-block')).toHaveTextContent('(empty)');
      await userEvent.type(screen.getByLabelText('Name'), 'Jane');
      expect(screen.getByTestId('inline-block')).toHaveTextContent('Jane');
    });
  });

  describe('custom onBeforeSubmit error', () => {
    let onBeforeSubmit: Mock;

    beforeEach(() => {
      onBeforeSubmit = vi.fn();
      render(
        <Form
          content={{
            value: {
              kind: 'number',
              label: 'Value',
              variant: 'input'
            }
          }}
          data-testid={testid}
          validationSchema={z.object({
            value: z.number({ message: 'Please enter a number' })
          })}
          onBeforeSubmit={onBeforeSubmit}
          onError={onError}
          onSubmit={onSubmit}
        />
      );
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should render', () => {
      expect(screen.getByTestId(testid)).toBeInTheDocument();
    });

    it('should not allow submitting the form with a zod error', async () => {
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() =>
        expect(screen.getAllByTestId('error-message-text').map((e) => e.innerHTML)).toMatchObject([
          'Please enter a number'
        ])
      );
      expect(onBeforeSubmit).not.toHaveBeenCalled();
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('should not allow submitting the form with the onBeforeSubmit error', async () => {
      onBeforeSubmit.mockResolvedValueOnce({ errorMessage: 'Invalid!', success: false });
      const field: HTMLInputElement = screen.getByLabelText('Value');
      await userEvent.type(field, '-1');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() =>
        expect(screen.getAllByTestId('error-message-text').map((e) => e.innerHTML)).toMatchObject(['Invalid!'])
      );
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('should allow submitting the form if onBeforeSubmit returns true', async () => {
      onBeforeSubmit.mockResolvedValueOnce({ success: true });
      const field: HTMLInputElement = screen.getByLabelText('Value');
      await userEvent.type(field, '-1');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
    });
  });
  describe('reset button', () => {
    const renderForm = (props?: { preventResetValuesOnReset?: boolean; resetBtn?: boolean }) => {
      render(
        <Form
          content={{
            name: {
              kind: 'string',
              label: 'Name',
              variant: 'input'
            }
          }}
          data-testid={testid}
          validationSchema={z.object({
            name: z.string().min(3, 'Too short')
          })}
          onError={onError}
          onSubmit={onSubmit}
          {...props}
        />
      );
      return screen.getByLabelText<HTMLInputElement>('Name');
    };

    const getResetButton = () => screen.getByRole('button', { name: 'Reset' });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should not render the reset button unless resetBtn is set', () => {
      renderForm();
      expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
    });

    it('should render the reset button when resetBtn is set', () => {
      renderForm({ resetBtn: true });
      expect(getResetButton()).toBeInTheDocument();
    });

    it('should clear the values when the reset button is clicked', async () => {
      const name = renderForm({ resetBtn: true });
      await userEvent.type(name, 'Winston');
      expect(name.value).toBe('Winston');
      await userEvent.click(getResetButton());
      expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('');
    });

    // On a touch device a click can come before the field has set what was typed into it.
    it('should clear a date that is still being typed when the reset button is clicked', async () => {
      render(
        <Form
          resetBtn
          content={{ when: { kind: 'date', label: 'When' } }}
          validationSchema={z.object({ when: z.date().optional() })}
          onSubmit={onSubmit}
        />
      );
      await userEvent.type(screen.getByTestId('date-input'), '2000-01-01');
      fireEvent.click(getResetButton());
      expect(screen.getByTestId<HTMLInputElement>('date-input').value).toBe('');
    });

    it('should not submit the form when the reset button is clicked', async () => {
      const name = renderForm({ resetBtn: true });
      await userEvent.type(name, 'Winston');
      await userEvent.click(getResetButton());
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('should clear the errors when the reset button is clicked', async () => {
      const name = renderForm({ resetBtn: true });
      await userEvent.type(name, 'ab');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() =>
        expect(screen.getAllByTestId('error-message-text').map((e) => e.innerHTML)).toMatchObject(['Too short'])
      );
      await userEvent.click(getResetButton());
      expect(screen.queryAllByTestId('error-message-text')).toHaveLength(0);
    });

    it('should keep the values, but still clear the errors, when preventResetValuesOnReset is set', async () => {
      const name = renderForm({ preventResetValuesOnReset: true, resetBtn: true });
      await userEvent.type(name, 'ab');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() =>
        expect(screen.getAllByTestId('error-message-text').map((e) => e.innerHTML)).toMatchObject(['Too short'])
      );
      await userEvent.click(getResetButton());
      expect(screen.queryAllByTestId('error-message-text')).toHaveLength(0);
      expect(name.value).toBe('ab');
    });

    it('should clear the values after a successful submit, even without the reset button', async () => {
      const name = renderForm();
      await userEvent.type(name, 'Winston');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      await waitFor(() => expect(name.value).toBe(''));
    });

    it('should keep the values after a successful submit when preventResetValuesOnReset is set', async () => {
      const name = renderForm({ preventResetValuesOnReset: true });
      await userEvent.type(name, 'Winston');
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      expect(name.value).toBe('Winston');
    });
  });

  describe('date fields', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it("should render the datetime field when the variant is 'datetime'", () => {
      render(
        <Form
          content={{ when: { kind: 'date', label: 'When', variant: 'datetime' } }}
          validationSchema={z.object({ when: z.date() })}
          onSubmit={onSubmit}
        />
      );
      expect(screen.getByTestId('datetime-date-trigger')).toBeInTheDocument();
      expect(screen.getByTestId('datetime-time-input')).toBeInTheDocument();
      expect(screen.queryByTestId('date-input')).not.toBeInTheDocument();
    });

    it('should render the date-only field when no variant is given', () => {
      render(
        <Form
          content={{ when: { kind: 'date', label: 'When' } }}
          validationSchema={z.object({ when: z.date() })}
          onSubmit={onSubmit}
        />
      );
      expect(screen.getByTestId('date-input')).toBeInTheDocument();
      expect(screen.queryByTestId('datetime-date-trigger')).not.toBeInTheDocument();
      expect(screen.queryByTestId('datetime-time-input')).not.toBeInTheDocument();
    });

    describe('with a field that depends on the date', () => {
      const isAdult = (date?: Date) => date !== undefined && date < new Date('2008-06-01');

      const renderForm = () => {
        render(
          <Form
            content={{
              birth: { kind: 'date', label: 'Birth' },
              job: {
                deps: ['birth'],
                kind: 'dynamic',
                render: ({ birth }) => (isAdult(birth) ? { kind: 'string', label: 'Job', variant: 'input' } : null)
              }
            }}
            initialValues={{ birth: new Date('2007-01-20'), job: 'Nurse' }}
            validationSchema={z.object({ birth: z.date(), job: z.string().optional() })}
            onSubmit={onSubmit}
          />
        );
        return screen.getByTestId<HTMLInputElement>('date-input');
      };

      it('should keep its value while the date is typed again', async () => {
        const input = renderForm();
        await userEvent.clear(input);
        await userEvent.type(input, '2009-01-20');
        await userEvent.clear(input);
        await userEvent.type(input, '2006-01-20{Enter}');
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ birth: new Date('2006-01-20'), job: 'Nurse' });
      });

      it('should not submit its value when the date set by the submission hides it', async () => {
        const input = renderForm();
        await userEvent.clear(input);
        await userEvent.type(input, '2009-01-20{Enter}');
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ birth: new Date('2009-01-20'), job: undefined });
      });

      // An open date picker happens to make React render more before the form reads its values.
      it('should not submit its value either when the date is typed without opening the date picker', async () => {
        const input = renderForm();
        act(() => input.focus());
        await userEvent.clear(input);
        await userEvent.keyboard('2009-01-20{Enter}');
        expect(screen.queryByTestId('datepicker')).not.toBeInTheDocument();
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ birth: new Date('2009-01-20'), job: undefined });
      });
    });

    describe('submitting while the date is being edited', () => {
      const renderForm = () => {
        render(
          <Form
            content={{ when: { kind: 'date', label: 'When' } }}
            initialValues={{ when: new Date('2000-01-01') }}
            validationSchema={z.object({ when: z.date().optional() })}
            onSubmit={onSubmit}
          />
        );
        return screen.getByTestId<HTMLInputElement>('date-input');
      };

      it('should submit the date just typed, not the one it replaces', async () => {
        const input = renderForm();
        await userEvent.clear(input);
        await userEvent.type(input, '1985-07-20{Enter}');
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ when: new Date('1985-07-20') });
      });

      // As by a tap on the submit button, which may neither move the focus nor close the date picker first.
      it('should submit the date just typed however the form is submitted', async () => {
        const input = renderForm();
        await userEvent.clear(input);
        await userEvent.type(input, '1985-07-20');
        fireEvent.submit(input.form!);
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ when: new Date('1985-07-20') });
      });

      it('should submit no date once the text is cleared', async () => {
        const input = renderForm();
        await userEvent.clear(input);
        await userEvent.type(input, '{Enter}');
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ when: undefined });
      });

      it('should ask for a full date instead of submitting the one an incomplete one replaces', async () => {
        const input = renderForm();
        await userEvent.type(input, '{Backspace}{Enter}');
        expect(screen.getByText('Enter a full date as YYYY-MM-DD')).toBeInTheDocument();
        expect(input).toHaveFocus();
        expect(onSubmit).not.toHaveBeenCalled();
        await userEvent.type(input, '5{Enter}');
        await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
        expect(onSubmit).toHaveBeenCalledWith({ when: new Date('2000-01-05') });
      });
    });
  });

  describe('set field exclusive options', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should pass exclusiveOptions from the content to the rendered field', async () => {
      render(
        <Form
          content={{
            symptoms: {
              exclusiveOptions: ['none'],
              kind: 'set',
              label: 'Symptoms',
              options: { headache: 'Headache', nausea: 'Nausea', none: 'None of the above' },
              variant: 'listbox'
            }
          }}
          data-testid={testid}
          validationSchema={z.object({ symptoms: z.set(z.enum(['headache', 'nausea', 'none'])) })}
          onError={onError}
          onSubmit={onSubmit}
        />
      );
      const headache = screen.getByRole('checkbox', { name: 'Headache' });
      const none = screen.getByRole('checkbox', { name: 'None of the above' });
      await userEvent.click(headache);
      await userEvent.click(none);
      expect(headache).toHaveAttribute('data-state', 'unchecked');
      expect(headache).toBeDisabled();
      expect(screen.getByRole('checkbox', { name: 'Nausea' })).toBeDisabled();
      expect(none).toBeEnabled();
      fireEvent.submit(screen.getByTestId(testid));
      await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
      expect(onSubmit).toHaveBeenCalledWith({ symptoms: new Set(['none']) });
    });
  });

  describe('button accessible names', () => {
    const renderForm = (props?: { resetBtn?: boolean; submitBtnLabel?: string }) => {
      render(
        <Form
          content={{ name: { kind: 'string', label: 'Name', variant: 'input' } }}
          data-testid={testid}
          validationSchema={z.object({ name: z.string() })}
          onSubmit={onSubmit}
          {...props}
        />
      );
    };

    it('should name the submit button after its default visible label', () => {
      renderForm();
      expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit');
    });

    it('should name the submit button after a custom submitBtnLabel', () => {
      renderForm({ submitBtnLabel: 'Save' });
      expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit');
      expect(screen.queryByRole('button', { name: 'Submit' })).not.toBeInTheDocument();
    });

    it('should not override the visible text of either button with an aria-label', () => {
      renderForm({ resetBtn: true });
      for (const button of screen.getAllByRole('button')) {
        expect(button).not.toHaveAttribute('aria-label');
      }
    });
  });
});
