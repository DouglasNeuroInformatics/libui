// Compile-only regression tests for the public Form API. Checked by tsc during lint.
import type { ZodTypeLike } from '@douglasneuroinformatics/libjs';
import type { FormContent, FormDataType } from '@douglasneuroinformatics/libui-form-types';
import { z } from 'zod/v4';

import { Form } from '#components';

const validationSchema = z.object({
  age: z.number(),
  employed: z.boolean(),
  employer: z.string().optional(),
  notes: z.string().optional()
});
const age = { kind: 'number', label: 'Age', variant: 'input' } as const;
const employed = { kind: 'boolean', label: 'Employed', variant: 'checkbox' } as const;
const notes = { kind: 'string', label: 'Notes', variant: 'input' } as const;
const props = { onSubmit: () => {}, validationSchema };

<Form
  {...props}
  content={{
    age,
    employed,
    employer: {
      deps: ['employed'],
      kind: 'dynamic',
      render(data) {
        // @ts-expect-error age is a valid field but is absent from this dependency list.
        data.age;
        return data.employed ? { kind: 'string', label: 'Employer', variant: 'input' } : null;
      }
    },
    notes: {
      deps: ['age', 'employed'] as const,
      kind: 'dynamic',
      render: (data) => {
        // @ts-expect-error A dependency may have no value yet.
        data.age.toFixed();
        // @ts-expect-error An optional field must still be listed to be read.
        data.employer;
        return data.age?.toFixed() && data.employed ? notes : null;
      }
    }
  }}
/>;

<Form
  {...props}
  content={[
    { fields: { age, employed } },
    {
      fields: {
        employer: {
          deps: ['employed'],
          kind: 'dynamic',
          render(data) {
            // @ts-expect-error The group's dynamic field sees only its own dependencies.
            data.age;
            return data.employed ? { kind: 'string', label: 'Employer', variant: 'input' } : null;
          }
        }
      }
    },
    { kind: 'block', render: (data) => data.employer ?? data.age },
    {
      fields: {
        notes: {
          deps: [],
          kind: 'dynamic',
          render: (data) => {
            // @ts-expect-error An empty dependency list exposes no fields.
            data.employed;
            return notes;
          }
        }
      }
    }
  ]}
/>;

// An existing, separately typed content object remains valid.
export function renderForm<T extends FormDataType>(schema: ZodTypeLike<T>, content: FormContent<T>) {
  return <Form content={content} validationSchema={schema} onSubmit={() => {}} />;
}

// @ts-expect-error Dependencies must be schema keys.
<Form
  {...props}
  content={{
    age,
    employed,
    employer: {
      deps: ['missing'],
      kind: 'dynamic',
      render: () => null
    },
    notes
  }}
/>;

<Form
  {...props}
  content={[
    {
      fields: {
        // @ts-expect-error Groups also reject unknown field names.
        missing: age
      }
    }
  ]}
/>;
