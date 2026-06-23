const fs = require('fs');
const xml2js = require('xml2js');
const { execSync } = require('child_process');

execSync('unzip -p sample/FORMAT.docx word/document.xml > doc.xml');
const xml = fs.readFileSync('doc.xml', 'utf8');

xml2js.parseString(xml, (err, result) => {
  if (err) throw err;
  const body = result['w:document']['w:body'][0];
  const paras = body['w:p'];
  
  paras.forEach(p => {
    let text = '';
    const runs = p['w:r'] || [];
    runs.forEach(r => {
      if (r['w:t']) {
        r['w:t'].forEach(t => {
          text += (typeof t === 'string' ? t : t._);
        });
      }
      if (r['w:tab']) {
        text += '\t';
      }
    });
    console.log(text);
  });
});
