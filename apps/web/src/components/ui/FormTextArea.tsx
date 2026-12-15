"use client";

import { useId, type KeyboardEvent, type TextareaHTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import fieldStyles from "./FormField.module.css";
import styles from "./FormTextArea.module.css";

type FormTextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
  label: string;
  /** Shown after the label in a lighter color, such as "(opcional)". */
  note?: string;
};

/**
 * Multi-line version of `FormField`, for descriptions. Enter submits the form;
 * Shift+Enter starts a new paragraph.
 */
export function FormTextArea({ label, note, className, rows = 3, onKeyDown, ...props }: FormTextAreaProps) {
  const id = useId();

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className={cx(fieldStyles.field, className)}>
      <label className={fieldStyles.label} htmlFor={id}>
        {label}
        {note && <span className={styles.note}> {note}</span>}
      </label>
      <textarea
        id={id}
        rows={rows}
        className={cx(fieldStyles.input, styles.textarea)}
        onKeyDown={handleKeyDown}
        {...props}
      />
    </div>
  );
}
