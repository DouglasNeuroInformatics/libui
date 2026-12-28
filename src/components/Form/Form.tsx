import type { Dispatch, FormEvent, ReactElement, ReactNode, SetStateAction } from 'react';
import { Fragment, useEffect, useState } from 'react';

import type { ZodErrorLike, ZodTypeLike } from '@douglasneuroinformatics/libjs';
import type {
  FormContent,
  FormDataType,
  FormFields,
  PartialFormDataType,
  PartialNullableFormDataType
} from '@douglasneuroinformatics/libui-form-types';
import { get, set } from 'lodash-es';
import { twMerge } from 'tailwind-merge';
import type { Promisable } from 'type-fest';

import { useTranslation } from '#hooks';
import { cn } from '#utils';

import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Separator } from '../Separator/Separator.tsx';
import { ErrorMessage } from './ErrorMessage.tsx';
import { FieldsComponent } from './FieldsComponent.tsx';
import { getInitialValues } from './utils.ts';

import type { FieldDependencies, FieldsWithDependencies, GroupsWithDependencies } from './fields.ts';
import type { FormErrors } from './types.ts';

type FormSubmitResult = { errorMessage: string; success: false } | { success: true };

type FormSubmitHandler<TData> = (data: NoInfer<TData>) => Promisable<FormSubmitResult | void>;

type FormProps<TSchema extends ZodTypeLike<FormDataType>, TData extends TSchema['_output'] = TSchema['_output']> = {
  [key: `data-${string}`]: unknown;
  additionalButtons?: {
    left?: ReactNode;
    right?: ReactNode;
  };
  className?: string;
  content: FormContent<TData>;
  customStyles?: {
    resetBtn?: string;
    submitBtn?: string;
  };
  fieldsFooter?: ReactNode;
  id?: string;
  initialValues?: PartialNullableFormDataType<NoInfer<TData>>;
  onBeforeSubmit?: FormSubmitHandler<NoInfer<TData>> | null;
  onError?: (error: ZodErrorLike) => void;
  onSubmit: FormSubmitHandler<NoInfer<TData>>;
  preventResetValuesOnReset?: boolean;

  readOnly?: boolean;
  resetBtn?: boolean;
  revalidateOnBlur?: boolean;
  submitBtnLabel?: string;
  subscribe?: {
    onChange: (
      values: PartialFormDataType<TData>,
      setValues: Dispatch<SetStateAction<PartialFormDataType<TData>>>
    ) => Promisable<void>;
    selector: (values: PartialFormDataType<TData>) => unknown;
  };
  suspendWhileSubmitting?: boolean;
  validationSchema: ZodTypeLike<TData>;
};

type InferredFormProps<TData extends FormDataType, TDeps, TGroups> = Omit<FormProps<ZodTypeLike<TData>>, 'content'> & {
  content: FieldsWithDependencies<TData, TDeps> | GroupsWithDependencies<TData, TGroups>;
};

// Infer literal deps for inline content. Keep the original signature for generic wrappers
// and explicitly typed forms where the individual tuples are no longer available.
type FormComponent = {
  <TData extends FormDataType, const TDeps extends FieldDependencies<TData>, const TGroups extends unknown[]>(
    props: InferredFormProps<TData, TDeps, TGroups>
  ): ReactElement;
  <TSchema extends ZodTypeLike<FormDataType>, TData extends TSchema['_output'] = TSchema['_output']>(
    props: FormProps<TSchema, TData>
  ): ReactElement;
};

const Form: FormComponent = <
  TData extends FormDataType,
  TDeps extends FieldDependencies<TData>,
  TGroups extends unknown[]
