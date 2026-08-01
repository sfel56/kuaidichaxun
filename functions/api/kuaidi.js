const TARGET = 'https://api.xcvts.cn/api/kuaidi';

export async function onRequestGet(context) {
  const { request } = context;
  const url = new URL(request.url);
  const id = url.searchParams.get('id') || '';
  const type = url.searchParams.get('type') || 'json';
  const target = `${TARGET}?id=${encodeURIComponent(id)}&type=${encodeURIComponent(type)}`;

  try {
    const resp = await fetch(target, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ code: -9, text: 'proxy request failed' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
