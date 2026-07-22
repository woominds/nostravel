import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { NTField } from "../NTField";
import "./NTInput.css";

export type NTInputSize = "sm" | "md";

export type NTInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  helperText?: string;
  error?: string;
  optional?: boolean;
  inputSize?: NTInputSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  showPasswordToggle?: boolean;
  counter?: string;
};

export const NTInput = forwardRef<HTMLInputElement, NTInputProps>(
  function NTInput(
    {
      id,
      label,
      helperText,
      error,
      required,
      optional,
      inputSize = "md",
      leadingIcon,
      trailingIcon,
      clearable = false,
      onClear,
      showPasswordToggle = false,
      counter,
      className,
      disabled,
      type = "text",
      value,
      defaultValue,
      ...inputProps
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? `nt-input-${generatedId}`;
    const [passwordVisible, setPasswordVisible] = useState(false);

    const resolvedType =
      showPasswordToggle && type === "password" && passwordVisible ? "text" : type;

    const hasValue =
      typeof value === "string" || typeof value === "number"
        ? String(value).length > 0
        : typeof defaultValue === "string" || typeof defaultValue === "number"
          ? String(defaultValue).length > 0
          : false;

    const describedBy = [
      helperText ? `${inputId}-helper` : "",
      error ? `${inputId}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const rootClasses = [
      "nt-input",
      `nt-input--${inputSize}`,
      error ? "nt-input--error" : "",
      disabled ? "nt-input--disabled" : "",
      leadingIcon ? "nt-input--has-leading" : "",
      trailingIcon || clearable || showPasswordToggle ? "nt-input--has-trailing" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <NTField
        id={inputId}
        label={label}
        helperText={helperText}
        error={error}
        required={required}
        optional={optional}
        counter={counter}
      >
        <div className={rootClasses}>
          {leadingIcon ? (
            <span className="nt-input__icon nt-input__icon--leading" aria-hidden="true">
              {leadingIcon}
            </span>
          ) : null}

          <input
            {...inputProps}
            ref={ref}
            id={inputId}
            className="nt-input__control"
            type={resolvedType}
            required={required}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy || undefined}
          />

          <span className="nt-input__actions">
            {clearable && hasValue && !disabled ? (
              <button
                className="nt-input__action"
                type="button"
                aria-label="Limpiar campo"
                onClick={onClear}
              >
                <X />
              </button>
            ) : null}

            {showPasswordToggle && type === "password" ? (
              <button
                className="nt-input__action"
                type="button"
                aria-label={passwordVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((current) => !current)}
                disabled={disabled}
              >
                {passwordVisible ? <EyeOff /> : <Eye />}
              </button>
            ) : trailingIcon ? (
              <span className="nt-input__icon nt-input__icon--trailing" aria-hidden="true">
                {trailingIcon}
              </span>
            ) : null}
          </span>
        </div>
      </NTField>
    );
  },
);
