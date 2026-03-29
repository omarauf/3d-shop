export * from "./common/form-card";

import { createFormHook } from "@tanstack/react-form";
import { SubmitButton } from "./components/submit-button";
import { fieldContext, formContext } from "./context";
import { CheckboxField } from "./fields/checkbox";
import { CheckboxGroupField } from "./fields/checkbox-group";
import { DateField } from "./fields/date";
import { FileUploadField } from "./fields/file";
import { FileImageUploadField } from "./fields/file-image";
import { InputField } from "./fields/input";
import { NumberField } from "./fields/number";
import { PasswordField } from "./fields/password";
import { RadioField } from "./fields/radio";
import { SelectField } from "./fields/select";
import { SliderField } from "./fields/slider";
import { SliderRangeField } from "./fields/slider-range";
import { TabsField } from "./fields/tab";
import { TextareaField } from "./fields/textarea";

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    Checkbox: CheckboxField,
    CheckboxGroup: CheckboxGroupField,
    Date: DateField,
    File: FileUploadField,
    Image: FileImageUploadField,
    Input: InputField,
    Number: NumberField,
    Password: PasswordField,
    Radio: RadioField,
    Select: SelectField,
    Slider: SliderField,
    SliderRange: SliderRangeField,
    Tabs: TabsField,
    Textarea: TextareaField,
  },
  fieldContext,
  formComponents: {
    SubmitButton,
  },
  formContext,
});
