/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { HTMLAttributes, ReactNode } from "react";
import { colors, typography } from "./theme";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  variant?: "title" | "subtitle" | "body";
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "a";
  href?: string;
  children: ReactNode;
}

export const Text = ({
  variant = "body",
  as = "p",
  href,
  children,
  className,
  ...props
}: TextProps) => {
  const Component = as;

  const baseStyle = css`
    font-family: ${typography.fontFamily.sans};
    margin: 0;
  `;

  const variantStyles = {
    title: css`
      font-size: ${typography.fontSize["3xl"]};
      font-weight: ${typography.fontWeight.bold};
      line-height: ${typography.lineHeight.tight};
      color: ${colors.neutral[900]};
    `,
    subtitle: css`
      font-size: ${typography.fontSize.xl};
      font-weight: ${typography.fontWeight.semibold};
      line-height: ${typography.lineHeight.normal};
      color: ${colors.neutral[700]};
    `,
    body: css`
      font-size: ${typography.fontSize.base};
      font-weight: ${typography.fontWeight.normal};
      line-height: ${typography.lineHeight.relaxed};
      color: ${colors.neutral[700]};
    `,
  };

  const linkStyle =
    as === "a"
      ? css`
          color: ${colors.blue[600]};
          text-decoration: none;
          transition: color 0.2s ease;

          &:hover {
            color: ${colors.blue[700]};
            text-decoration: underline;
          }

          &:active {
            color: ${colors.blue[800]};
          }
        `
      : undefined;

  return (
    <Component
      css={[baseStyle, variantStyles[variant], linkStyle]}
      className={className}
      href={as === "a" ? href : undefined}
      {...props}
    >
      {children}
    </Component>
  );
};
