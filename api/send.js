export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  try {
    const { webhookUrl, message } = req.body || {};
    const url = typeof webhookUrl === 'string' ? webhookUrl.trim() : '';

    if (!url.startsWith('https://discord.com/api/webhooks/') && !url.startsWith('https://discordapp.com/api/webhooks/')) {
      return res.status(400).json({ ok: false, error: 'Webhook URLが正しくありません' });
    }

    const discordRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: message || 'テスト通知',
      }),
    });

    if (!discordRes.ok) {
      const text = await discordRes.text();
      return res.status(discordRes.status).json({ ok: false, error: text });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
