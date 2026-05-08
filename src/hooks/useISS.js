import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchISSPosition, fetchAstronauts } from '../services/issService.js';
import { calculateSpeed, formatTime } from '../utils/haversine.js';

const MAX_POSITIONS = 15;
const MAX_SPEED_HISTORY = 30;
const POLL_INTERVAL_MS = 15_000;

export function useISS() {
  const [position, setPosition]           = useState(null);
  const [positions, setPositions]         = useState([]);
  const [speedHistory, setSpeedHistory]   = useState([]);
  const [astronauts, setAstronauts]       = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [lastUpdated, setLastUpdated]     = useState(null);

  const prevPositionRef = useRef(null);
  const intervalRef     = useRef(null);

  const fetchPosition = useCallback(async () => {
    try {
      const pos = await fetchISSPosition();
      let speed = 0;
      if (prevPositionRef.current) {
        const timeDiffSeconds = (pos.timestamp - prevPositionRef.current.timestamp) / 1000;
        speed = calculateSpeed(prevPositionRef.current, pos, timeDiffSeconds);
      }

      setPosition(pos);
      prevPositionRef.current = pos;

      setPositions((prev) => {
        const next = [...prev, pos];
        return next.length > MAX_POSITIONS ? next.slice(-MAX_POSITIONS) : next;
      });

      setSpeedHistory((prev) => {
        const entry = { time: formatTime(pos.timestamp), speed, timestamp: pos.timestamp };
        const next  = [...prev, entry];
        return next.length > MAX_SPEED_HISTORY ? next.slice(-MAX_SPEED_HISTORY) : next;
      });

      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch ISS position');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAstros = useCallback(async () => {
    try {
      const data = await fetchAstronauts();
      setAstronauts(data);
    } catch (err) {
      console.error('Astronauts fetch error:', err);
    }
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    fetchPosition();
  }, [fetchPosition]);

  useEffect(() => {
    fetchPosition();
    fetchAstros();

    intervalRef.current = setInterval(fetchPosition, POLL_INTERVAL_MS);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [fetchPosition, fetchAstros]);

  return {
    position,
    positions,
    speedHistory,
    astronauts,
    loading,
    error,
    lastUpdated,
    refresh,
  };
}
