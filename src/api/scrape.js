export default async function handler(req, res) {
  // Enable CORS so your frontend can call this function
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).json({ error: 'Missing target URL parameter' });
  }

  try {
    // Perform server-to-server fetch (No CORS restrictions here!)
    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Target site unreachable' });
    }

    const html = await response.text();
    
    // Send the raw HTML back to your frontend
    return res.status(200).json({ html });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch target website' });
  }
}