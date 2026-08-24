import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { useStore } from './store.js';

/**
 * CacheNode — Custom React Flow node for Redis Cache.
 * Reads live hitRate from the Zustand metrics slice and
 * displays a color-coded badge showing cache effectiveness.
 */
export function CacheNode() {
  const hitRate = useStore((state) => state.metrics.hitRate);
  const cacheHitRPS = useStore((state) => state.metrics.cacheHitRPS);

  return (
    <div style={{
      padding: '14px 16px',
      borderRadius: 'var(--xy-node-border-radius, var(--xy-node-border-radius-default))',
      background: 'var(--xy-node-background-color, var(--xy-node-background-color-default))',
      border: `var(--xy-node-border, var(--xy-node-border-default))`,
      color: '#f8fafc',
      minWidth: '190px',
      fontFamily: 'Excalifont, cursive',
    }}>
      {/* Incoming wire from API server */}
      <Handle type="target" position={Position.Top}
        style={{ width: 10, height: 10 }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <span style={{ fontSize: '20px' }}>⚡</span>
        <div>
          <div style={{ fontWeight: '600' }}>Redis Cache</div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>In-Memory Store</div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#ffffff' }}>
        <span>Hit Rate</span>
        <span style={{ color: '#f8fafc', fontWeight: '700' }}>{hitRate}%</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#ffffff', marginTop: '4px' }}>
        <span>Served</span>
        <span style={{ color: '#f8fafc' }}>{cacheHitRPS.toLocaleString()} req/s</span>
      </div>

      {/* Outgoing wire (cache miss goes to DB) */}
      <Handle type="source" position={Position.Bottom}
        style={{  width: 10, height: 10 }} />
    </div>
  );
}
