import type { ReactNode } from "react";
import "./NTField.css";

export type NTFieldProps = {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  counter?: string;
  children: ReactNode;
};

export function NTField({
  id,
  label,
  helperText,
  error,
  required = false,
  optional = false,
  counter,
  children,
}: NTFieldProps) {
  const describedBy = [
    helperText ? `${id}-helper` : "",
    error ? `${id}-error` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={error ? "nt-field nt-field--error" : "nt-field"}>
      {label ? (
        <div className="nt-field__label-row">
          <label className="nt-field__label" htmlFor={id}>
            {label}
            {required ? <span className="nt-field__required"> *</span> : null}
            {optional ? <span className="nt-field__optional"> (opcional)</span> : null}
          </label>
          {counter ? <span className="nt-field__counter">{counter}</span> : null}
        </div>
      ) : null}

      <div className="nt-field__control" data-described-by={describedBy || undefined}>
        {children}
      </div>

      {error ? (
        <p className="nt-field__message nt-field__message--error" id={`${id}-error`}>
          {error}
        </p>
      ) : helperText ? (
        <p className="nt-field__message" id={`${id}-helper`}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
