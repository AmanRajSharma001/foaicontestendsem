const AI_TOKEN = import.meta.env.VITE_AI_TOKEN;
const MODEL = 'Qwen/Qwen3-1.7B:featherless-ai';
const API_URL = 'https://router.huggingface.co/v1/chat/completions';

/**
 * Send a chat completion request to HuggingFace router.
 * @param {Array<{role:string,content:string}>} messages
 * @returns {Promise<string>} the assistant reply text
 */
export async function sendChatMessage(messages) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${AI_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: 512,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`AI API error ${response.status}: ${err}`);
  }

  const result = await response.json();
  return result.choices?.[0]?.message?.content?.trim() ?? 'No response received.';
}

/**
 * Build the system prompt with live context data.
 * @param {{ position, astronauts, speedHistory, articles }}
 * @returns {string}
 */
export function buildSystemPrompt({ position, astronauts, speedHistory, articles }) {
  const posStr = position
    ? `Latitude: ${position.lat?.toFixed(4)}, Longitude: ${position.lng?.toFixed(4)}`
    : 'Unknown';

  const astroList = (astronauts || [])
    .map((a) => `${a.name} (${a.craft})`)
    .join(', ') || 'None';

  const latestSpeed = speedHistory?.length
    ? `${speedHistory[speedHistory.length - 1].speed?.toFixed(0)} km/h`
    : 'Unknown';

  const topHeadlines = (articles || [])
    .slice(0, 5)
    .map((a, i) => `${i + 1}. "${a.title}" – ${a.source?.name}`)
    .join('\n') || 'No news loaded.';

  return `You are the Mission Control AI assistant for an ISS Live Tracker & News Dashboard.
You ONLY answer questions about ISS tracking data, astronaut information, and the dashboard news articles shown below.
If asked anything else, reply exactly: "I can only answer questions related to ISS tracking and dashboard news."

=== CURRENT ISS DATA ===
Position: ${posStr}
Speed: ${latestSpeed}
Astronauts in Space: ${astroList}

=== TOP NEWS HEADLINES ===
${topHeadlines}

Always be concise, factual, and helpful. Use the data above as your source of truth.`;
}
