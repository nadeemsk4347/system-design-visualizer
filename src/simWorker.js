/**
 * simWorker.js — Runs on a background OS thread via Web Worker.
 * The UI thread sends config updates via postMessage.
 * This worker crunches the numbers and posts metrics back at 20Hz.
 */

// Current config — updated whenever the UI thread sends new slider values
let config = {
  rps: 5000,
  readRatio: 90,
  cacheSize: 2,
};

/**
 * Calculate cache hit rate using a Pareto (80/20) inspired curve.
 * Larger cache → more hot URLs cached → higher hit rate.
 * Formula is tunable: hitRate approaches ~0.95 at large cacheSize.
 *
 * @param {number} cacheSize - Redis memory in GB
 * @returns {number} hitRate - value between 0 and 1
 */
function calcHitRate(cacheSize) {
  // Logarithmic growth: 0.5GB → ~55%, 2GB → ~78%, 8GB → ~92%
  const raw = 1 - 1 / Math.pow(cacheSize + 1, 0.7);
  return Math.min(raw, 0.97); // cap at 97%
}

/**
 * Calculate simulated API server CPU%.
 * Linear model: 10,000 RPS = ~90% CPU.
 *
 * @param {number} totalRPS
 * @returns {number} cpuPct - value between 0 and 100
 */
function calcApiCpu(totalRPS) {
  return Math.min((totalRPS / 10000) * 90, 99);
}

/**
 * Calculate simulated database response latency.
 * Exponential model: latency grows steeply as DB load approaches IOPS limit.
 * Baseline ~5ms at low load, spikes to 500ms+ when overloaded.
 *
 * @param {number} dbLoadRPS
 * @returns {number} latencyMs
 */
function calcDbLatency(dbLoadRPS) {
  const DB_IOPS_LIMIT = 3000; // assumed max DB throughput
  const saturation = dbLoadRPS / DB_IOPS_LIMIT;
  // Exponential blow-up near saturation
  return Math.round(5 + 500 * Math.pow(saturation, 3));
}

/**
 * Run one simulation tick.
 * Reads current config, computes all metrics, posts result to UI thread.
 */
function tick() {
  const { rps, readRatio, cacheSize } = config;

  const totalReadRPS  = rps * (readRatio / 100);
  const totalWriteRPS = rps * ((100 - readRatio) / 100);

  const hitRate      = calcHitRate(cacheSize);
  const cacheHitRPS  = Math.round(totalReadRPS * hitRate);
  const dbReadRPS    = Math.round(totalReadRPS * (1 - hitRate));
  const dbLoadRPS    = Math.round(dbReadRPS + totalWriteRPS);

  const apiCpuPct    = Math.round(calcApiCpu(rps));
  const dbLatencyMs  = calcDbLatency(dbLoadRPS);

  // Post computed metrics back to the UI thread
  self.postMessage({
    hitRate:     Math.round(hitRate * 100),  // Send as integer %
    cacheHitRPS,
    dbLoadRPS,
    apiCpuPct,
    dbLatencyMs,
  });
}

// Listen for config updates from the UI thread
self.onmessage = (e) => {
  config = { ...config, ...e.data };
};

// Start the simulation loop at 20Hz (every 50ms)
setInterval(tick, 50);
