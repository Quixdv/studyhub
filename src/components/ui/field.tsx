import * as React from "react";
import { cn } from "@/lib/utils";

const Field = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { "data-invalid"?: boolean }>(
  ({ className, "data-invalid": dataInvalid, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("space-y-1.5", dataInvalid && "text-destructive", className)}
        data-invalid={dataInvalid}
        {...props}
      />
    );
  }
);
Field.displayName = "Field";

const FieldLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)}
      {...props}
    />
  );
});
FieldLabel.displayName = "FieldLabel";

const FieldDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});
FieldDescription.displayName = "FieldDescription";

const FieldError = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & { errors?: { message: string }[] }
>(({ className, errors, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {errors?.map((e) => e.message).join(", ")}
    </p>
  );
});
FieldError.displayName = "FieldError";

const FieldGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-1.5", className)} {...props} />
    );
  }
);
FieldGroup.displayName = "FieldGroup";

export { Field, FieldLabel, FieldDescription, FieldError, FieldGroup };