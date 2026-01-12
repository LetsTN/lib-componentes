/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { forwardRef, type InputHTMLAttributes } from "react";
import { colors, spacing, borderRadius, typography } from "./theme";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  helperText?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, error, className, ...props }, ref) => {
    const containerStyle = css`
      display: flex;
      flex-direction: column;
      gap: ${spacing.xs};
      width: 100%;
    `;

    const checkboxContainerStyle = css`
      display: flex;
      align-items: flex-start;
      gap: ${spacing.sm};
      cursor: pointer;
    `;

    const checkboxWrapperStyle = css`
      position: relative;
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      margin-top: 2px;
    `;

    const hiddenCheckboxStyle = css`
      position: absolute;
      opacity: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
      margin: 0;
    `;

    const customCheckboxStyle = css`
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 2px solid ${error ? colors.red[400] : colors.neutral[300]};
      border-radius: ${borderRadius.sm};
      background-color: white;
      transition: all 0.2s ease;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;

      input:checked + & {
        background-color: ${colors.blue[500]};
        border-color: ${colors.blue[500]};
      }

      input:focus + & {
        box-shadow: 0 0 0 3px ${error ? colors.red[50] : colors.blue[50]};
      }

      input:disabled + & {
        background-color: ${colors.neutral[100]};
        border-color: ${colors.neutral[300]};
        cursor: not-allowed;
      }
    `;

    const checkIconStyle = css`
      color: white;
      opacity: 0;
      transform: scale(0.5);
      transition: all 0.2s ease;

      input:checked ~ ${customCheckboxStyle} & {
        opacity: 1;
        transform: scale(1);
      }
    `;

    const labelContainerStyle = css`
      display: flex;
      flex-direction: column;
      gap: ${spacing.xs};
      flex: 1;
    `;

    const labelStyle = css`
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.base};
      font-weight: ${typography.fontWeight.medium};
      color: ${colors.neutral[700]};
      cursor: pointer;
      user-select: none;
    `;

    const helperStyle = css`
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.xs};
      color: ${error ? colors.red[600] : colors.neutral[600]};
    `;

    return (
      <div css={containerStyle} className={className}>
        <label css={checkboxContainerStyle}>
          <div css={checkboxWrapperStyle}>
            <input
              css={hiddenCheckboxStyle}
              ref={ref}
              type="checkbox"
              {...props}
            />
            <div css={customCheckboxStyle}>
              <Check css={checkIconStyle} size={16} strokeWidth={3} />
            </div>
          </div>
          <div css={labelContainerStyle}>
            <span css={labelStyle}>{label}</span>
            {(helperText || error) && (
              <span css={helperStyle}>{error || helperText}</span>
            )}
          </div>
        </label>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
