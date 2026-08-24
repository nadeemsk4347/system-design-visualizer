import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { useStore } from './store.js';

export function ClientNode() {
  const rps = useStore((state) => state.rps);
  const setRps = useStore((state) => state.setRps);
  const readRatio = useStore((state) => state.readRatio);
  const setReadRatio = useStore((state) => state.setReadRatio);

  return (
    <div style={{
      padding: '10px',
      borderRadius: 'var(--xy-node-border-radius, var(--xy-node-border-radius-default))',
      background: 'var(--xy-node-background-color, var(--xy-node-background-color-default))',
      border: 'var(--xy-node-border, var(--xy-node-border-default))',
      color: '#f8fafc',
      // minWidth: '220px',
      fontFamily: 'Excalifont, cursive',
      fontSize: '12px',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <span>📱</span>
        <div>
          <div >Clients</div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>Traffic Generator</div>
        </div>
      </div>

      {/* Slider: Requests Per Second */}
      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
          <span>Requests / sec</span>
          <span >{rps.toLocaleString()}</span>
        </div>
        <input
          type="range" min="100" max="10000" step="100"
          value={rps}
          onChange={(e) => setRps(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'white' }}
          /* Prevent React Flow from intercepting drag events on the slider */
          onMouseDown={(e) => e.stopPropagation()}
        />
      </div>

      {/* Slider: Read Ratio */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
          <span>Read Ratio</span>
          <span >{readRatio}% Read / {100 - readRatio}% Write</span>
        </div>
        <input
          type="range" min="10" max="99" step="1"
          value={readRatio}
          onChange={(e) => setReadRatio(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'white' }}
          onMouseDown={(e) => e.stopPropagation()}
        />
      </div>

      {/* Output handle - wire goes out from the bottom */}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ width: 10, height: 10 }}
      />
    </div>
  );
}
