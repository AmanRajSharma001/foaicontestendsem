import axios from 'axios';

// The new stable HTTPS endpoint for ISS tracking
const ISS_BASE = 'https://api.wheretheiss.at/v1/satellites/25544';

const issClient = axios.create({
  timeout: 15_000,
});

/**
 * Fetch current ISS location.
 * Returns { latitude, longitude, timestamp }
 */
export async function fetchISSPosition() {
  const { data } = await issClient.get(ISS_BASE);
  return {
    lat: parseFloat(data.latitude),
    lng: parseFloat(data.longitude),
    timestamp: data.timestamp * 1000, // convert to ms
  };
}

/**
 * Fetch list of astronauts currently in space.
 * Uses a CORS proxy to securely fetch from the HTTP open-notify API over HTTPS.
 * Returns Array<{ name: string, craft: string }>
 */
export async function fetchAstronauts() {
  const targetUrl = 'http://api.open-notify.org/astros.json';
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;
  
  const { data } = await issClient.get(proxyUrl);
  const parsed = JSON.parse(data.contents);
  return parsed.people || [];
}
