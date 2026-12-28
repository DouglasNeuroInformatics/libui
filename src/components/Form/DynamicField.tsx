import { useLayoutEffect, useMemo } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import * as React from 'react';

import type { DynamicFormField, FormDataType, PartialFormDataType } from '@douglasneuroinformatics/libui-form-types';
import { pick } from 'lodash-es';
import { useShallow } from 'zustand/react/shallow';

import { StaticField } from './StaticField.tsx';

import type { FormErrors } from './types.ts';

export type DynamicFieldProps<TData extends FormDataType> = {
  errors: FormErrors<TData>;
  field: DynamicFormField<TData>;
  name: string;
  readOnly?: boolean;
  setErrors: Dispatch<SetStateAction<FormErrors<TData>>>;
  setValues: Dispatch<SetStateAction<PartialFormDataType<TData>>>;
  values: PartialFormDataType<TData>;
};

export const DynamicField = <TData extends FormDataType>({
  field,
  name,
  readOnly,
  setValues,
  values,
  ...props
}: DynamicFieldProps<TData>) => {
  // Select the current deps during render so a changed field never sees the previous field's values.
  const selectDependencies = useShallow((data: typeof values) => pick(data, field.deps));
  const dependentValues = selectDependencies(values);

  const staticField = useMemo(() => {
    return field.render.call(undefined, dependentValues as PartialFormDataType<TData>);
  }, [dependentValues, field.render]);

  // A layout effect, since a date set by the submission of the form can hide this field, and its value must
  // be gone before the form reads its values.
  useLayoutEffect(() => {
    if (!staticField) {
      setValues((prevValues) => ({ ...prevValues, [name]: undefined }));
    }
  }, [staticField]);

  if (!staticField) {
    return null;
  }

  return (
    <StaticField {...props} field={staticField} name={name} readOnly={readOnly} setValues={setValues} values={values} />
  );
};
