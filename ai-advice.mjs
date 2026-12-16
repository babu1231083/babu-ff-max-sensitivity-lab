// Optional server-side AI scaffold. Disabled until server environment variables are set.
// Required Netlify env: OPENAI_API_KEY, OPENAI_MODEL, AI_ALLOWED_ORIGIN
const json = (statusCode, body) => ({ statusCode, headers: { 'content-type':'application/json; charset=utf-8', 'cache-control':'no-store' }, body: JSON.stringify(body) });
export default async (request) => {
  if (request.httpMethod !== 'POST') return json(405,{error:'Method not allowed'});
  const origin = request.headers.origin || '';
  const allowed = process.env.AI_ALLOWED_ORIGIN || '';
  if (!allowed || origin !== allowed) return json(403,{error:'Origin not allowed or AI is not configured'});
  if (process.env.AI_ENABLED !== 'true') return json(503,{error:'AI is disabled until production rate limiting is configured'});
  const key = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;
  if (!key || !model) return json(503,{error:'AI service is not configured'});
  if ((request.body || '').length > 5000) return json(413,{error:'Request too large'});
  let input;
  try { input = JSON.parse(request.body || '{}'); } catch { return json(400,{error:'Invalid JSON'}); }
  const allowedFields = ['device','game','fps','ram','refreshRate','general','redDot','result'];
  if (!input || typeof input !== 'object' || Object.keys(input).some(k=>!allowedFields.includes(k))) return json(400,{error:'Unsupported fields'});
  const compact = Object.fromEntries(allowedFields.filter(k=>input[k]!==undefined).map(k=>[k,String(input[k]).slice(0,120)]));
  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST', headers:{'authorization':`Bearer ${key}`,'content-type':'application/json'},
      body:JSON.stringify({model,temperature:0.2,max_tokens:220,messages:[
        {role:'system',content:'Give cautious, concise game sensitivity calibration advice only. Never promise headshots or perfect settings. Recommend changing one value by a small amount and testing under the same conditions. Do not ask for personal data.'},
        {role:'user',content:JSON.stringify(compact)}
      ]})
    });
    const result = await upstream.json();
    if (!upstream.ok) return json(502,{error:'AI provider request failed'});
    return json(200,{advice:result.choices?.[0]?.message?.content || 'No advice returned.'});
  } catch { return json(502,{error:'AI service temporarily unavailable'}); }
};
