import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import "./NTButton.css";

export type NTButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type NTButtonSize = "xs" | "sm" | "md";

export type NTButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: NTButtonVariant;
  size?: NTButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  iconOnly?: boolean;
  shortcut?: string;
  accessibleLabel?: string;
};

export function NTButton({
  children,
  variant = "primary",
  size = "sm",
  loading = false,
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  shortcut,
  accessibleLabel,
  disabled,
  className,
  type = "button",
  ...buttonProps
}: NTButtonProps) {
  if (iconOnly && !accessibleLabel) {
    throw new Error("NTButton con iconOnly requiere accessibleLabel.");
  }

  const classes = [
    "nt-button",
    `nt-button--${variant}`,
    `nt-button--${size}`,
    fullWidth ? "nt-button--full-width" : "",
    iconOnly ? "nt-button--icon-only" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...buttonProps}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={iconOnly ? accessibleLabel : buttonProps["aria-label"]}
      type={type}
    >
      <span className="nt-button__content" aria-hidden={loading || undefined}>
        {leadingIcon ? <span className="nt-button__icon">{leadingIcon}</span> : null}
        {!iconOnly ? <span className="nt-button__label">{children}</span> : null}
        {trailingIcon ? <span className="nt-button__icon">{trailingIcon}</span> : null}
        {!iconOnly && shortcut ? (
          <kbd className="nt-button__shortcut">{shortcut}</kbd>
        ) : null}
      </span>

      {loading ? (
        <span className="nt-button__loader" aria-label="Cargando">
          <LoaderCircle size={16} strokeWidth={2} />
        </span>
      ) : null}
    </button>
  );
}
