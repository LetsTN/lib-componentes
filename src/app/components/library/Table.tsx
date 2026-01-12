/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { type ReactNode } from "react";
import { colors, spacing, borderRadius, typography, shadows } from "./theme";
import { Badge } from "./Badge";
import { type LucideIcon } from "lucide-react";
import type { ColorVariant } from "./theme";

export interface TableColumn<T = any> {
  key: string;
  header: string;
  render?: (value: any, row: T) => ReactNode;
  isBadge?: boolean;
  badgeVariant?: ColorVariant;
}

export interface TableAction {
  icon: LucideIcon;
  label: string;
  onClick: (row: any) => void;
  variant?: ColorVariant;
}

export interface TableProps<T = any> {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  actions?: TableAction[];
  className?: string;
}

export const Table = <T extends Record<string, any>>({
  title,
  columns,
  data,
  actions,
  className,
}: TableProps<T>) => {
  const containerStyle = css`
    display: flex;
    flex-direction: column;
    gap: ${spacing.md};
    width: 100%;
  `;

  const titleStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize["2xl"]};
    font-weight: ${typography.fontWeight.semibold};
    color: ${colors.neutral[900]};
    margin: 0;
  `;

  const tableWrapperStyle = css`
    overflow-x: auto;
    border-radius: ${borderRadius.lg};
    border: 1px solid ${colors.neutral[200]};
    box-shadow: ${shadows.sm};
  `;

  const tableStyle = css`
    width: 100%;
    border-collapse: collapse;
    background-color: white;
  `;

  const theadStyle = css`
    background-color: ${colors.neutral[50]};
    border-bottom: 2px solid ${colors.neutral[200]};
  `;

  const thStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.sm};
    font-weight: ${typography.fontWeight.semibold};
    color: ${colors.neutral[700]};
    text-align: left;
    padding: ${spacing.md} ${spacing.lg};
  `;

  const tdStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.base};
    color: ${colors.neutral[700]};
    padding: ${spacing.md} ${spacing.lg};
    border-bottom: 1px solid ${colors.neutral[200]};
  `;

  const trStyle = css`
    transition: background-color 0.2s ease;

    &:hover {
      background-color: ${colors.neutral[50]};
    }

    &:last-child td {
      border-bottom: none;
    }
  `;

  const actionsContainerStyle = css`
    display: flex;
    gap: ${spacing.sm};
    justify-content: flex-end;
  `;

  const actionButtonStyle = (variant: ColorVariant = "neutral") => css`
    background-color: transparent;
    border: none;
    padding: ${spacing.xs};
    cursor: pointer;
    color: ${colors[variant][600]};
    border-radius: ${borderRadius.sm};
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background-color: ${colors[variant][50]};
      color: ${colors[variant][700]};
    }

    &:active {
      background-color: ${colors[variant][100]};
    }
  `;

  return (
    <div css={containerStyle} className={className}>
      {title && <h2 css={titleStyle}>{title}</h2>}
      <div css={tableWrapperStyle}>
        <table css={tableStyle}>
          <thead css={theadStyle}>
            <tr>
              {columns.map((column) => (
                <th key={column.key} css={thStyle}>
                  {column.header}
                </th>
              ))}
              {actions && actions.length > 0 && <th css={thStyle}>Ações</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} css={trStyle}>
                {columns.map((column) => {
                  const value = row[column.key];
                  return (
                    <td key={column.key} css={tdStyle}>
                      {column.isBadge ? (
                        <Badge variant={column.badgeVariant || "neutral"}>
                          {value}
                        </Badge>
                      ) : column.render ? (
                        column.render(value, row)
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
                {actions && actions.length > 0 && (
                  <td css={tdStyle}>
                    <div css={actionsContainerStyle}>
                      {actions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          css={actionButtonStyle(action.variant)}
                          onClick={() => action.onClick(row)}
                          title={action.label}
                        >
                          <action.icon size={18} />
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
