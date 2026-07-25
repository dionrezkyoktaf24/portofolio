const https = require('https');
https.get('https://gallerryofdion.vercel.app/', res => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    const idx = html.indexOf('id="certificates"');
    console.log('index', idx);
    if (idx !== -1) {
      const start = Math.max(0, idx - 500);
      const end = Math.min(html.length, idx + 4000);
      console.log(html.slice(start, end));
    } else {
      console.log('certificates section not found');
    }
  });
}).on('error', err => console.error(err));
