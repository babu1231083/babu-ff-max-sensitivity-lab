// Optional consent-based, non-identifying player feedback collector.
// Required Netlify env: FEEDBACK_ENABLED=true, FEEDBACK_ALLOWED_ORIGIN,
// SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY. Never expose service-role key in browser.
const json = (statusCode, body, origin = '') => ({
  statusCode,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    ...(origin ? { 'access-control-allow-origin': origin, 'vary': 'Origin' } : {})
  },
  body: JSON.stringify(body)
});
const allowedGames = new Set(['Free Fire', 'Free Fire MAX']);
const allowedResults = new Set(['Improved aim control', 'No noticeable change', 'Aim overshoots', 'Aim feels slow', 'Unstable / shaky']);
const cleanText = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';
export default async (request) => {
  const allowed = process.env.FEEDBACK_ALLOWED_ORIGIN || '';
  const origin = request.headers.origin || '';
  if (!allowed || origin !== allowed) return json(403, { error: 'Origin not allowed or feedback is not configured' });
  if (request.httpMethod === 'OPTIONS') return { statusCode: 204, headers: { 'access-control-allow-origin': allowed, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'Origin' }, body: '' };
  if (request.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' }, allowed);
  if (process.env.FEEDBACK_ENABLED !== 'true') return json(503, { error: 'Feedback collection is not enabled' }, allowed);
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return json(503, { error: 'Feedback database is not configured' }, allowed);
  if ((request.body || '').length > 8000) return json(413, { error: 'Feedback payload too large' }, allowed);
  let body;
  try { body = JSON.parse(request.body || '{}'); } catch { return json(400, { error: 'Invalid JSON' }, allowed); }
  const device = cleanText(body.device, 100), game = body.game, result = body.result;
  const rating = Number(body.rating), attempts = body.attempts == null ? null : Number(body.attempts), headshots = body.headshots == null ? null : Number(body.headshots);
  const gameVersion = cleanText(body.gameVersion, 40);
  if (!device || !allowedGames.has(game) || !allowedResults.has(result) || !Number.isInteger(rating) || rating < 1 || rating > 5) return json(400, { error: 'Invalid feedback fields' }, allowed);
  if ((attempts === null) !== (headshots === null) || (attempts !== null && (!Number.isInteger(attempts) || attempts < 1 || attempts > 500 || !Number.isInteger(headshots) || headshots < 0 || headshots > attempts))) return json(400, { error: 'Invalid practice metrics' }, allowed);
  const record = { device, game, rating, result, game_version: gameVersion || null, attempts, headshots };
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/player_feedback`, {
      method: 'POST',
      headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', prefer: 'return=minimal' },
      body: JSON.stringify(record)
    });
    if (!response.ok) return json(502, { error: 'Feedback database write failed' }, allowed);
    return json(200, { saved: true }, allowed);
  } catch {
    return json(502, { error: 'Feedback service temporarily unavailable' }, allowed);
  }
};
