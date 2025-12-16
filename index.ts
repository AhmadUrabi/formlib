export type Form = {
   title: string,
   subtitle?: string,
   formFields?: FormField[]
   actionList?: ActionButton[]
};

export type FormFieldType = "text" | "number" | "email" | "password" | "select" | "checkbox" | "radio" | "date" | "textarea" | "datetime" | "dropdown";

export enum ValidationResponse {
   Valid,
   Warning,
   Error
}

export type FormValidation = {
   validationFunction: (value: any) => ValidationResponse,
   onValidationMessage?: (response: ValidationResponse) => string
   onValidation?: () => void,
};

export type FormField = {
   title: string,
   subTitle?: string,
   placeholder?: string,
   disabled?: boolean,
   type: FormFieldType,
   value: any,
   renderValue?: (value: any) => any,
   onValueChange?: (value: any) => void,
   validation?: FormValidation,
   visible?: boolean
};

export type ActionButtonType = "primary" | "secondary" | "tertiary" | "danger";

export type ActionButton = {
   title: string,
   onHover?: () => void,
   onClick?: () => void,
   disabled?: boolean
   type?: ActionButtonType
};
