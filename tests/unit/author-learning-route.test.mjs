import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { indexTeaching, teachingPacket } from '../../tools/lib/author-teaching.mjs';
import { acceptReview, recordReviewView, readReview } from '../../tools/lib/author-review.mjs';
import { planSignature } from '../../tools/lib/author-packets.mjs';
import { learningRouteReviews } from '../../tools/lib/author-learning-route.mjs';
const route = () => ({ mode: 'external', opening: 'Build a list of saved automation runs before discussing row identity.',
  assumed: ['JavaScript'], introduce: ['component', 'state'], localRole: 'Orient, assign reading and apply it to a reorder bug.',
  resources: [{url:'https://react.dev/learn/your-first-component',unit:'Components: UI building blocks',purpose:'Introduce React before state.',checked:'2026-11-12',access:'Public text.'}],
  structure:[{title:'What screen are we building?',job:'Orient before example terms.'}] });
const plan = () => ({data:{teachingRouteRequired:['s1-1'],reader:{background:['JavaScript']},lessons:[{id:'s1-1',teaching:{outcome:'Explain component identity',practice:'Predict a reordered list with unsaved edits.',route:route()}}]}});
const report = () => ({teachingRoutes:{'s1-1':Object.fromEntries(['opening','foundations','resource','structure','transfer'].map(k=>[k,`block-a: inspected ${k} with the declared reader and source.`]))}});
const index = () => ({evidence:{source:'original'},entries:[{id:'author-plan',kind:'plan',content:plan().data,hash:'plan'},
 {id:'block-a',kind:'block',sub:'s1-1',content:{},hash:'a',position:1},
 {id:'placement-s1-1',kind:'placement',sub:'s1-1',content:{quiz:['q1']},hash:'p'},
 {id:'q1',kind:'bank',content:{},hash:'q'}]});
test('required routes fail before draft; external route needs exact resource and learning decisions',()=>{
 const good=plan();indexTeaching(good);
 const failures=[p=>delete p.data.lessons[0].teaching.route,p=>p.data.lessons[0].teaching.route.resources=[],
 p=>delete p.data.lessons[0].teaching.route.resources[0].unit,p=>p.data.lessons[0].teaching.route.opening='',
 p=>p.data.lessons[0].teaching.route.resources[0].url='javascript:alert(1)',p=>p.data.lessons[0].teaching.route.structure=[],
 p=>p.data.teachingRouteRequired=['missing']];
 for(const change of failures){const p=plan();change(p);assert.throws(()=>indexTeaching(p));}
 const native=plan();native.data.lessons[0].teaching.route.mode='native';native.data.lessons[0].teaching.route.resources=[];indexTeaching(native);
 const legacy=plan();delete legacy.data.teachingRouteRequired;delete legacy.data.lessons[0].teaching.route;indexTeaching(legacy);
});
test('lesson packets carry the actual route and route edits invalidate completion signatures',()=>{
 const p=plan();const packet=teachingPacket({plan:p,subsection:{id:'s1-1'}});assert.deepEqual(packet.teaching.route,route());
 const prior=planSignature(p,'s1-1');p.data.lessons[0].teaching.route.resources[0].unit='Different required section';
 assert.notEqual(planSignature(p,'s1-1'),prior);
});
test('acceptance needs reader judgments; changes to reading, resources or placed answers require re-review',()=>{
 const state=mkdtempSync(join(tmpdir(),'route-review-'));
 try {
 const i=index();recordReviewView(state,i,i.entries.map(e=>e.id));
 assert.throws(()=>acceptReview(state,i),/teachingRoutes/);
 acceptReview(state,i,report());assert.equal(readReview(state).status,'accepted');acceptReview(state,i);
 for(const change of [v=>v.entries[1].hash='new prose',v=>v.entries[3].hash='new answer',
 v=>v.entries[0].content.lessons[0].teaching.route.resources[0].unit='new unit',v=>v.evidence.source='new source']) {
  const v=structuredClone(i);change(v);assert.throws(()=>acceptReview(state,v),/teachingRoutes/);
 }
 const bad=report();delete bad.teachingRoutes['s1-1'].opening;assert.throws(()=>acceptReview(state,i,bad),/opening/);
 const missing=index();delete missing.entries[0].content.lessons[0].teaching.route;assert.throws(()=>acceptReview(state,missing,report()),/learning route/);
 }finally{rmSync(state,{recursive:true,force:true});}
});
test('course-wide requirement catches newly appended lessons without migrating untouched legacy content',()=>{
 const p=plan();p.data.teachingRouteRequired=true;p.data.teachingRouteLegacy=['s1-1'];delete p.data.lessons[0].teaching.route;
 indexTeaching(p);p.data.lessons.push({id:'s1-2',teaching:{outcome:'Use Docker'}});
 assert.throws(()=>indexTeaching(p),/learning route/);
 p.data.lessons[1].teaching={outcome:'Use Docker',practice:'Distinguish build from run',route:route()};indexTeaching(p);
});

