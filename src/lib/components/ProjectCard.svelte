<script>
  import { Link } from 'svelte-routing';
  import { findCompetency } from '../content.js';

  /** @type {import('../content.js').projects[number]} */
  export let project;
  export let compact = false;
  export let row = false;

  $: comp = project.competency ? findCompetency(project.competency) : null;
</script>

<article class="project" class:compact class:row id={row ? project.slug : undefined}>
  <div class="head">
    <div class="top">
      <span class="status" class:live={project.live}>{project.status}</span>
      <span class="year">{project.year}</span>
    </div>
    <h3>{project.name}</h3>
    <p class="cn">{project.cn}</p>
    {#if row && project.role}<p class="role">{project.role}</p>{/if}
  </div>
  <div class="main">
  <p class="summary">{project.summary}</p>
  {#if !compact}
    <ul class="points">
      {#each project.points as point}
        <li>{point}</li>
      {/each}
    </ul>
    <ul class="chips" aria-label="技术与方法">
      {#each project.stack as s}<li>{s}</li>{/each}
    </ul>
  {/if}
  <div class="actions">
    {#if project.link}
      <a class="arrow-link" href={project.link.href} target="_blank" rel="noopener">{project.link.label}</a>
    {/if}
    {#if compact}
      <Link to={`/work#${project.slug}`} class="arrow-link">项目详情</Link>
    {:else if comp}
      <Link to={`/practice/${comp.slug}`} class="quiet">对应能力：{comp.name}</Link>
    {/if}
  </div>
  </div>
</article>

<style>
  .project {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 18px;
    border-top: 2px solid var(--ink);
    scroll-margin-top: 90px;
  }
  .head,
  .main {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .main {
    flex: 1;
  }
  .row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
    gap: 14px clamp(24px, 5vw, 72px);
    padding-block: 26px 34px;
    border-top-width: 1px;
  }
  .row h3 {
    font-size: clamp(26px, 2.8vw, 34px);
  }
  .row .summary {
    font-size: 17px;
  }
  .role {
    font-size: 14px;
    color: var(--muted);
  }
  @media (max-width: 760px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .top {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  .year {
    font-size: 13px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  h3 {
    font-size: clamp(22px, 2.2vw, 28px);
    margin-top: 6px;
  }
  .cn {
    color: var(--accent-ink);
    font-weight: 600;
    font-size: 15px;
  }
  .summary {
    color: var(--ink);
  }
  .compact .summary {
    color: var(--muted);
    font-size: 15px;
  }
  .points {
    margin: 4px 0 6px;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 8px;
  }
  .points li {
    position: relative;
    padding-left: 18px;
    font-size: 15px;
    color: #3b4043;
  }
  .points li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.75em;
    width: 8px;
    height: 1px;
    background: var(--accent);
  }
  .actions {
    margin-top: auto;
    padding-top: 10px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 22px;
    align-items: center;
  }
  .actions :global(.quiet) {
    font-size: 14px;
    color: var(--muted);
    text-decoration: none;
  }
  .actions :global(.quiet:hover) {
    color: var(--accent-ink);
  }
</style>
