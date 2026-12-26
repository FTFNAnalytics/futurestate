'use strict';
// Run with node app/scripts/assert-canada-2035.cjs from the repository root.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const home = path.resolve(__dirname, '../src/homepage') + path.sep;
const read = file => fs.readFileSync(home + file,'utf8');
const src = read('home.js');
const html = read('home.html');
const brief = '/downloads/canada-2035/FTFN-Canada-2035.pdf';
assert.ok(html.includes('href="' + brief + '"'));
const pdf = fs.readFileSync(path.resolve(__dirname, '../public' + brief));
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
const extract = (a, b, expression) => {
  const start=src.indexOf(a), stop=src.indexOf(b,start+1);
  assert.ok(start>=0 && stop>start);
  return vm.runInNewContext(src.slice(start,stop)+'\n'+expression, {},{timeout:1500});
};
const {solve,end,D} = extract('const rows=', 'const by=', '({solve,end,D})');
const stories = extract('const stories=', 'const num=', 'stories');
assert.equal(stories.length,8);
for (const story of stories) {
  assert.ok(html.includes(story.headline),story.label);
  for (const [caption,text] of story.chain) {
    assert.ok(html.includes(text),story.label+' '+caption);
  }
  assert.ok(html.includes(story.note));
  for (const [label,href] of story.refs) {
    if (href.startsWith('#')) assert.ok(html.includes('id="'+href.slice(1)+'"'),label);
  }
}
const close=(actual,expected)=>assert.ok(Math.abs(expected-actual)<1e-8,actual+' != '+expected);
for (const loss of [0,5,10,20]) for (const hours of [0,2]) {
  const rows=solve({...D,loss,hours});
  let debt=0;
  for (const [i,row] of rows.entries()) {
    const t=i/4, s=loss*t/100, h=hours*t/100, gap=1-(1-s)*(1-h);
    const wages=[3427,3552,3681,3826,3975][i]*1426.060/3247.208;
    const jobs=[20.514,20.768,20.985,21.140,21.293][i];
    const support=6*jobs*s;
    const tax=wages*gap*(.125+.025*.875)-support*.025-.045*wages*s;
    const receipts=tax+[34.3,35.5,36.7,38.2,39.7][i]*gap;
    const cost=support+10*t+debt*.04+receipts;
    debt+=cost;
    close(row.deficit,[62.3,62.5,57.6,53.4,52.9][i]+cost);
    close(row.gap,wages*gap);
    close(row.hoursPay,wages*(1-s)*h);
    close(row.tax,tax);
    close(row.lost,receipts);
    close(row.debt,debt);
    close(row.cppLoss,[74.903,75.440,78.849,81.838,84.858][i]*gap);
  }
}
close(end({...D,loss:0,care:0,climate:0}).deficit,52.9);
close(end({...D,mode:'hiring'}).missing,.5625);
close(end({...D,mode:'u'}).jobLevel,22.677*.90);
assert.equal(end({...D,...stories[0].model}).deficit.toFixed(1),'105.4');
assert.equal(end(D).deficit.toFixed(1),'99.7');
console.log('Verified 8 stories, 40 annual results, 3 labour definitions and the budget reference.');
