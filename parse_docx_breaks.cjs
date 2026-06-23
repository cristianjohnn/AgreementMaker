const fs = require('fs');
const xml2js = require('xml2js');

const xml = fs.readFileSync('doc.xml', 'utf8');

xml2js.parseString(xml, (err, result) => {
  if (err) throw err;
  const body = result['w:document']['w:body'][0];
  const paras = body['w:p'];
  
  let page = 1;
  paras.forEach(p => {
    let text = '';
    const runs = p['w:r'] || [];
    runs.forEach(r => {
      // Check for page break
      if (r['w:br']) {
        r['w:br'].forEach(br => {
          if (br.$ && br.$['w:type'] === 'page') {
            console.log(`\n--- PAGE BREAK (End of Page ${page}) ---\n`);
            page++;
          }
        });
      }
      
      // Check for lastRenderedPageBreak
      if (r['w:lastRenderedPageBreak']) {
         // console.log(`\n--- LAST RENDERED PAGE BREAK (Start of Page ${page+1}) ---\n`);
      }

      if (r['w:t']) {
        r['w:t'].forEach(t => {
          text += (typeof t === 'string' ? t : t._);
        });
      }
    });
    if (text.trim()) console.log(`[Page ${page}] ` + text);
  });
});
