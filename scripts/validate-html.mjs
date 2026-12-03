import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const pages=['index.html','employee/index.html','employer/index.html','recruiter/index.html','master/index.html'];
const directory=mkdtempSync(join(tmpdir(),'cc-inline-js-'));
let checked=0;
try {
  for(const page of pages){
    const html=readFileSync(page,'utf8');
    if(!html.trimEnd().endsWith('</html>'))throw new Error(page+': Content after closing HTML tag');
    const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
    const opens=[...html.matchAll(/<script\b/gi)].length;
    if(scripts.length!==opens)throw new Error(page+': Unmatched script tags');
    scripts.forEach((match,index)=>{
      if(/\bsrc\s*=/.test(match[1]))return;
      const code=match[2];
      if(!code.trim())return;
      const file=join(directory,'inline-'+checked+'.js');
      writeFileSync(file,code);
      const test=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
      if(test.status!==0)throw new Error(page+' inline script '+(index+1)+': '+(test.stderr||test.stdout));
      checked++;
    });
  }
  console.log('Validated '+checked+' inline JavaScript blocks across '+pages.length+' Core Connect pages.');
} finally { rmSync(directory,{recursive:true,force:true}); }
