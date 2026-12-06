import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { loadCourse } from '../../tools/lib/load.mjs';
import { parseCourse } from '../../src/lib/parse.js';
import { buildIndex } from '../../src/lib/index.js';

test('explicit display ordering preserves stable lesson links in disk and imported courses',()=>{
 const files={'course.json':JSON.stringify({title:'Order fixture',code:'ORDER'})};
 for(const [folder,id,num] of [['06-api','s6',2],['14-web','s14',1],['15-react','s15',3]]) {
  files[`sections/${folder}/_section.json`]=JSON.stringify({id,num,title:id});
  files[`sections/${folder}/1-lesson.json`]=JSON.stringify({title:'Lesson',blocks:[{t:'p',h:'Read this.',authorId:`block-${id}`}],quiz:[]});
 }
 const temp=mkdtempSync(join(tmpdir(),'section-order-'));
 try {
  for(const [name,text] of Object.entries(files)){const target=join(temp,name);mkdirSync(join(target,'..'),{recursive:true});writeFileSync(target,text);}
  for(const parsed of [loadCourse(temp),parseCourse(files)]) {
   assert.deepEqual(parsed.errors,[]);
   assert.deepEqual(parsed.course.sections.map(s=>[s.id,s.num,s.subs[0].id]),[['s14',1,'s14-1'],['s6',2,'s6-1'],['s15',3,'s15-1']]);
   const idx=buildIndex(parsed.course);assert.equal(idx.SUBS['s14-1'].num,'1.1');assert.equal(idx.SUBS['s6-1'].num,'2.1');
  }
 }finally{rmSync(temp,{recursive:true,force:true});}
});
