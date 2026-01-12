/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { HTMLAttributes, ReactNode } from "react";
import {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  type ColorVariant,
} from "./theme";
import type { LucideIcon } from "lucide-react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  primaryContent: ReactNode;
  secondaryContent?: ReactNode;
  icon?: LucideIcon;
  variant?: ColorVariant;
}

export const Card = ({
  title,
  primaryContent,
  secondaryContent,
  icon: Icon,
  variant = "neutral",
  className,
  ...props
}: CardProps) => {
  const cardStyle = css`
    background-color: ${colors[variant][50]};
    border: 1px solid ${colors[variant][200]};
    border-radius: ${borderRadius.lg};
    padding: ${spacing.lg};
    box-shadow: ${shadows.sm};
    transition: all 0.2s ease;

    &:hover {
      box-shadow: ${shadows.md};
    }
  `;

  const headerStyle = css`
    display: flex;
    align-items: center;
    gap: ${spacing.md};
    margin-bottom: ${spacing.md};
  `;

  const iconContainerStyle = css`
    width: 40px;
    height: 40px;
    border-radius: ${borderRadius.md};
    background-color: ${colors[variant][100]};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors[variant][600]};
  `;

  const titleStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.xl};
    font-weight: ${typography.fontWeight.semibold};
    color: ${colors[variant][900]};
    margin: 0;
  `;

  const primaryContentStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize["2xl"]};
    font-weight: ${typography.fontWeight.bold};
    color: ${colors[variant][700]};
    margin-bottom: ${secondaryContent ? spacing.sm : 0};
  `;

  const secondaryContentStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.sm};
    color: ${colors[variant][600]};
  `;

  return (
    <div css={cardStyle} className={className} {...props}>
      <div css={headerStyle}>
        {Icon && (
          <div css={iconContainerStyle}>
            <Icon size={24} />
          </div>
        )}
        <h3 css={titleStyle}>{title}</h3>
      </div>
      <div css={primaryContentStyle}>{primaryContent}</div>
      {secondaryContent && (
        <div css={secondaryContentStyle}>{secondaryContent}</div>
      )}
    </div>
  );
};
