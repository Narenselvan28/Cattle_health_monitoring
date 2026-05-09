import React, { useEffect } from 'react';
import useStore from '../store/useStore';

/**
 * ADAPTIVE SAMPLING HOOK
 * -----------------------
 * Monitors Cow Health via Socket
 * Switches Interval between 2s (Alert/Init) and 10s (Normal)
 */
const useAdaptiveSampling = () => {
    const { samplingInterval, setSamplingInterval, cattleList } = useStore();

    useEffect(() => {
        // Initial Phase: 2s (Learning Baseline)
        console.log("🛠️ [SAMPLING] Initial Baseline Learning Mode (2s)");
        setSamplingInterval(2000);

        const checkHealth = () => {
             const hasAlert = cattleList.some(c => c.status === 'warning' || c.status === 'critical');
             
             if (hasAlert) {
                 // ALERT PHASE: 2s (High Res Monitoring)
                 setSamplingInterval(2000);
                 console.log("🚨 [SAMPLING] Alert Detected. High-Resolution Mode Active (2s).");
             } else {
                 // NORMAL PHASE: 5s (Power Save / Efficiency)
                 setSamplingInterval(5000); 
                 console.log("🟢 [SAMPLING] Healthy Baseline. Adaptive Efficiency Mode (5s).");
             }
        };

        const timer = setInterval(checkHealth, 10000);
        return () => clearInterval(timer);
    }, [cattleList, setSamplingInterval]);

    return samplingInterval;
};

export default useAdaptiveSampling;
