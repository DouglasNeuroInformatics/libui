import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';

const ComboboxValue = ({ ...props }: ComboboxPrimitive.Value.Props) => {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
};

export { ComboboxValue };
