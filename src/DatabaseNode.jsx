import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { useStore } from './store.js';

/**
 * DatabaseNode — Custom React Flow node for PostgreSQL.
 * Reads live dbLoadRPS and dbLatencyMs from Zustand metrics.
 * Turns red when the database is approaching its IOPS limit.
 */
export function DatabaseNode() {
  const dbLoadRPS   = useStore((state) => state.metrics.dbLoadRPS);
  const dbLatencyMs = useStore((state) => state.metrics.dbLatencyMs);
  const dbType      = useStore((state) => state.dbType);

  // DB is considered under stress when latency > 100ms
  const isOverloaded = dbLatencyMs > 100;
  const isWarning    = dbLatencyMs > 50 && !isOverloaded;

  const color = '#ffffffff';


  return (
    <div style={{
      padding: '14px 16px',
      borderRadius: 'var(--xy-node-border-radius, var(--xy-node-border-radius-default))',
      background: 'var(--xy-node-background-color, var(--xy-node-background-color-default))',
      border: `var(--xy-node-border, var(--xy-node-border-default))`,
      color: '#f8fafc',
      minWidth: '200px',
      fontFamily: 'Excalifont, cursive',
    }}>
      {/* Incoming wire from API server */}
      <Handle type="target" position={Position.Top}
        style={{ background: color, width: 10, height: 10 }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <span style={{ fontSize: '20px' }}>🗄️</span>
        <div>
          <div style={{ fontWeight: '600', color }}>
            {'PostgreSQL'}
          </div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>
            {'Relational DB'}
          </div>
        </div>
      </div>

      {/* Live Metrics */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8' }}>
        <span>Load</span>
        <span style={{ color: '#f8fafc' }}>{dbLoadRPS.toLocaleString()} req/s</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
        <span>Latency</span>
        <span style={{ color, fontWeight: '700' }}>{dbLatencyMs} ms</span>
      </div>

    </div>
  );
}

