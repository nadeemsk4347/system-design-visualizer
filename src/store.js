import { create } from 'zustand';

export const useStore = create((set) => ({
  // --- Simulation Inputs (controlled by sliders) ---
  rps: 5000,       // Requests Per Second
  readRatio: 90,   // % of requests that are reads
  cacheSize: 2,    // Redis cache size in GB
  dbType: 'SQL',   // 'SQL' or 'NoSQL'

  // --- Simulation Outputs (written by Web Worker) ---
  metrics: {
    hitRate: 0,        // % of reads served by Redis cache
    cacheHitRPS: 0,    // Requests/sec absorbed by cache
    dbLoadRPS: 0,      // Requests/sec hitting the database
    apiCpuPct: 0,      // Simulated API server CPU utilization %
    dbLatencyMs: 0,    // Simulated database response latency (ms)
  },

  // --- Actions ---
  setRps: (rps) => set({ rps }),
  setReadRatio: (readRatio) => set({ readRatio }),
  setCacheSize: (cacheSize) => set({ cacheSize }),
  setDbType: (dbType) => set({ dbType }),
  setMetrics: (metrics) => set({ metrics }),
}));

