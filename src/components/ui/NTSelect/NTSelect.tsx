import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { NTField } from "../NTField";
import "./NTSelect.css";

export type NTSelectOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  icon?: ReactNode;
};

export type NTSelectSize = "sm" | "md";

export type NTSelectProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string | null;
  options: NTSelectOption[];
  onChange: (value: string | null, option: NTSelectOption | null) => void;
  helperText?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  size?: NTSelectSize;
  className?: string;
};

export function NTSelect({
  id,
  label,
  placeholder = "Seleccionar",
  value = null,
  options,
  onChange,
  helperText,
  error,
  required = false,
  optional = false,
  disabled = false,
  clearable = false,
  searchable = false,
  searchPlaceholder = "Buscar...",
  emptyText = "No se encontraron opciones.",
  size = "md",
  className,
}: NTSelectProps) {
  const generatedId = useId();
  const selectId = id ?? `nt-select-${generatedId}`;
  const listboxId = `${selectId}-listbox`;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedOption = useMemo(
    () => options.find((option) => option.value === value) ?? null,
    [options, value],
  );

  const filteredOptions = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("es");
    if (!normalizedSearch) return options;

    return options.filter((option) =>
      `${option.label} ${option.description ?? ""}`
        .toLocaleLowerCase("es")
        .includes(normalizedSearch),
    );
  }, [options, search]);

  const enabledIndexes = useMemo(
    () =>
      filteredOptions
        .map((option, index) => (option.disabled ? -1 : index))
        .filter((index) => index >= 0),
    [filteredOptions],
  );

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setSearch("");
        setActiveIndex(-1);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!open) return;

    const selectedIndex = filteredOptions.findIndex(
      (option) => option.value === value && !option.disabled,
    );

    setActiveIndex(
      selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1),
    );

    if (searchable) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [open, searchable, filteredOptions, enabledIndexes, value]);

  function closeSelect() {
    setOpen(false);
    setSearch("");
    setActiveIndex(-1);
    requestAnimationFrame(() => buttonRef.current?.focus());
  }

  function selectOption(option: NTSelectOption) {
    if (option.disabled) return;
    onChange(option.value, option);
    closeSelect();
  }

  function moveActive(direction: 1 | -1) {
    if (enabledIndexes.length === 0) return;

    const currentPosition = enabledIndexes.indexOf(activeIndex);
    const nextPosition =
      currentPosition === -1
        ? direction === 1
          ? 0
          : enabledIndexes.length - 1
        : (currentPosition + direction + enabledIndexes.length) %
          enabledIndexes.length;

    setActiveIndex(enabledIndexes[nextPosition]);
  }

  function handleButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        moveActive(event.key === "ArrowDown" ? 1 : -1);
      }
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((current) => !current);
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      closeSelect();
    }
  }

  function handleListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActive(1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActive(-1);
      return;
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      const option = filteredOptions[activeIndex];
      if (option) selectOption(option);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeSelect();
    }
  }

  const describedBy = [
    helperText ? `${selectId}-helper` : "",
    error ? `${selectId}-error` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const rootClasses = [
    "nt-select",
    `nt-select--${size}`,
    open ? "nt-select--open" : "",
    error ? "nt-select--error" : "",
    disabled ? "nt-select--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <NTField
      id={selectId}
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      optional={optional}
    >
      <div className={rootClasses} ref={rootRef}>
        <button
          ref={buttonRef}
          id={selectId}
          className="nt-select__trigger"
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          aria-required={required || undefined}
          disabled={disabled}
          onClick={() => setOpen((current) => !current)}
          onKeyDown={handleButtonKeyDown}
        >
          <span className="nt-select__value">
            {selectedOption?.icon ? (
              <span className="nt-select__leading-icon" aria-hidden="true">
                {selectedOption.icon}
              </span>
            ) : null}

            <span
              className={
                selectedOption
                  ? "nt-select__value-text"
                  : "nt-select__value-text nt-select__placeholder"
              }
            >
              {selectedOption?.label ?? placeholder}
            </span>
          </span>

          <span className="nt-select__actions">
            {clearable && selectedOption && !disabled ? (
              <span
                className="nt-select__clear"
                role="button"
                tabIndex={-1}
                aria-label="Limpiar selección"
                onClick={(event) => {
                  event.stopPropagation();
                  onChange(null, null);
                }}
              >
                <X />
              </span>
            ) : null}

            <ChevronDown className="nt-select__chevron" aria-hidden="true" />
          </span>
        </button>

        {open ? (
          <div
            className="nt-select__popover"
            onKeyDown={handleListKeyDown}
          >
            {searchable ? (
              <div className="nt-select__search">
                <Search aria-hidden="true" />
                <input
                  ref={searchRef}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                />
              </div>
            ) : null}

            <div
              id={listboxId}
              className="nt-select__list"
              role="listbox"
              aria-activedescendant={
                activeIndex >= 0 ? `${selectId}-option-${activeIndex}` : undefined
              }
            >
              {filteredOptions.length === 0 ? (
                <div className="nt-select__empty">{emptyText}</div>
              ) : (
                filteredOptions.map((option, index) => {
                  const selected = option.value === value;
                  const active = index === activeIndex;

                  return (
                    <button
                      id={`${selectId}-option-${index}`}
                      key={option.value}
                      className={[
                        "nt-select__option",
                        selected ? "is-selected" : "",
                        active ? "is-active" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      disabled={option.disabled}
                      onMouseEnter={() => {
                        if (!option.disabled) setActiveIndex(index);
                      }}
                      onClick={() => selectOption(option)}
                    >
                      {option.icon ? (
                        <span className="nt-select__option-icon" aria-hidden="true">
                          {option.icon}
                        </span>
                      ) : null}

                      <span className="nt-select__option-content">
                        <strong>{option.label}</strong>
                        {option.description ? (
                          <span>{option.description}</span>
                        ) : null}
                      </span>

                      {selected ? (
                        <Check className="nt-select__check" aria-hidden="true" />
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        ) : null}
      </div>
    </NTField>
  );
}
