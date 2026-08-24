import { useEffect, useRef } from 'react';
import { useStore } from './store.js';

/**
 * useSimulation — Custom React hook.
 *
 * Responsibilities:
 *  1. Spin up the Web Worker once on mount.
 *  2. Watch Zustand for slider changes (rps, readRatio, cacheSize).
 *     Whenever they change, send the new config to the worker.
 *  3. Listen for tick results from the worker and write them
 *     into the Zustand `metrics` slice.
 *  4. Terminate the worker cleanly when the component unmounts.
 */
export function useSimulation() {
  // useRef keeps the worker instance alive across re-renders
  // without triggering a re-render itself when it changes.
  const workerRef = useRef(null);

  // Read the current simulation inputs from the store
  const rps       = useStore((state) => state.rps);
  const readRatio = useStore((state) => state.readRatio);
  const cacheSize = useStore((state) => state.cacheSize);

  // Grab the setter to write results back into the store
  const setMetrics = useStore((state) => state.setMetrics);

  // --- Effect 1: Create the worker once on mount, destroy on unmount ---
  useEffect(() => {
    // Vite-specific syntax to load a Worker as an ES module
    workerRef.current = new Worker(
      new URL('./simWorker.js', import.meta.url),
      { type: 'module' }
    );

    // When the worker posts a tick result, write it to the Zustand store
    workerRef.current.onmessage = (e) => {
      setMetrics(e.data);
    };

    // Cleanup: kill the worker thread when App unmounts
    return () => {
      workerRef.current.terminate();
    };
  }, []); // Empty array = run once on mount only

  // --- Effect 2: Send updated config to worker whenever sliders change ---
  useEffect(() => {
    if (workerRef.current) {
      workerRef.current.postMessage({ rps, readRatio, cacheSize });
    }
  }, [rps, readRatio, cacheSize]); // Re-runs whenever any of these change
}
