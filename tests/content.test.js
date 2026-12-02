import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  projects,
  studies,
  essays,
  essayTags,
  competencies,
  findCompetency,
  findProject,
  findEssay,
} from '../src/lib/content.js';

const publicFile = (p) => new URL(`../public${p}`, import.meta.url);

test('slugs are unique', () => {
  for (const list of [projects, competencies]) {
    const slugs = list.map((x) => x.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  }
});

test('every reference inside the seven competencies resolves', () => {
  for (const c of competencies) {
    for (const s of c.sections) {
      for (const slug of s.projects || []) assert.ok(findProject(slug), `${c.slug}/${s.id}: project ${slug}`);
      for (const title of s.essays || []) assert.ok(findEssay(title), `${c.slug}/${s.id}: essay ${title}`);
      for (const m of s.media || []) {
        assert.ok(existsSync(publicFile(m.src)), `missing image ${m.src}`);
        if (m.link) assert.ok(existsSync(publicFile(m.link)), `missing file ${m.link}`);
      }
    }
  }
});

test('projects and studies point at real competencies and files', () => {
  for (const p of projects) {
    if (p.competency) assert.ok(findCompetency(p.competency), p.slug);
    assert.ok(p.points.length > 0 && p.summary, p.slug);
  }
  for (const s of studies) {
    assert.ok(findCompetency(s.competency), s.title);
    assert.ok(existsSync(publicFile(s.image)), s.image);
    if (s.link) assert.ok(existsSync(publicFile(s.link)), s.link);
  }
});

test('essays are dated, tagged and newest first', () => {
  for (const e of essays) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(essayTags.includes(e.tag), `${e.title}: ${e.tag}`);
  }
  const dates = essays.map((e) => e.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('every competency link on the lamp page has a detail page', () => {
  const lamp = readFileSync(new URL('../src/routes/PreEduCoreCompetition.svelte', import.meta.url), 'utf8');
  const linked = [...lamp.matchAll(/\/practice\/(\w+)/g)].map((m) => m[1]);
  assert.equal(new Set(linked).size, 7);
  for (const slug of linked) assert.ok(findCompetency(slug), slug);
});

test('old URLs still resolve', () => {
  assert.equal(findCompetency('professionalVitality').slug, 'educationalInfluence');
});

test('sitemap lists every page on the site domain', async () => {
  const { site } = await import('../src/lib/content.js');
  const xml = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const path of ['/', '/work', '/writing', '/about', '/contact', '/PreEduCoreCompetition']) {
    assert.ok(xml.includes(`<loc>${site.url}${path}</loc>`), path);
  }
  for (const c of competencies) assert.ok(xml.includes(`/practice/${c.slug}<`), c.slug);
});
