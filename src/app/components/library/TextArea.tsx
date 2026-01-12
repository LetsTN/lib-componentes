/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { type TextareaHTMLAttributes, forwardRef } from "react";
import { colors, spacing, borderRadius, typography } from "./theme";

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    const containerStyle = css`
      display: flex;
      flex-direction: column;
      gap: ${spacing.xs};
      width: 100%;
    `;

    const labelStyle = css`
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.sm};
      font-weight: ${typography.fontWeight.medium};
      color: ${colors.neutral[700]};
    `;

    const textareaStyle = css`
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.base};
      padding: ${spacing.sm} ${spacing.md};
      border: 1px solid ${error ? colors.red[400] : colors.neutral[300]};
      border-radius: ${borderRadius.md};
      outline: none;
      transition: all 0.2s ease;
      background-color: white;
      color: ${colors.neutral[900]};
      resize: vertical;
      min-height: 100px;

      &:focus {
        border-color: ${error ? colors.red[500] : colors.blue[500]};
        box-shadow: 0 0 0 3px ${error ? colors.red[50] : colors.blue[50]};
      }

      &:disabled {
        background-color: ${colors.neutral[100]};
        cursor: not-allowed;
        color: ${colors.neutral[500]};
      }

      &::placeholder {
        color: ${colors.neutral[400]};
      }
    `;

    const helperStyle = css`
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.xs};
      color: ${error ? colors.red[600] : colors.neutral[600]};
    `;

    return (
      <div css={containerStyle} className={className}>
        <label css={labelStyle} htmlFor={props.id}>
          {label}
        </label>
        <textarea css={textareaStyle} ref={ref} {...props} />
        {(error || helperText) && (
          <span css={helperStyle}>{error || helperText}</span>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
