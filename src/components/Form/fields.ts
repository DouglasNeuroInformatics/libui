import type {
  DynamicFormField,
  FormBlock,
  FormDataType,
  FormFieldsGroup,
  RequiredFormDataType,
  StaticFormField
} from '@douglasneuroinformatics/libui-form-types';

type FieldDependencies<TData> = { [K in keyof TData]-?: unknown };

// A pre-typed FormContent may have already widened deps to all schema keys.
type DependencyKeys<TData, TDeps> = TDeps extends readonly (infer TKey extends keyof TData)[] ? TKey : keyof TData;

// Infer each deps tuple independently, then use it to narrow the existing dynamic field's input.
// Its output still depends on the field being rendered.
type FieldsWithDependencies<TData extends FormDataType, TDeps> = {
  [K in keyof TData & keyof TDeps]-?:
    | (DynamicFormField<Pick<TData, DependencyKeys<TData, TDeps[K]>>, RequiredFormDataType<TData>[K]> & {
        deps: TDeps[K];
      })
    | StaticFormField<RequiredFormDataType<TData>[K]>;
};

// Infer a separate dependency map for each group. Blocks continue to receive all values.
type GroupsWithDependencies<TData extends FormDataType, TGroups> = {
  [I in keyof TGroups]:
    | FormBlock<TData>
    | (Omit<FormFieldsGroup<TData>, 'fields'> & {
        fields: Partial<FieldDependencies<TData>> & Partial<FieldsWithDependencies<TData, TGroups[I]>>;
      });
};

export type { FieldDependencies, FieldsWithDependencies, GroupsWithDependencies };
