import { AnyFieldApi } from "@tanstack/react-form";
import { cn } from "cn";
import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";

type AppFieldProps = {
  field: AnyFieldApi;
  label: string;
  type?: "text" | "number" | "email" | "password";
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  append?: React.ReactNode;
  prepend?: React.ReactNode;
  className?: string;
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }
  }
  return String(error);
};

const AppField = ({
  field,
  label,
  placeholder,
  disabled = false,
  required,
  type = "text",
  append,
  prepend,
  className,
}: AppFieldProps) => {
  const firstError =
    field.state.meta.isTouched && field.state.meta.errors?.length > 0
      ? getErrorMessage(field.state.meta.errors[0])
      : null;

  const hasError = !!firstError;
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label
        htmlFor={field.name}
        className={cn(hasError && "text-destructive")}>
        {label}
      </Label>
      <div>
        <div className="relative">
          {prepend && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
              {prepend}
            </div>
          )}
          <Input
            id={field.name}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${field.name}-error` : undefined}
            className={cn(
              append && "pr-10",
              prepend && "pl-10",
              hasError && "border-destructive focus-visible:ring-destructive",
            )}
          />
          {append && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-1 pointer-events-none z-10 [&>*]:pointer-events-auto">
              {append}
            </div>
          )}
        </div>
        {hasError && (
          <p
            id={`${field.name}-error`}
            role="alert"
            className="mt-1 text-sm text-destructive">
            {firstError}
          </p>
        )}
      </div>
    </div>
  );
};

export default AppField;
