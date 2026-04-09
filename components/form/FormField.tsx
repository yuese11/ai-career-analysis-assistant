import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseFieldProps {
  label: string;
  required?: boolean;
  hint?: string;
}

interface InputFieldProps extends BaseFieldProps {
  as?: "input";
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
}

interface TextareaFieldProps extends BaseFieldProps {
  as: "textarea";
  textareaProps?: TextareaHTMLAttributes<HTMLTextAreaElement>;
}

interface SelectFieldProps extends BaseFieldProps {
  as: "select";
  children: ReactNode;
  selectProps?: SelectHTMLAttributes<HTMLSelectElement>;
}

type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

export function FormField(props: FormFieldProps) {
  const commonClassName =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  return (
    <label className="block">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <span>{props.label}</span>
        {props.required ? <span className="text-brand-600">*</span> : null}
      </div>
      {props.hint ? <p className="mt-1 text-xs text-slate-500">{props.hint}</p> : null}

      {props.as === "textarea" ? (
        <textarea className={`${commonClassName} min-h-28 resize-y`} {...props.textareaProps} />
      ) : props.as === "select" ? (
        <select className={commonClassName} {...props.selectProps}>
          {props.children}
        </select>
      ) : (
        <input className={commonClassName} {...props.inputProps} />
      )}
    </label>
  );
}
