import React, { useEffect, useRef } from 'react';
import {
  Chart,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useStore } from './store.js';

// Register only the Chart.js components we need (keeps bundle small)
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

// Max number of data points to show (30 ticks × 50ms = ~1.5 seconds of history)
// We keep 60 points so the chart shows ~3 seconds of rolling window
const MAX_POINTS = 60;

/**
 * MetricsPanel — Fixed right-side overlay panel showing live simulation telemetry.
 * Includes a rolling Chart.js line chart for DB load and CSS gauges for CPU/latency.
 */
export function MetricsPanel() {
  const metrics = useStore((state) => state.metrics);

  // useRef stores chart data between renders without triggering re-renders
  const dbLoadHistory = useRef(Array(MAX_POINTS).fill(0));
  const labelsRef     = useRef(Array(MAX_POINTS).fill(''));

  // Every time new metrics arrive, push to history and update chart in-place
  // (direct chart mutation is MUCH faster than triggering a React re-render)
  useEffect(() => {
    dbLoadHistory.current.push(metrics.dbLoadRPS);
    dbLoadHistory.current.shift(); // remove oldest point

  }, [metrics.dbLoadRPS]);

  return (
    <div style={{
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 10,
      width: '220px',
      background: '#0e1626cc',
      backdropFilter: 'blur(10px)',
      border: '1px solid #1e293b',
      borderRadius: '14px',
      padding: '16px',
      fontFamily: 'Excalifont, cursive',
      color: '#f8fafc',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    }}>
      {/* Panel Title */}
      <div style={{ fontSize: '13px', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.05em' }}>
        📊 Live Telemetry
      </div>

      {/* Cache Hit Rate */}
      <Metric
        label="Cache Hit Rate"
        value={`${metrics.hitRate}%`}
        color='#ffff'
        barPct={metrics.hitRate}
      />

      {/* API CPU % */}
      <Metric
        label="API Server CPU"
        value={`${metrics.apiCpuPct}%`}
        color='#ffff'
        barPct={metrics.apiCpuPct}
      />

      {/* DB Latency */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
          <span>DB Latency</span>
          <span style={{
            color: "#ffffff",
            fontWeight: '700',
          }}>
            {metrics.dbLatencyMs} ms
          </span>
        </div>
      </div>

      {/* DB Load Rolling Chart */}
      <div>
        <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
          DB Load (req/s)
          <span style={{ float: 'right', color: '#ffffff', fontWeight: '700' }}>
            {metrics.dbLoadRPS.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable metric row with a label, value, and a color-coded progress bar.
 */
function Metric({ label, value, color, barPct }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
        <span>{label}</span>
        <span style={{ color, fontWeight: '700' }}>{value}</span>
      </div>
      <div style={{ height: '4px', background: '#1e293b', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${barPct}%`,
          background: color,
          borderRadius: '2px',
          transition: 'width 0.3s ease, background 0.3s ease',
        }} />
      </div>
    </div>
  );
}