>({
  additionalButtons,
  className,
  content,
  customStyles,
  fieldsFooter,
  id,
  initialValues,
  onBeforeSubmit,
  onError,
  onSubmit,
  preventResetValuesOnReset,
  readOnly,
  resetBtn,
  revalidateOnBlur,
  submitBtnLabel,
  subscribe,
  suspendWhileSubmitting,
  validationSchema,
  ...props
}: FormProps<ZodTypeLike<TData>> | InferredFormProps<TData, TDeps, TGroups>) => {
  const { resolvedLanguage, t } = useTranslation('libui');
  const [rootErrors, setRootErrors] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors<TData>>({});
  const [values, setValues] = useState<PartialFormDataType<TData>>(
    initialValues ? getInitialValues(initialValues) : {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  const handleError = (error: ZodErrorLike) => {
    const fieldErrors: FormErrors<TData> = {};
    const rootErrors: string[] = [];
    for (const issue of error.issues) {
      if (issue.path.length > 0) {
        const current = get(fieldErrors, issue.path) as string[] | undefined;
        if (current) {
          current.push(issue.message);
        } else {
          set(fieldErrors, issue.path, [issue.message]);
        }
      } else {
        rootErrors.push(issue.message);
      }
    }
    setErrors(fieldErrors);
    setRootErrors(rootErrors);
    if (onError) {
      onError(error);
    }
  };

  useEffect(() => {
    if (!subscribe) {
      return;
    }
    subscribe.onChange(values, setValues);
  }, [subscribe?.selector(values)]);

  const reset = () => {
    setRootErrors([]);
    setErrors({});
    if (!preventResetValuesOnReset) {
      setValues({});
    }
  };

  const handleResetClick = () => {
    reset();
    if (!preventResetValuesOnReset) {
      // Mounted again, since a field can hold text that it has yet to set as its value.
      setResetCount(resetCount + 1);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await validationSchema.safeParseAsync(values);
    if (!result.success) {
      console.error(result.error.issues);
      handleError(result.error);
      return;
    }
    if (onBeforeSubmit) {
      const beforeSubmitResult = await onBeforeSubmit(result.data);
      if (beforeSubmitResult && !beforeSubmitResult.success) {
        setErrors({});
        setRootErrors([beforeSubmitResult.errorMessage]);
        return;
      }
    }

    try {
      setIsSubmitting(true);
      const [formSubmitResult] = await Promise.all([
        onSubmit(result.data),
        new Promise<void>((resolve) => {
          return suspendWhileSubmitting ? setTimeout(resolve, 500) : resolve();
        })
      ]);
      if (formSubmitResult && !formSubmitResult.success) {
        setErrors({});
        setRootErrors([formSubmitResult.errorMessage]);
        return;
      }
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  const isGrouped = Array.isArray(content);

  const revalidate = () => {
    const hasErrors = Object.keys(errors).length > 0 || rootErrors.length;
    if (hasErrors) {
      validationSchema
        .safeParseAsync(values)
        .then((result) => {
          if (!result.success) {
            handleError(result.error);
          }
        })
        .catch(console.error);
    }
  };

  useEffect(() => {
    setErrors({});
    setRootErrors([]);
  }, [resolvedLanguage]);

  const isSuspended = Boolean(suspendWhileSubmitting && isSubmitting);

  return (
    <form
      autoComplete="off"
      className={twMerge('relative flex w-full flex-col', !isGrouped && 'gap-6', className)}
      id={id}
      onBlur={revalidateOnBlur ? revalidate : undefined}
      onSubmit={(event) => void handleSubmit(event)}
      {...props}
    >
      {isSubmitting && <div className="absolute z-10 h-full w-full cursor-wait" />}
      {isGrouped ? (
        content.map((item, i) => {
          return (
            <Fragment key={i}>
              <div className="flex flex-col gap-6 not-first:pt-8">
                {item.kind === 'block' ? (
                  item.render(values, { t })
                ) : (
                  <Fragment>
                    <div className="flex flex-col gap-1">
                      {item.title && (
                        <Heading className="text-base" variant="h4">
                          {item.title}
                        </Heading>
                      )}
                      {item.description && (
                        <p className="text-muted-foreground text-sm leading-tight italic">{item.description}</p>
                      )}
                    </div>
                    <FieldsComponent
                      errors={errors}
                      fields={item.fields as FormFields<TData>}
                      key={resetCount}
                      readOnly={readOnly}
                      setErrors={setErrors}
                      setValues={setValues}
                      values={values}
                    />
                  </Fragment>
                )}
              </div>
              <Separator className="mt-8" />
            </Fragment>
          );
        })
      ) : (
        <FieldsComponent
          errors={errors}
          fields={content}
          key={resetCount}
          readOnly={readOnly}
          setErrors={setErrors}
          setValues={setValues}
          values={values}
        />
      )}
      {Boolean(rootErrors.length) && (
        <div className="-mt-3">
          <ErrorMessage hideIconOnWrap error={rootErrors} />
        </div>
      )}
      {fieldsFooter}
      <div className="flex w-full gap-3">
        {additionalButtons?.left}
        <Button
          className={cn('flex w-full items-center justify-center gap-2', customStyles?.submitBtn)}
          disabled={readOnly || isSuspended}
          type="submit"
          variant="primary"
        >
          {submitBtnLabel ?? t('form.submit')}
          <svg
            className={cn('hidden h-4 w-4 animate-spin', isSuspended && 'block')}
            fill="none"
            height="24"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </Button>
        {resetBtn && (
          <Button
            className={cn('block w-full', customStyles?.resetBtn)}
            disabled={readOnly}
            type="button"
            variant="secondary"
            onClick={handleResetClick}
          >
            {t('form.reset')}
          </Button>
        )}
        {additionalButtons?.right}
      </div>
    </form>
  );
};

export { Form, type FormProps };
