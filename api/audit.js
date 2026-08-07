export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url } = req.query;
  if (!url) {
    return res.status(400).json({ error: 'Missing url parameter' });
  }

  const REQUEST_HEADERS = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept':
      'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.5',
    'Cache-Control': 'no-cache',
  };

  async function pathExists(baseUrl, paths) {
    for (const path of paths) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const response = await fetch(baseUrl + path, {
          method: 'GET',
          headers: REQUEST_HEADERS,
          redirect: 'follow',
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.status >= 200 && response.status < 400) {
          return true;
        }
      } catch {
        continue;
      }
    }
    return false;
  }

  try {
    const response = await fetch(url, { headers: REQUEST_HEADERS });

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Target site returned status: ${response.status} ${response.statusText}`,
      });
    }

    const html = await response.text();

    if (!html || html.trim().length < 100) {
      return res.status(400).json({
        error: 'Target website returned empty or insufficient content.',
      });
    }

    const [privacy, terms, about, contact] = await Promise.all([
      pathExists(url, [
        '/privacy', '/privacy-policy', '/privacy-policy.html',
        '/privacy-policy.php', '/privacy.html', '/privacy.php', '/gdpr',
      ]),
      pathExists(url, [
        '/terms', '/terms-of-service', '/terms-of-service.html',
        '/terms.html', '/terms.php', '/terms-and-conditions',
        '/tos', '/terms-of-use',
      ]),
      pathExists(url, [
        '/about', '/about-us', '/about.html', '/about.php',
        '/about-me', '/our-story',
      ]),
      pathExists(url, [
        '/contact', '/contact-us', '/contact.html', '/contact.php',
        '/contact-me', '/support', '/help',
      ]),
    ]);

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

    return res.status(200).json({
      html,
      pathChecks: { privacy, terms, about, contact },
    });
  } catch (error) {
    console.error('Audit Proxy Error:', error);
    return res.status(500).json({
      error: `Failed to fetch website: ${error.message || 'Unknown network error'}`,
    });
  }
}