/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { type SelectHTMLAttributes, forwardRef } from "react";
import { colors, spacing, borderRadius, typography } from "./theme";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, helperText, className, ...props }, ref) => {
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

    const selectWrapperStyle = css`
      position: relative;
      width: 100%;
    `;

    const selectStyle = css`
      appearance: none;
      font-family: ${typography.fontFamily.sans};
      font-size: ${typography.fontSize.base};
      padding: ${spacing.sm} ${spacing.xl} ${spacing.sm} ${spacing.md};
      border: 1px solid ${error ? colors.red[400] : colors.neutral[300]};
      border-radius: ${borderRadius.md};
      outline: none;
      transition: all 0.2s ease;
      background-color: white;
      color: ${colors.neutral[900]};
      width: 100%;
      cursor: pointer;

      &:focus {
        border-color: ${error ? colors.red[500] : colors.blue[500]};
        box-shadow: 0 0 0 3px ${error ? colors.red[50] : colors.blue[50]};
      }

      &:disabled {
        background-color: ${colors.neutral[100]};
        cursor: not-allowed;
        color: ${colors.neutral[500]};
      }
    `;

    const iconStyle = css`
      position: absolute;
      right: ${spacing.md};
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
      color: ${colors.neutral[500]};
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
        <div css={selectWrapperStyle}>
          <select css={selectStyle} ref={ref} {...props}>
            <option value="">Selecione uma opção</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown css={iconStyle} size={20} />
        </div>
        {(error || helperText) && (
          <span css={helperStyle}>{error || helperText}</span>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
