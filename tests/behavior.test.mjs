import test from 'node:test';import assert from 'node:assert/strict';
import {getPage,pages,transitionBooking} from '../data.mjs';
test('each page and its rules remain bound to the selected version',()=>{for(const v of ['1.0','1.1'])for(const p of pages){const d=getPage(v,p.id);assert.equal(d.version,v);assert.equal(d.waitlist,v==='1.1');assert.ok(d.acceptance.some(x=>x.includes(v==='1.1'?'候补':'禁用')));}});
test('full spaces are blocked in v1.0 and waitlisted in v1.1; duplicate writes do not duplicate',()=>{assert.deepEqual(transitionBooking({},'studio','1.0'),{});const s=transitionBooking({},'studio','1.1');assert.equal(s.studio,'候补中');assert.equal(transitionBooking(s,'studio','1.1'),s);});
