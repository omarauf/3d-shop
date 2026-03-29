import { useId } from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { FormBase, type FormControlProps } from "../common/form-base";
import { useFieldContext } from "../context";

type Props = FormControlProps & {
  disabled?: boolean;
  className?: string;
  step?: number;
  min?: number;
  max?: number;
};

export function SliderField({ disabled, className, classNames, min, max, step, ...props }: Props) {
  const id = useId();
  const field = useFieldContext<number>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  const handleChange = (value: number[]) => {
    field.handleChange(value[0] || 0);
  };

  return (
    <FormBase
      id={id}
      classNames={{
        ...classNames,
        label: cn("group-focus-within:text-secondary", classNames?.label),
        wrapper: cn("group", classNames?.wrapper),
      }}
      {...props}
    >
      <Slider
        id={id}
        name={field.name}
        value={[field.state.value ?? 0]}
        min={min}
        max={max}
        step={step}
        onBlur={field.handleBlur}
        onValueChange={handleChange}
        className={cn(className, "transition-none")}
        aria-invalid={isInvalid}
        disabled={disabled}
      />
    </FormBase>
  );
}
