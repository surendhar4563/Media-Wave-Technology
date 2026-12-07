import type { ChangeEvent, ReactNode } from "react";

interface BaseFieldProps {
  id: string;
  label: string;
  value: string;
  helperText?: string;
  counterText?: string;
  error?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}

interface InputFieldProps extends BaseFieldProps {
  as?: "input";
  type?: "text" | "email" | "password" | "url" | "search";
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  rightAdornment?: ReactNode;
}

interface TextareaFieldProps extends BaseFieldProps {
  as: "textarea";
  rows?: number;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}

interface SelectFieldProps extends BaseFieldProps {
  as: "select";
  options: { label: string; value: string }[];
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

const FIELD_CLASSES =
  "w-full rounded-[8px] border border-admin-border bg-admin-surface px-3.5 py-2.5 text-[14px] leading-[22px] text-admin-ink placeholder:text-admin-subtle focus:border-admin-primary focus:ring-1 focus:ring-admin-primary focus:outline-none";

export function FormField(props: FormFieldProps) {
  const { id, label, helperText, counterText, error } = props;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[12px] leading-[16px] font-medium text-admin-ink"
        >
          {label}
        </label>
        {counterText ? (
          <span className="text-[12px] leading-[16px] font-medium text-admin-muted tabular-nums">
            {counterText}
          </span>
        ) : null}
      </div>

      {props.as === "textarea" ? (
        <textarea
          id={id}
          rows={props.rows ?? 3}
          value={props.value}
          onChange={props.onChange}
          placeholder={props.placeholder}
          required={props.required}
          disabled={props.disabled}
          className={FIELD_CLASSES}
        />
      ) : props.as === "select" ? (
        <select
          id={id}
          value={props.value}
          onChange={props.onChange}
          required={props.required}
          disabled={props.disabled}
          className={FIELD_CLASSES}
        >
          {props.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <div className="relative flex items-center">
          <input
            id={id}
            type={props.type ?? "text"}
            value={props.value}
            onChange={props.onChange}
            placeholder={props.placeholder}
            required={props.required}
            disabled={props.disabled}
            className={`${FIELD_CLASSES} ${props.rightAdornment ? "pr-11" : ""}`}
          />
          {props.rightAdornment ? (
            <div className="absolute right-2.5 flex items-center">
              {props.rightAdornment}
            </div>
          ) : null}
        </div>
      )}

      {error ? (
        <p className="text-[12px] leading-[16px] text-admin-error">{error}</p>
      ) : helperText ? (
        <p className="text-[12px] leading-[16px] text-admin-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
