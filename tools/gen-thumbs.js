const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Edit tools/projects.json with your list: [{ "name": "My Site", "url": "https://..." }]
const projects = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'projects.json'), 'utf8')
);

function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function getScreenshotUrl(targetUrl) {
  const api =
    'https://api.microlink.io/?url=' +
    encodeURIComponent(targetUrl) +
    '&screenshot=true&meta=false';
  const res = await fetch(api);
  const json = await res.json();
  if (json.status !== 'success' || !json.data || !json.data.screenshot) {
    throw new Error('microlink failed: ' + JSON.stringify(json).slice(0, 200));
  }
  return json.data.screenshot.url;
}

(async () => {
  for (const p of projects) {
    try {
      const imgUrl = await getScreenshotUrl(p.url);
      const imgRes = await fetch(imgUrl);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      await new Promise((r) => setTimeout(r, 1500));
      const file = path.join(OUT_DIR, slug(p.name) + '.png');
      fs.writeFileSync(file, buf);
      console.log('OK  ' + p.name + ' -> ' + path.relative(ROOT, file) + ' (' + buf.length + ' bytes)');
    } catch (e) {
      console.error('FAIL ' + p.name + ' (' + p.url + '): ' + e.message);
    }
  }
})();
