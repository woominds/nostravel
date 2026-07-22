import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type ChangeEvent,
  type TextareaHTMLAttributes,
} from "react";
import { X } from "lucide-react";
import { NTField } from "../NTField";
import "./NTTextarea.css";

export type NTTextareaSize = "sm" | "md" | "lg";
export type NTTextareaResize = "none" | "vertical" | "both";

export type NTTextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
> & {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  textareaSize?: NTTextareaSize;
  resize?: NTTextareaResize;
  clearable?: boolean;
  autoResize?: boolean;
  showCounter?: boolean;
  minRows?: number;
  maxRows?: number;
  onClear?: () => void;
};

function mergeRefs<T>(
  externalRef: React.ForwardedRef<T>,
  internalRef: React.MutableRefObject<T | null>,
) {
  return (node: T | null) => {
    internalRef.current = node;

    if (typeof externalRef === "function") {
      externalRef(node);
      return;
    }

    if (externalRef) {
      externalRef.current = node;
    }
  };
}

export const NTTextarea = forwardRef<HTMLTextAreaElement, NTTextareaProps>(
  function NTTextarea(
    {
      id,
      label,
      helperText,
      error,
      required = false,
      optional = false,
      disabled = false,
      textareaSize = "md",
      resize = "vertical",
      clearable = false,
      autoResize = false,
      showCounter = false,
      minRows = 3,
      maxRows = 10,
      maxLength,
      value,
      defaultValue,
      className,
      onChange,
      onClear,
      ...textareaProps
    },
    forwardedRef,
  ) {
    const generatedId = useId();
    const textareaId = id ?? `nt-textarea-${generatedId}`;
    const internalRef = useRef<HTMLTextAreaElement | null>(null);

    const currentLength =
      typeof value === "string" || typeof value === "number"
        ? String(value).length
        : typeof defaultValue === "string" || typeof defaultValue === "number"
          ? String(defaultValue).length
          : 0;

    const hasValue =
      value !== undefined
        ? String(value ?? "").length > 0
        : String(defaultValue ?? "").length > 0;

    function resizeTextarea() {
      const textarea = internalRef.current;
      if (!textarea || !autoResize) return;

      const computed = window.getComputedStyle(textarea);
      const lineHeight = Number.parseFloat(computed.lineHeight) || 22;
      const paddingTop = Number.parseFloat(computed.paddingTop) || 0;
      const paddingBottom = Number.parseFloat(computed.paddingBottom) || 0;
      const borderTop = Number.parseFloat(computed.borderTopWidth) || 0;
      const borderBottom = Number.parseFloat(computed.borderBottomWidth) || 0;

      const minHeight =
        lineHeight * minRows +
        paddingTop +
        paddingBottom +
        borderTop +
        borderBottom;

      const maxHeight =
        lineHeight * maxRows +
        paddingTop +
        paddingBottom +
        borderTop +
        borderBottom;

      textarea.style.height = "auto";
      const nextHeight = Math.min(
        Math.max(textarea.scrollHeight, minHeight),
        maxHeight,
      );

      textarea.style.height = `${nextHeight}px`;
      textarea.style.overflowY =
        textarea.scrollHeight > maxHeight ? "auto" : "hidden";
    }

    useEffect(() => {
      resizeTextarea();
    }, [value, defaultValue, autoResize, minRows, maxRows]);

    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
      onChange?.(event);
      requestAnimationFrame(resizeTextarea);
    }

    function handleClear() {
      if (disabled) return;

      if (onClear) {
        onClear();
      } else if (internalRef.current) {
        internalRef.current.value = "";
        internalRef.current.dispatchEvent(
          new Event("input", { bubbles: true }),
        );
      }

      requestAnimationFrame(() => {
        resizeTextarea();
        internalRef.current?.focus();
      });
    }

    const describedBy = [
      helperText ? `${textareaId}-helper` : "",
      error ? `${textareaId}-error` : "",
      showCounter ? `${textareaId}-counter` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const rootClasses = [
      "nt-textarea",
      `nt-textarea--${textareaSize}`,
      `nt-textarea--resize-${autoResize ? "none" : resize}`,
      error ? "nt-textarea--error" : "",
      disabled ? "nt-textarea--disabled" : "",
      clearable ? "nt-textarea--clearable" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const counter =
      showCounter || maxLength
        ? `${currentLength}${maxLength ? `/${maxLength}` : ""}`
        : undefined;

    return (
      <NTField
        id={textareaId}
        label={label}
        helperText={helperText}
        error={error}
        required={required}
        optional={optional}
        counter={counter}
      >
        <div className={rootClasses}>
          <textarea
            {...textareaProps}
            ref={mergeRefs(forwardedRef, internalRef)}
            id={textareaId}
            className="nt-textarea__control"
            disabled={disabled}
            required={required}
            maxLength={maxLength}
            rows={minRows}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy || undefined}
            onChange={handleChange}
          />

          {clearable && hasValue && !disabled ? (
            <button
              className="nt-textarea__clear"
              type="button"
              aria-label="Limpiar contenido"
              tabIndex={-1}
              onClick={handleClear}
            >
              <X aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </NTField>
    );
  },
);
