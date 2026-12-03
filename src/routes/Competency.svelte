<script>
  import { Link } from 'svelte-routing';
  import { competencies, findCompetency, findProject, findEssay } from '../lib/content.js';
  import ProjectCard from '../lib/components/ProjectCard.svelte';
  import EssayList from '../lib/components/EssayList.svelte';
  import Loop from '../lib/components/Loop.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  export let slug = '';

  $: comp = findCompetency(slug);
  $: index = comp ? competencies.indexOf(comp) : -1;
  $: prev = index > 0 ? competencies[index - 1] : null;
  $: next = index >= 0 && index < competencies.length - 1 ? competencies[index + 1] : null;
  $: tone = comp ? { 内在驱动: 'root', 多元专业实践: 'practice', 外在扩散: 'reach' }[comp.layer] : 'practice';
  $: if (comp && typeof window !== 'undefined' && !window.location.hash) window.scrollTo(0, 0);

  const projectsOf = (s) => (s.projects || []).map(findProject).filter(Boolean);
  const essaysOf = (s) => (s.essays || []).map(findEssay).filter(Boolean);
</script>

<svelte:head>
  <title>{comp ? `${comp.name} · 七种力 · 傅她` : '七种力 · 傅她'}</title>
  {#if comp}<meta name="description" content={comp.definition} />{:else}<meta name="robots" content="noindex" />{/if}
</svelte:head>

{#if comp}
  <section class="hero {tone}">
    <div class="wrap hero-grid">
      <div>
        <a class="back" href="/PreEduCoreCompetition?open=1">← 回到灯泡</a>
        <p class="layer">{comp.layer} · 第 {index + 1} 种力</p>
        <h1>{comp.name}</h1>
        <p class="definition">{comp.definition}</p>
      </div>
      <blockquote>{comp.quote}</blockquote>
    </div>
    <nav class="wrap forces" aria-label="七种力">
      {#each competencies as c}
        <Link to={`/practice/${c.slug}`} class={c.slug === comp.slug ? 'on' : ''}>{c.name}</Link>
      {/each}
    </nav>
  </section>

  <div class="wrap body">
    <aside class="toc" aria-label="本页目录">
      <p class="label">本页</p>
      <ol>
        {#each comp.sections as s}<li><a href={`#${s.id}`}>{s.title}</a></li>{/each}
      </ol>
    </aside>

    <div class="sections">
      {#each comp.sections as s (s.id)}
        <section id={s.id} class="section">
          <h2>{s.title}</h2>
          {#if s.meta}
            <dl class="meta">
              {#each s.meta as [k, v]}<div><dt>{k}</dt><dd>{v}</dd></div>{/each}
            </dl>
          {/if}
          <div class="prose">
            {#each s.body as p}<p>{p}</p>{/each}
          </div>

          {#if s.steps}
            <ol class="steps">
              {#each s.steps as step, i}<li><span>{i + 1}</span>{step}</li>{/each}
            </ol>
          {/if}

          {#if s.loop}<div class="loop-wrap"><Loop /></div>{/if}

          {#if s.media}
            <div class="media">
              {#each s.media as m}
                <figure class:wide={m.wide} class:contain={m.contain}>
                  <a href={m.link || m.src} target="_blank" rel="noopener">
                    <img src={m.src} alt={m.caption} loading="lazy" />
                  </a>
                  <figcaption>
                    {m.caption}
                    {#if m.link}<a href={m.link} target="_blank" rel="noopener">{m.linkLabel}</a>{/if}
                  </figcaption>
                </figure>
              {/each}
            </div>
          {/if}

          {#if projectsOf(s).length}
            <div class="related">
              <p class="label">相关项目</p>
              <div class="project-grid" class:single={projectsOf(s).length === 1}>
                {#each projectsOf(s) as project, i}<ProjectCard {project} tone={['orange', 'sky', 'sun', 'violet'][i % 4]} compact />{/each}
              </div>
            </div>
          {/if}

          {#if essaysOf(s).length}
            <div class="related">
              <p class="label">相关文章</p>
              <EssayList items={essaysOf(s)} showDigest={false} />
            </div>
          {/if}
        </section>
      {/each}
    </div>
  </div>

  <nav class="wrap pager" aria-label="上一种力和下一种力">
    {#if prev}
      <Link to={`/practice/${prev.slug}`} class="prev"><span>上一种</span>{prev.name}</Link>
    {:else}<span></span>{/if}
    {#if next}
      <Link to={`/practice/${next.slug}`} class="next"><span>下一种</span>{next.name}</Link>
    {:else}
      <a class="next" href="/PreEduCoreCompetition?open=1"><span>看完了</span>回到灯泡</a>
    {/if}
  </nav>
{:else}
  <section class="wrap band missing">
    <h1>没有找到这种力。</h1>
    <a class="arrow-link" href="/PreEduCoreCompetition?open=1">回到七种力</a>
  </section>
{/if}

<SiteFooter />

<style>
  .hero {
    --tone: var(--ink);
    background: var(--sky);
    padding-top: clamp(36px, 5vw, 72px);
  }
  .hero.root {
    background: var(--accent);
  }
  .hero.reach {
    --tone: var(--violet);
    background: var(--violet-soft);
  }
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 32px clamp(32px, 6vw, 96px);
    align-items: end;
  }
  .back {
    display: inline-block;
    font-size: 14px;
    text-decoration: none;
    color: var(--ink);
    margin-bottom: 28px;
  }
  .back:hover {
    color: var(--accent-ink);
  }
  .layer {
    color: var(--tone);
    font-weight: 600;
    font-size: 15px;
  }
  h1 {
    margin-top: 6px;
    font-size: clamp(44px, 6vw, 76px);
  }
  .definition {
    margin-top: 16px;
    max-width: 30em;
    font-size: 17px;
  }
  blockquote {
    margin: 0;
    padding-left: 22px;
    border-left: 3px solid var(--tone);
    font: 400 clamp(21px, 2.2vw, 28px) / 1.55 var(--display);
  }
  .forces {
    display: flex;
    gap: 6px 4px;
    flex-wrap: wrap;
    margin-top: clamp(36px, 5vw, 64px);
    padding-block: 14px;
    border-top: 1px solid rgba(23, 22, 28, 0.2);
  }
  .forces :global(a) {
    text-decoration: none;
    color: var(--ink);
    font-size: 15px;
    white-space: nowrap;
    padding: 4px 14px;
    border-radius: 999px;
  }
  .forces :global(a.on) {
    background: #fff;
    font-weight: 700;
    box-shadow: var(--paper-shadow);
  }
  .forces :global(a:hover) {
    background: rgba(255, 255, 255, 0.55);
  }
  .body {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 48px clamp(32px, 5vw, 80px);
    padding-block: clamp(40px, 6vw, 80px);
  }
  .toc {
    position: sticky;
    top: 88px;
    align-self: start;
  }
  .toc ol {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
    border-left: 1px solid var(--line-strong);
  }
  .toc a {
    display: block;
    padding: 7px 0 7px 14px;
    font-size: 14px;
    line-height: 1.45;
    text-decoration: none;
    color: var(--ink);
  }
  .toc a:hover {
    color: var(--accent-ink);
  }
  .sections {
    display: grid;
    gap: clamp(48px, 6vw, 80px);
  }
  .section {
    scroll-margin-top: 90px;
    display: grid;
    gap: 22px;
  }
  .meta {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(13em, 1fr));
    border-top: 1px solid var(--line);
  }
  .meta div {
    padding: 12px 16px 12px 0;
    border-bottom: 1px solid var(--line);
  }
  .meta dt {
    font-size: 13px;
    color: var(--muted);
  }
  .meta dd {
    margin: 2px 0 0;
    font-size: 15px;
  }
  .prose {
    display: grid;
    gap: 14px;
    max-width: 42em;
    font-size: 17px;
    line-height: 1.85;
  }
  .steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 0;
  }
  .steps li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--display);
    font-size: 20px;
  }
  .steps li:not(:last-child)::after {
    content: '→';
    color: var(--accent);
    margin: 0 14px 0 6px;
    font-family: var(--sans);
  }
  .steps span {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--sun);
    display: inline-grid;
    place-items: center;
    font: 700 13px/1 var(--sans);
  }
  .loop-wrap {
    padding: 8px 0 18px;
  }
  .media {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  figure {
    margin: 0;
  }
  figure.wide {
    grid-column: 1 / -1;
  }
  figure > a {
    display: block;
    aspect-ratio: 4 / 3;
    background: var(--paper);
    border-radius: 12px;
    overflow: hidden;
  }
  figure.wide > a {
    aspect-ratio: 2 / 1;
  }
  figure img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s;
  }
  figure.contain img {
    object-fit: contain;
    padding: 12px;
  }
  figure > a:hover img {
    transform: scale(1.02);
  }
  figcaption {
    margin-top: 8px;
    font-size: 14px;
    color: var(--muted);
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
  }
  figcaption a {
    color: var(--ink);
    font-weight: 600;
    text-decoration: none;
    background: linear-gradient(var(--accent), var(--accent)) left bottom / 100% 2px no-repeat;
  }
  .related {
    display: grid;
    gap: 12px;
  }
  .project-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }
  .project-grid.single {
    grid-template-columns: minmax(0, 1fr);
    max-width: 34em;
  }
  .pager {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: clamp(48px, 6vw, 80px);
  }
  .pager :global(a) {
    display: grid;
    gap: 2px;
    text-decoration: none;
    font: 400 clamp(24px, 2.8vw, 34px) / 1.2 var(--display);
    color: var(--ink);
  }
  .pager :global(a span) {
    font: 400 14px/1.4 var(--sans);
    color: var(--muted);
  }
  .pager :global(.next) {
    text-align: right;
  }
  .pager :global(a:hover) {
    color: var(--accent-ink);
  }
  .missing {
    display: grid;
    gap: 20px;
    min-height: 50vh;
    align-content: center;
  }
  @media (max-width: 900px) {
    .body {
      grid-template-columns: minmax(0, 1fr);
    }
    .toc {
      display: none;
    }
  }
  @media (max-width: 680px) {
    .hero-grid,
    .media,
    .project-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    figure.wide > a {
      aspect-ratio: 4 / 3;
    }
  }
</style>
