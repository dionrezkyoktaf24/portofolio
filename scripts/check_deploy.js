const https = require('https');
https.get('https://gallerryofdion.vercel.app/', (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    console.log('contains certificates id:', html.includes('id="certificates"'));
    console.log('contains Validations & Awards:', html.includes('Validations & Awards'));
    console.log('contains Recognition:', html.includes('Recognition'));
    console.log('contains /images/certificates/:', html.includes('/images/certificates/'));
    console.log('preview:', html.slice(0, 4000));
  });
}).on('error', (err) => {
  console.error(err);
});
