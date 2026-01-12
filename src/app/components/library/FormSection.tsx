/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { HTMLAttributes, ReactNode } from "react";
import { colors, spacing, borderRadius, typography, shadows } from "./theme";

export interface FormSectionProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  children: ReactNode;
}

export const FormSection = ({
  title,
  children,
  className,
  ...props
}: FormSectionProps) => {
  const containerStyle = css`
    display: flex;
    flex-direction: column;
    gap: ${spacing.md};
    padding: ${spacing.lg};
    background-color: white;
    border: 1px solid ${colors.neutral[200]};
    border-radius: ${borderRadius.lg};
    box-shadow: ${shadows.sm};
  `;

  const titleStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.xl};
    font-weight: ${typography.fontWeight.semibold};
    color: ${colors.neutral[900]};
    margin: 0;
    padding-bottom: ${spacing.sm};
    border-bottom: 1px solid ${colors.neutral[200]};
  `;

  const contentStyle = css`
    display: flex;
    flex-direction: column;
    gap: ${spacing.md};
  `;

  return (
    <div css={containerStyle} className={className} {...props}>
      {title && <h3 css={titleStyle}>{title}</h3>}
      <div css={contentStyle}>{children}</div>
    </div>
  );
};
