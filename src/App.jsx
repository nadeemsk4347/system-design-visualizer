import React from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';

// Required React Flow styling
import '@xyflow/react/dist/style.css';
import './App.css';

// 1. Define your initial static nodes (components in your system)
const initialNodes = [
  {
    id: 'client',
    type: 'input', // React Flow built-in node with only an output handle (bottom)
    position: { x: 250, y: 30 },
    data: { label: '📱 Client (Browser / Mobile)' },
    style: {
      background: '#1e293b',
      color: '#38bdf8',
      border: '1px solid #0284c7',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
  {
    id: 'load-balancer',
    position: { x: 250, y: 150 },
    data: { label: '⚖️ NGINX Load Balancer' },
    style: {
      background: '#1e293b',
      color: '#f59e0b',
      border: '1px solid #d97706',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
  {
    id: 'api-service-1',
    position: { x: 120, y: 280 },
    data: { label: '⚙️ API Server 1' },
    style: {
      background: '#1e293b',
      color: '#10b981',
      border: '1px solid #059669',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
  {
    id: 'api-service-2',
    position: { x: 380, y: 280 },
    data: { label: '⚙️ API Server 2' },
    style: {
      background: '#1e293b',
      color: '#10b981',
      border: '1px solid #059669',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
  {
    id: 'redis-cache',
    position: { x: 120, y: 410 },
    data: { label: '⚡ Redis Cache' },
    style: {
      background: '#1e293b',
      color: '#ef4444',
      border: '1px solid #dc2626',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
  {
    id: 'postgres-db',
    type: 'output', // React Flow built-in node with only an input handle (top)
    position: { x: 380, y: 410 },
    data: { label: '🗄️ PostgreSQL (Primary DB)' },
    style: {
      background: '#1e293b',
      color: '#a855f7',
      border: '1px solid #9333ea',
      borderRadius: '8px',
      padding: '10px 16px',
      fontWeight: '600',
    },
  },
];

// 2. Define the connections (edges) between components
const initialEdges = [
  {
    id: 'e-client-lb',
    source: 'client',
    target: 'load-balancer',
    animated: true,
    style: { stroke: '#38bdf8' },
  },
  {
    id: 'e-lb-api1',
    source: 'load-balancer',
    target: 'api-service-1',
    animated: true,
    style: { stroke: '#f59e0b' },
  },
  {
    id: 'e-lb-api2',
    source: 'load-balancer',
    target: 'api-service-2',
    animated: true,
    style: { stroke: '#f59e0b' },
  },
  {
    id: 'e-api1-redis',
    source: 'api-service-1',
    target: 'redis-cache',
    animated: true,
    style: { stroke: '#ef4444' },
  },
  {
    id: 'e-api2-db',
    source: 'api-service-2',
    target: 'postgres-db',
    animated: true,
    style: { stroke: '#a855f7' },
  },
];

export default function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>System Design Visualizer</h1>
        <span>Step 1: Static Architecture Graph</span>
      </header>

      <div style={{ flex: 1, width: '100%', height: '100%' }}>
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView
          colorMode="dark"
        >
          {/* Dot grid background */}
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#334155" />
          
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
