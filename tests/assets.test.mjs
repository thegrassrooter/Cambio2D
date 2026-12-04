import test from 'node:test';
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {DECK,BACK} from '../src/game/cards.ts';
test('every standard-deck mapping and the back resolve to provided assets',async()=>{for(const url of [...DECK.map(c=>c.image),BACK]){const path=url.replace(/^\//,'');await access(new URL(`../public/${path}`,import.meta.url));}assert.equal(DECK.some(c=>c.rank==='J'&&c.id.includes('joker')),false)});
