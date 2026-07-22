import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
} from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
} from "react";
import { Check, Minus } from "lucide-react";
import "./NTCheckbox.css";

export type NTCheckboxSize = "sm" | "md" | "lg";

export type NTCheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  checkboxSize?: NTCheckboxSize;
  indeterminate?: boolean;
  optional?: boolean;
  containerClassName?: string;
};

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
) {
  return classNames.filter(Boolean).join(" ");
}

export const NTCheckbox = forwardRef<HTMLInputElement, NTCheckboxProps>(
  function NTCheckbox(
    {
      id,
      label,
      description,
      error,
      checkboxSize = "md",
      indeterminate = false,
      optional = false,
      required = false,
      disabled = false,
      checked,
      defaultChecked,
      className,
      containerClassName,
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      ...inputProps
    },
    forwardedRef,
  ) {
    const generatedId = useId();
    const inputId = id ?? `nt-checkbox-${generatedId}`;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

    const internalRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(
      forwardedRef,
      () => internalRef.current as HTMLInputElement,
    );

    useEffect(() => {
      if (!internalRef.current) return;

      internalRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    const hasError =
      error !== undefined &&
      error !== null &&
      error !== false;

    const describedBy =
      [
        ariaDescribedBy,
        description ? descriptionId : null,
        hasError ? errorId : null,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div
        className={joinClassNames(
          "nt-checkbox-field",
          disabled && "is-disabled",
          hasError && "has-error",
          containerClassName,
        )}
      >
        <label
          className={joinClassNames(
            "nt-checkbox",
            `nt-checkbox--${checkboxSize}`,
            disabled && "is-disabled",
            hasError && "has-error",
            indeterminate && "is-indeterminate",
            className,
          )}
          htmlFor={inputId}
        >
          <span className="nt-checkbox__control">
            <input
              {...inputProps}
              ref={internalRef}
              id={inputId}
              className="nt-checkbox__input"
              type="checkbox"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              required={required}
              aria-invalid={ariaInvalid ?? hasError}
              aria-describedby={describedBy}
            />

            <span className="nt-checkbox__box" aria-hidden="true">
              <Check
                className="nt-checkbox__check-icon"
                strokeWidth={3}
              />

              <Minus
                className="nt-checkbox__minus-icon"
                strokeWidth={3}
              />
            </span>
          </span>

          {(label || description) && (
            <span className="nt-checkbox__content">
              {label && (
                <span className="nt-checkbox__label">
                  <span>{label}</span>

                  {required && (
                    <span
                      className="nt-checkbox__required"
                      aria-label="Obligatorio"
                    >
                      *
                    </span>
                  )}

                  {optional && !required && (
                    <span className="nt-checkbox__optional">
                      Opcional
                    </span>
                  )}
                </span>
              )}

              {description && (
                <span
                  className="nt-checkbox__description"
                  id={descriptionId}
                >
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

        {hasError && (
          <span
            className="nt-checkbox-field__error"
            id={errorId}
            role="alert"
          >
            {error}
          </span>
        )}
      </div>
    );
  },
);

NTCheckbox.displayName = "NTCheckbox";