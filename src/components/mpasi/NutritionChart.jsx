'use client';

import React from 'react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';

export default function NutritionChart({ chartData, title }) {
  return (
    <div className={shared.chart}>
      <div className={shared.chartHead}>
        <span className={shared.chartTitle}>{title}</span>
      </div>
      <div className={shared.chartBar}>
        {chartData.map((item, idx) => (
          <div key={idx} style={{ width: `${item.pct}%`, backgroundColor: item.hex }} title={item.label} className={shared.chartSegment} />
        ))}
      </div>
      <ul className={shared.chartLegend}>
        {chartData.map((item, idx) => (
          <li key={idx} className={shared.chartLegendItem}>
            <div className={shared.chartLegendLabel}>
              <span className={shared.chartDot} style={{ backgroundColor: item.hex }} />
              <span className={cx(shared.chartLegendText, shared.chartLegendTextTruncate)}>{item.label}</span>
            </div>
            <span className={shared.chartLegendValue}>{item.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
