import { useEffect, useRef, useState } from 'react';

import { toBasicISOString, toLocalISOString } from '@douglasneuroinformatics/libjs';
import type { DateFormField } from '@douglasneuroinformatics/libui-form-types';
import { flushSync } from 'react-dom';
import type { Simplify } from 'type-fest';

import { DatePicker, Input, Label, Popover } from '#components';
import { useTranslation } from '#hooks';

import { FieldGroup } from '../FieldGroup/FieldGroup.tsx';

import type { BaseFieldComponentProps } from '../types.ts';

/** Midnight UTC on the day that `text` names, or undefined if it names none, e.g., '2000-01' or '2000-02-31' */
const parseDate = (text: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return undefined;
  }
  const date = new Date(text);
  // Some browsers roll a day the month does not have over to the next month
  return !Number.isNaN(date.getTime()) && toBasicISOString(date) === text ? date : undefined;
};

export type DateFieldProps = Simplify<BaseFieldComponentProps<Date> & Omit<DateFormField, 'kind'>>;

export const DateField = ({ disabled, error, label, name, readOnly, setError, setValue, value }: DateFieldProps) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState(value ? toBasicISOString(value) : '');

  const inputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation('libui');

  const isSelecting = isDatePickerOpen || isInputFocused;

  const setDate = (date: Date | undefined) => {
    if (date?.getTime() !== value?.getTime()) {
      setValue(date);
    }
  };

  // The date is set once it has been edited, not as it is typed: a dynamic field that depends on it would
  // otherwise be removed, and its value with it, while the text is empty or names another date on the way.
  useEffect(() => {
    if (isSelecting) {
      return;
    }
    const date = parseDate(inputValue);
    if (!date) {
      setInputValue('');
    }
    setDate(date);
  }, [isSelecting]);

  useEffect(() => {
    setInputValue(value ? toBasicISOString(value) : '');
  }, [value]);

  // A form can be submitted while the date is still being edited, by pressing enter or by a tap. This runs
  // before React calls the submit handler of the form, which is then the one that has the new date.
  useEffect(() => {
    const form = inputRef.current?.form;
    const handleSubmit = (event: SubmitEvent) => {
      const date = parseDate(inputValue);
      if (inputValue && !date) {
        event.preventDefault();
        event.stopPropagation();
        setError([t('form.incompleteDate')]);
        inputRef.current?.focus();
        return;
      }
      flushSync(() => setDate(date));
    };
    form?.addEventListener('submit', handleSubmit, { capture: true });
    return () => form?.removeEventListener('submit', handleSubmit, { capture: true });
  });

  return (
    <FieldGroup name={name}>
      <Label htmlFor={name}>{label}</Label>
      <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
        <Popover.Trigger>
          <Input
            autoComplete="off"
            data-testid="date-input"
            disabled={disabled || readOnly}
            name={name}
            placeholder="YYYY-MM-DD"
            ref={inputRef}
            type="text"
            value={inputValue}
            onBlur={() => setIsInputFocused(false)}
            onChange={(event) => setInputValue(event.target.value)}
            onFocus={() => setIsInputFocused(true)}
          />
        </Popover.Trigger>
        <Popover.Content asChild align="start" autofocus={false} className="w-auto">
          <DatePicker
            onSelection={(date) => {
              // The date picker gives midnight in the local time zone, which is the day before in UTC when that is ahead of it
              setInputValue(toLocalISOString(date).split('T')[0]!);
              setIsDatePickerOpen(false);
            }}
          />
        </Popover.Content>
      </Popover>
      <FieldGroup.Error error={error} />
    </FieldGroup>
  );
};
