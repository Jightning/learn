/* Consecutive labels must not change routes or derive position from stable IDs. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { serveDist } from '../helpers/browser-harness.mjs';
const files={'course.json':JSON.stringify({code:'ORDER',title:'Order fixture'})};
for(const [folder,id,num] of [['06-api','s6',2],['14-web','s14',1],['15-react','s15',3]]) {
 files[`sections/${folder}/_section.json`]=JSON.stringify({id,num,title:`Topic ${num}`});
 files[`sections/${folder}/1-lesson.json`]=JSON.stringify({title:'Stable lesson',blocks:[{t:'p',h:'Existing lesson content.'}]});
}
const server=await serveDist(process.cwd(), "127.0.0.1");const browser=await chromium.launch();
try{
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/courses/demo.json',r=>r.fulfill({json:files}));
  await page.goto(server.origin+'/#/demo/s6-1');await page.locator('.sec-body').waitFor();
  assert.match(await page.locator('.sec-body .eyebrow').first().textContent(),/Section 02 of 3/);
  assert.deepEqual(await page.locator('.rail .sec-num').allTextContents(),['01','02','03']);
  assert.equal(await page.locator('.rail .is-seen').count(),1);
  assert.equal(await page.locator('.rail .active .sub-num').first().textContent(),'2.1');
  await page.goto(server.origin+'/#/demo/s14-1');await page.locator('#s14').waitFor();
  assert.equal(await page.locator('.rail .is-seen').count(),0);
  assert.match(await page.locator('.sec-body .eyebrow').first().textContent(),/Section 01 of 3/);
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('passed: stable routes, consecutive labels and position markers at desktop and phone widths');
}finally{await browser.close();await server.close();}
