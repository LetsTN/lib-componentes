/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  colors,
  spacing,
  borderRadius,
  typography,
  type ColorVariant,
} from "./theme";
import type { LucideIcon } from "lucide-react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ColorVariant;
  styleVariant?: "solid" | "outline";
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  children: ReactNode;
}

export const Button = ({
  variant = "blue",
  styleVariant = "solid",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  children,
  className,
  ...props
}: ButtonProps) => {
  const buttonStyle = css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${spacing.sm};
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.base};
    font-weight: ${typography.fontWeight.medium};
    padding: ${spacing.sm} ${spacing.lg};
    border-radius: ${borderRadius.md};
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.2s ease;
    outline: none;

    ${styleVariant === "solid"
      ? css`
          background-color: ${colors[variant][500]};
          color: white;
          border-color: ${colors[variant][500]};

          &:hover:not(:disabled) {
            background-color: ${colors[variant][600]};
            border-color: ${colors[variant][600]};
          }

          &:active:not(:disabled) {
            background-color: ${colors[variant][700]};
            border-color: ${colors[variant][700]};
          }

          &:focus-visible {
            box-shadow: 0 0 0 3px ${colors[variant][100]};
          }
        `
      : css`
          background-color: transparent;
          color: ${colors[variant][600]};
          border-color: ${colors[variant][400]};

          &:hover:not(:disabled) {
            background-color: ${colors[variant][50]};
            border-color: ${colors[variant][500]};
          }

          &:active:not(:disabled) {
            background-color: ${colors[variant][100]};
            border-color: ${colors[variant][600]};
          }

          &:focus-visible {
            box-shadow: 0 0 0 3px ${colors[variant][100]};
          }
        `}

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;

  return (
    <button css={buttonStyle} className={className} {...props}>
      {LeftIcon && <LeftIcon size={20} />}
      {children}
      {RightIcon && <RightIcon size={20} />}
    </button>
  );
};
