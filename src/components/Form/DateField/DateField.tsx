import { useEffect, useState } from 'react';

import { toBasicISOString, toLocalISOString } from '@douglasneuroinformatics/libjs';
import type { DateFormField } from '@douglasneuroinformatics/libui-form-types';
import type { Simplify } from 'type-fest';

import { DatePicker, Input, Label, Popover } from '#components';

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

export const DateField = ({ disabled, error, label, name, readOnly, setValue, value }: DateFieldProps) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState(value ? toBasicISOString(value) : '');

  const isSelecting = isDatePickerOpen || isInputFocused;

  const setDate = (date: Date | undefined) => {
    if (date?.getTime() !== value?.getTime()) {
      setValue(date);
    }
  };

  // Set as soon as the text is complete, since pressing enter submits the form before the input loses
  // focus. An incomplete text leaves the date alone, so fields that depend on it stay while it is edited.
  const handleTextChange = (text: string) => {
    setInputValue(text);
    const date = parseDate(text);
    if (date || !text) {
      setDate(date);
    }
  };

  // An initial date with a time of day is reduced to its day
  useEffect(() => {
    setDate(parseDate(inputValue));
  }, []);

  useEffect(() => {
    if (!isSelecting && !parseDate(inputValue)) {
      handleTextChange('');
    }
  }, [isSelecting]);

  useEffect(() => {
    if (value?.getTime() !== parseDate(inputValue)?.getTime()) {
      setInputValue(value ? toBasicISOString(value) : '');
    }
  }, [value]);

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
            type="text"
            value={inputValue}
            onBlur={() => setIsInputFocused(false)}
            onChange={(event) => handleTextChange(event.target.value)}
            onFocus={() => setIsInputFocused(true)}
            onKeyDown={(event) => {
              // The form would submit a date other than the text shown, so the text is discarded, as on blur
              if (event.key === 'Enter' && inputValue && !parseDate(inputValue)) {
                event.preventDefault();
                handleTextChange('');
              }
            }}
          />
        </Popover.Trigger>
        <Popover.Content asChild align="start" autofocus={false} className="w-auto">
          <DatePicker
            onSelection={(date) => {
              // The date picker gives midnight in the local time zone, which is the day before in UTC when that is ahead of it
              handleTextChange(toLocalISOString(date).split('T')[0]!);
              setIsDatePickerOpen(false);
            }}
          />
        </Popover.Content>
      </Popover>
      <FieldGroup.Error error={error} />
    </FieldGroup>
  );
};
