/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import type { HTMLAttributes } from "react";
import {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  type ColorVariant,
} from "./theme";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut, Line, Bar } from "react-chartjs-2";

// Registrar componentes do Chart.js
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export type ChartType = "doughnut" | "line" | "bar";

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
  }[];
}

export interface ChartCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  chartType: ChartType;
  chartData: ChartData;
  variant?: ColorVariant;
}

export const ChartCard = ({
  title,
  subtitle,
  chartType,
  chartData,
  variant = "neutral",
  className,
  ...props
}: ChartCardProps) => {
  const cardStyle = css`
    background-color: ${colors[variant][50]};
    border: 1px solid ${colors[variant][200]};
    border-radius: ${borderRadius.lg};
    padding: ${spacing.lg};
    box-shadow: ${shadows.sm};
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: ${spacing.lg};

    &:hover {
      box-shadow: ${shadows.md};
    }
  `;

  const headerStyle = css`
    display: flex;
    flex-direction: column;
    gap: ${spacing.xs};
  `;

  const titleStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.xl};
    font-weight: ${typography.fontWeight.semibold};
    color: ${colors[variant][900]};
    margin: 0;
  `;

  const subtitleStyle = css`
    font-family: ${typography.fontFamily.sans};
    font-size: ${typography.fontSize.sm};
    color: ${colors[variant][600]};
    margin: 0;
  `;

  const chartContainerStyle = css`
    position: relative;
    width: 100%;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          font: {
            family: typography.fontFamily.sans,
            size: 12,
          },
        },
      },
    },
  };

  const renderChart = () => {
    switch (chartType) {
      case "doughnut":
        return <Doughnut data={chartData} options={chartOptions} />;
      case "line":
        return <Line data={chartData} options={chartOptions} />;
      case "bar":
        return <Bar data={chartData} options={chartOptions} />;
      default:
        return null;
    }
  };

  return (
    <div css={cardStyle} className={className} {...props}>
      <div css={headerStyle}>
        <h3 css={titleStyle}>{title}</h3>
        {subtitle && <p css={subtitleStyle}>{subtitle}</p>}
      </div>
      <div css={chartContainerStyle}>{renderChart()}</div>
    </div>
  );
};
