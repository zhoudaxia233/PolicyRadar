import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readExport} from '../lib/export-store.ts';
import {resolveTopicRegistry} from '../lib/domain/topics.ts';
import {createStaticData} from '../lib/static-data.ts';
import {policySchema,lifecycle,detailLabels} from '../lib/domain/model.ts';

const store=readExport('data/store') as any;
const revision=(id:string,version:number)=>policySchema.parse(JSON.parse(store.tables.revisions.find((r:any)=>r.policy_id===id&&r.version===version).data));
// Each check reads the version this round wrote, so later rounds can move the matter on.
const roundVersion=(id:string)=>Math.max(...store.tables.revisions.filter((r:any)=>r.policy_id===id&&r.recorded_at.startsWith('2026-11-30')).map((r:any)=>r.version));
const round=(id:string)=>revision(id,roundVersion(id));
const previous=(id:string)=>revision(id,roundVersion(id)-1);
const scans=store.tables.scan_runs.filter((r:any)=>r.id.startsWith('r20261130')).map((r:any)=>JSON.parse(r.data));
const today='2026-11-30';

test('a Bundestag vote is not promulgation: the budget act stays pending until the Bundesrat and the gazette',()=>{
 for(const id of ['de-budget-accompanying-act-2027','de-electricity-tax-cut-2027','de-sugary-drinks-tax-2027','de-standard-rates-freeze-2028']){
  const p=round(id),old=previous(id);
  assert.equal(p.phase,'pending',id);assert.equal(p.effectiveDate,null,id);
  for(const e of old.events)assert.deepEqual(p.events.find(x=>x.id===e.id),e,id+' keeps history');
  assert(p.events.some(e=>e.kind==='adopted'&&e.date==='2026-11-27'),id+' records the Bundestag vote');
  assert.equal(p.nextDate,'2026-12-18',id);assert.equal(p.nextKind,'scheduled',id);
  assert(p.sources.some(s=>s.url==='https://dserver.bundestag.de/btd/21/094/2109408.pdf'),id+' cites the adopted committee text');
  assert.equal(lifecycle(p,today),'尚未通过');assert.equal(detailLabels(p).change,'拟议改变');
 }
});

test('the electricity tax cut is limited to 2027 and states the legal rate, not only the coalition plan',()=>{
 const p=round('de-electricity-tax-cut-2027');
 assert.match(p.after,/每兆瓦时1欧元/);assert.match(p.summary,/只适用于2027年/);
 assert.match(p.impact,/假设例子/);assert.doesNotMatch(p.title,/尚无草案/);
 assert(p.rules?.every(r=>p.sources.some(s=>s.id===r.sourceId)));
});

test('EU stages stay apart: an adopted act awaiting publication, an opinion and a first-reading vote',()=>{
 const pharma=round('eu-pharma-package-council-2026');
 assert.equal(pharma.phase,'adopted');assert.equal(pharma.effectiveDate,null,'not yet published, so no entry-into-force date');
 assert.equal(pharma.nextDate,null);assert.equal(lifecycle(pharma,today),'已通过 · 生效日未确认');
 const vat=round('eu-vat-anti-fraud-tools-2030');
 assert.equal(vat.phase,'pending','a Parliament opinion is not Council adoption');assert.match(vat.limits,/不一致/);
 const methane=round('eu-methane-regulation-importer-delay-proposal');
 assert.equal(methane.phase,'pending');assert.equal(methane.effectiveDate,null);
 assert(methane.politics?.votes?.some(v=>v.date==='2026-11-26'));
});

test('a promulgated state pay law gets its general commencement and the next pay step',()=>{
 const p=round('de-th-civil-servant-pay-2026-2028');
 assert.equal(p.phase,'adopted');assert.equal(p.effectiveDate,'2026-12-01');assert.equal(p.status,'phased');
 assert.equal(p.nextDate,'2027-03-01');assert.equal(p.nextKind,'implementation');
});

test('a ministry draft is not a cabinet bill',()=>{
 const p=round('de-real-estate-transfer-tax-share-deals-draft-2027');
 assert.equal(p.phase,'pending');assert.match(p.statusNote!,/尚不是政府草案/);
 assert(p.events.every(e=>e.kind==='proposal'||e.kind==='scheduled'));
 const bw=round('bw-corona-emergency-aid-compensation-applications-2026');
 assert.equal(bw.status,'application_announced');assert.equal(bw.nextKind,'deadline');assert.equal(bw.nextDate,'2027-06-01');
});

test('ongoing days and gazettes read only through a render are never complete',()=>{
 assert(scans.length>0);
 for(const s of scans){
  if(s.windowEnd>='2026-11-30')assert.notEqual(s.status,'complete',s.id);
  if(s.sourceUrl==='https://www.recht.bund.de/de/home/home_node.html')assert.notEqual(s.status,'complete',s.id);
  if(s.status==='complete')assert.equal(s.totalListed,s.recordIds.length+s.excluded.length,s.id);
 }
 const stamp=store.tables.settings.find((s:any)=>s.key==='lastReviewAt:DE').value;
 assert.match(stamp,/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);assert(stamp>='2026-11-30','the country stamp only moves forward');
});

test('this round adds the adopted act, Bundesrat documents and EP votes to their matters',()=>{
 const data=createStaticData(store);
 const topics=resolveTopicRegistry(JSON.parse(readFileSync('data/topics.json','utf8')),data);
 const ids=(id:string)=>topics.find(t=>t.id===id)!.recordIds;
 assert(ids('de-budget-accompanying-act-2027').includes('br-688-26'));
 assert(ids('de-budget-accompanying-act-2027').includes('bt-kw48-hbeglg-2027-adopted'));
 assert(ids('de-labour-law-package-2027').includes('br-707-26'));
 assert(ids('eu-methane-importer-delay-2026').includes('ep-20261126-methane-postponement'));
 assert(ids('de-federal-budget-2027').includes('br-687-26'));
 assert(!ids('de-federal-budget-2027').includes('br-688-26'),'the budget law and the accompanying act stay separate matters');
});