test('reusing a reader judgment checks the full chain of declared teaching prerequisites', () => {
  const i = index();
  i.entries[0].content = { lessons: [
    { id: 's1-1', teaching: { introduces: ['bands'] } },
    { id: 's1-2', teaching: { requires: [{ id: 'bands' }], introduces: [{ id: 'carriers' }] } },
    { id: 's1-3', teaching: { requires: ['carriers'], practice: 'Predict carrier flow.', route: route() } },
    { id: 's2-1' },
  ] };
  i.entries = [i.entries[0],
    { id: 'bands-anchor', kind: 'block', sub: 's1-1', content: { introduces: ['bands'] }, hash: 'a' },
    { id: 'thermal-explanation', kind: 'block', sub: 's1-1', content: {}, hash: 'b' },
    { id: 'carriers-anchor', kind: 'block', sub: 's1-2', content: { introduces: ['carriers'] }, hash: 'c' },
    { id: 'carrier-flow', kind: 'block', sub: 's1-3', content: {}, hash: 'd' },
    { id: 'unrelated', kind: 'block', sub: 's2-1', content: {}, hash: 'e' },
  ];
  const evidence = { teachingRoutes: { 's1-3': report().teachingRoutes['s1-1'] } };
  const previous = { learningRoutes: learningRouteReviews(i, evidence) };
  const unrelated = structuredClone(i);
  unrelated.entries[5].hash = 'unrelated edit';
  assert.deepEqual(learningRouteReviews(unrelated, null, previous), previous.learningRoutes);
  const earlier = structuredClone(i);
  earlier.entries[2].hash = 'removed explanation of thermal excitation';
  assert.throws(() => learningRouteReviews(earlier, null, previous), /s1-3 needs current teachingRoutes/);
});

test('unplanned new lessons cannot bypass the course-wide route policy',()=>{
 const p=plan();p.data.teachingRouteRequired=true;
 assert.throws(()=>teachingPacket({plan:p,subsection:{id:'s2-1'}}),/plan entry and learning route/);
 const i=index();i.entries[0].content.teachingRouteRequired=true;
 i.entries.push({id:'new-block',kind:'block',sub:'s2-1',content:{},hash:'new'});
 const state=mkdtempSync(join(tmpdir(),'route-unplanned-'));
 try{assert.throws(()=>acceptReview(state,i,report()),/plan entry and learning route/);}
 finally{rmSync(state,{recursive:true,force:true});}
});

test('assignment policy requires a testable task and carries it into packets and fresh review',()=>{
 const p=plan();p.data.assignmentRequired=true;
 assert.throws(()=>indexTeaching(p),/teaching.assignment/);
 const assignment=Object.fromEntries(['capability','task','success','transfer','assistance','setup','selection'].map(k=>[k,`Concrete ${k}`]));
 p.data.lessons[0].teaching.assignment=assignment;indexTeaching(p);
 assert.deepEqual(teachingPacket({plan:p,subsection:{id:'s1-1'}}).teaching.assignment,assignment);
 for(const key of Object.keys(assignment)){
  const bad=structuredClone(p);delete bad.data.lessons[0].teaching.assignment[key];assert.throws(()=>indexTeaching(bad),new RegExp(key));
 }
 const i=index();i.entries[0].content=p.data;
 const state=mkdtempSync(join(tmpdir(),'assignment-review-'));
 try{
  recordReviewView(state,i,i.entries.map(e=>e.id));acceptReview(state,i,report());
  const changed=structuredClone(i);changed.entries[0].content.lessons[0].teaching.assignment.transfer='A different independent test';
  assert.throws(()=>acceptReview(state,changed),/current teachingRoutes/);
 }finally{rmSync(state,{recursive:true,force:true});}
});
