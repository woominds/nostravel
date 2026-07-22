import {
  forwardRef,
  useId,
} from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
} from "react";
import "./NTSwitch.css";

export type NTSwitchSize = "sm" | "md" | "lg";
export type NTSwitchLabelPosition = "left" | "right";

export type NTSwitchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  switchSize?: NTSwitchSize;
  labelPosition?: NTSwitchLabelPosition;
  optional?: boolean;
  containerClassName?: string;
};

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
) {
  return classNames.filter(Boolean).join(" ");
}

export const NTSwitch = forwardRef<HTMLInputElement, NTSwitchProps>(
  function NTSwitch(
    {
      id,
      label,
      description,
      error,
      switchSize = "md",
      labelPosition = "right",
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
    const inputId = id ?? `nt-switch-${generatedId}`;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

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
          "nt-switch-field",
          disabled && "is-disabled",
          hasError && "has-error",
          containerClassName,
        )}
      >
        <label
          className={joinClassNames(
            "nt-switch",
            `nt-switch--${switchSize}`,
            `nt-switch--label-${labelPosition}`,
            disabled && "is-disabled",
            hasError && "has-error",
            className,
          )}
          htmlFor={inputId}
        >
          <span className="nt-switch__control">
            <input
              {...inputProps}
              ref={forwardedRef}
              id={inputId}
              className="nt-switch__input"
              type="checkbox"
              role="switch"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              required={required}
              aria-invalid={ariaInvalid ?? hasError}
              aria-describedby={describedBy}
            />

            <span className="nt-switch__track" aria-hidden="true">
              <span className="nt-switch__thumb" />
            </span>
          </span>

          {(label || description) && (
            <span className="nt-switch__content">
              {label && (
                <span className="nt-switch__label">
                  <span>{label}</span>

                  {required && (
                    <span
                      className="nt-switch__required"
                      aria-label="Obligatorio"
                    >
                      *
                    </span>
                  )}

                  {optional && !required && (
                    <span className="nt-switch__optional">
                      Opcional
                    </span>
                  )}
                </span>
              )}

              {description && (
                <span
                  className="nt-switch__description"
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
            className="nt-switch-field__error"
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

NTSwitch.displayName = "NTSwitch";
