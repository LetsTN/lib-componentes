/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { type ReactNode, useState } from "react";
import { colors, spacing, borderRadius, typography } from "./theme";

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
}

export const Tabs = ({ tabs, defaultTab, className }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const containerStyle = css`
    display: flex;
    flex-direction: column;
    width: 100%;
  `;

  const tabListStyle = css`
    display: flex;
    gap: ${spacing.xs};
    border-bottom: 2px solid ${colors.neutral[200]};
    margin-bottom: ${spacing.lg};
  `;

  const tabButtonStyle = (isActive: boolean) => css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.base};
    font-weight: ${typography.fontWeight.medium};
    padding: ${spacing.sm} ${spacing.lg};
    background-color: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -2px;
    cursor: pointer;
    color: ${isActive ? colors.blue[600] : colors.neutral[600]};
    border-bottom-color: ${isActive ? colors.blue[600] : "transparent"};
    transition: all 0.2s ease;
    border-radius: ${borderRadius.sm} ${borderRadius.sm} 0 0;

    &:hover {
      background-color: ${colors.neutral[50]};
      color: ${isActive ? colors.blue[700] : colors.neutral[700]};
    }

    &:active {
      background-color: ${colors.neutral[100]};
    }

    &:focus-visible {
      outline: 2px solid ${colors.blue[500]};
      outline-offset: -2px;
    }
  `;

  const tabPanelStyle = css`
    animation: fadeIn 0.2s ease;

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(4px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div css={containerStyle} className={className}>
      <div css={tabListStyle} role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            css={tabButtonStyle(activeTab === tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div css={tabPanelStyle} role="tabpanel">
        {activeTabContent}
      </div>
    </div>
  );
};
