import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readExport} from '../lib/export-store.ts';
import {resolveTopicRegistry} from '../lib/domain/topics.ts';
import {createStaticData} from '../lib/static-data.ts';
import {policySchema,lifecycle} from '../lib/domain/model.ts';

const store=readExport('data/store') as any;
const revision=(id:string,version:number)=>policySchema.parse(JSON.parse(store.tables.revisions.find((r:any)=>r.policy_id===id&&r.version===version).data));
// Each check reads the version this round wrote, so later rounds can move the matter on.
const roundVersion=(id:string)=>Math.max(...store.tables.revisions.filter((r:any)=>r.policy_id===id&&r.recorded_at.startsWith('2026-12-09')).map((r:any)=>r.version));
const round=(id:string)=>revision(id,roundVersion(id));
const previous=(id:string)=>revision(id,roundVersion(id)-1);
const scans=store.tables.scan_runs.filter((r:any)=>r.id.startsWith('r20261209')).map((r:any)=>JSON.parse(r.data));
const today='2026-12-09';

test('promulgated federal laws take the day after the gazette as commencement and keep their history',()=>{
 for(const id of ['de-co2-price-corridor-2027','de-grid-support-proposal-2027','de-cyber-defence-act-2026']){
  const p=round(id),old=previous(id);
  assert.equal(p.phase,'adopted',id);assert.equal(p.effectiveDate,'2026-12-03',id);assert.equal(p.nextDate,null,id);
  for(const e of old.events)assert.deepEqual(p.events.find(x=>x.id===e.id),e,id+' keeps history');
  assert.equal(lifecycle(p,today),'已生效',id);
 }
});

test('the VAT anti-fraud directive records the adopted end date, not the proposed one',()=>{
 const p=round('eu-vat-anti-fraud-tools-2030');
 assert.equal(p.phase,'adopted');assert.equal(p.effectiveDate,'2026-12-21');
 assert.match(p.title,/2030年12月31日/);assert.doesNotMatch(p.title,/2030年6月/);
 assert(p.sources.some(s=>s.url.includes('cd65c755-ed28-11f1-b745-01aa75ed71a1')),'cites the Official Journal text');
 assert.equal(lifecycle(p,today),'已通过 · 待生效');
});

test('the pharma package separates entry into force, general application and the first early provisions',()=>{
 const p=round('eu-pharma-package-council-2026');
 assert.equal(p.status,'phased');assert.equal(p.effectiveDate,'2026-12-23');
 assert.equal(p.nextDate,'2027-06-24');assert.equal(p.nextKind,'implementation');
 assert.match(p.title,/2028年12月24日/);
});

test('cabinet bills and a first reading stay pending',()=>{
 for(const id of ['de-fuel-price-cap-2027','de-building-type-e-basic-standard-2027','de-administrative-procedure-deemed-approval-2027','de-strategic-gas-reserve-2027']){
  const p=round(id);assert.equal(p.phase,'pending',id);assert.equal(p.effectiveDate,null,id);
  assert.equal(lifecycle(p,today),'尚未通过',id);
 }
 const gas=round('de-strategic-gas-reserve-2027');
 assert(gas.events.some(e=>e.date==='2026-12-09'),'records the Bundestag first reading');
 assert(gas.sources.some(s=>s.url.includes('kw50-de-gasreserve')));
});

test('application dates that differ from adoption are stated',()=>{
 const by=round('by-parking-fee-caps-lifted-2027');
 assert.equal(by.effectiveDate,'2027-01-01');assert.equal(lifecycle(by,today),'已通过 · 待生效');
 const oss=round('eu-vat-oss-energy-supplies-2027');
 assert.equal(oss.effectiveDate,'2027-01-01');assert.equal(oss.nextDate,'2028-07-01');
 const he=round('he-skilled-immigration-central-office-2026');
 assert.equal(he.phase,'adopted');assert.equal(he.nextDate,null);
});

test('ongoing days and gazettes read only through a render are never complete',()=>{
 assert(scans.length>0);
 for(const s of scans){
  if(s.windowEnd>=today)assert.notEqual(s.status,'complete',s.id);
  if(s.sourceUrl==='https://www.recht.bund.de/de/home/home_node.html')assert.notEqual(s.status,'complete',s.id);
  if(s.status==='complete')assert.equal(s.totalListed,s.recordIds.length+s.excluded.length,s.id);
 }
 const stamp=store.tables.settings.find((s:any)=>s.key==='lastReviewAt:EU').value;
 assert(stamp>='2026-12-09','the region stamp only moves forward');
});

test('gazette promulgations join their Bundesrat and Landtag records, and separate laws stay apart',()=>{
 const data=createStaticData(store);
 const topics=resolveTopicRegistry(JSON.parse(readFileSync('data/topics.json','utf8')),data);
 const ids=(id:string)=>topics.find(t=>t.id===id)!.recordIds;
 assert(ids('de-fuel-emissions-2026').includes('bgbl-2026-359'));
 assert(ids('de-fiscal-equalisation-2026').includes('bgbl-2026-354'));
 assert.deepEqual([...ids('de-cyber-resilience-act-implementation-2026')].sort(),['bgbl-2026-355','br-1070-result-top-7']);
 assert(ids('bb-egovernment-act-ai-2026').includes('bb-2026-gvbl1-36-egovg'));
 assert(ids('eu-vat-anti-fraud-extension-2030').includes('eu-oj-l-202602653'));
 assert(ids('eu-pharma-package-council-positions').includes('eu-oj-l-202602648'));
 assert(ids('eu-pharma-package-council-positions').includes('eu-oj-l-202602649'));
 assert(ids('de-strategic-gas-reserve-2027').includes('de-20261209-bt-gasreserve-first-reading'));
 assert(!ids('de-fuel-price-cap-2027').includes('bgbl-2026-359'),'the price cap and fuel emissions trading are different matters');
 assert(!ids('eu-vat-oss-energy-supplies-2027').includes('eu-oj-l-202602653'),'OSS for energy and the reverse charge extension are different matters');
});
