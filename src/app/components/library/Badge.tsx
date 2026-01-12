/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { HTMLAttributes, ReactNode } from "react";
import {
  colors,
  spacing,
  borderRadius,
  typography,
  type ColorVariant,
} from "./theme";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: ColorVariant;
  children: ReactNode;
}

export const Badge = ({
  variant = "neutral",
  children,
  className,
  ...props
}: BadgeProps) => {
  const badgeStyle = css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.xs};
    font-weight: ${typography.fontWeight.medium};
    padding: ${spacing.xs} ${spacing.sm};
    border-radius: ${borderRadius.full};
    background-color: ${colors[variant][100]};
    color: ${colors[variant][700]};
    border: 1px solid ${colors[variant][200]};
  `;

  return (
    <span css={badgeStyle} className={className} {...props}>
      {children}
    </span>
  );
};
