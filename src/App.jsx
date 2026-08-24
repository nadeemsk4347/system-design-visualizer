import React, { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';
import { ClientNode }   from './ClientNode.jsx';
import { CacheNode }    from './CacheNode.jsx';
import { DatabaseNode } from './DatabaseNode.jsx';
import { MetricsPanel } from './MetricsPanel.jsx';
import { useSimulation } from './useSimulation.js';
import { useStore }      from './store.js';

// Required React Flow styling
import '@xyflow/react/dist/style.css';
import './App.css';

// Register custom node types so React Flow knows how to render them
const nodeTypes = {
  clientNode:   ClientNode,
  cacheNode:    CacheNode,
  databaseNode: DatabaseNode,
};

// 1. Define your initial static nodes (components in your system)
const initialNodes = [
  {
    id: 'client',
    type: 'clientNode',  // Uses our new custom component
    position: { x: 197, y: -100 },
    data: {},            // ClientNode reads from Zustand, no label needed
  },
  {
    id: 'lb',
    position: { x: 250, y: 150 },
    data: { label: '⚖️ NGINX Load Balancer' },
  },
  {
    id: 'api-server',
    position: { x: 250, y: 280 },
    data: { label: '⚙️ URL Shortener Service' },
  },
  {
    id: 'redis-cache',
    type: 'cacheNode',
    position: { x: 100, y: 410 },
    data: {},
  },
  {
    id: 'database',
    type: 'databaseNode',
    position: { x: 390, y: 410 },
    data: {},
  },
];

// 2. Define the connections (edges) between components
const initialEdges = [
  {
    id: 'e-client-lb',
    source: 'client',
    target: 'lb',
    animated: true,
  },
  {
    id: 'e-lb-api',
    source: 'lb',
    target: 'api-server',
    animated: true,
  },
  {
    id: 'e-api-cache',
    source: 'api-server',
    target: 'redis-cache',
    animated: true,
    label: 'Read Path',
  },
  {
    id: 'e-api-db',
    source: 'api-server',
    target: 'database',
    animated: true,
    label: 'Write / Miss',
  },
];

export default function App() {
  // Start the Web Worker simulation engine
  useSimulation();

  return (
    <div className="app-container">
      <header className="header">
        <h1>TinyURL System Design</h1>
        <span>Phase 4: Live Telemetry</span>
      </header>

      <div style={{ flex: 1, width: '100%', height: '100%', position: 'relative' }}>
        {/* Live metrics overlay panel */}
        <MetricsPanel />

        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          nodeTypes={nodeTypes}
          fitView
          colorMode="dark"
        >
          {/* Dot grid background */}
          <Background variant={BackgroundVariant.Dots} gap={16} size={1}  />

          {/* Bottom-left zoom & pan controls */}
          <Controls />

          {/* Bottom-right minimap */}
          <MiniMap
            nodeColor={() => '#334155'}
            maskColor="rgba(15, 23, 42, 0.7)"
            style={{ background: '#1e293b', border: '1px solid #334155' }}
          />
        </ReactFlow>
      </div>
    </div>
  );
}
