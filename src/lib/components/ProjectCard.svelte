<script>
  import { Link } from 'svelte-routing';
  import { findCompetency } from '../content.js';

  /** @type {import('../content.js').projects[number]} */
  export let project;
  export let compact = false;
  export let row = false;
  /** 卡纸颜色：orange | sky | sun | violet */
  export let tone = 'orange';

  $: comp = project.competency ? findCompetency(project.competency) : null;
</script>

<article class={`project ${tone}`} class:compact class:row id={row ? project.slug : undefined}>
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
    --c: var(--accent);
    --t: var(--ink);
    display: flex;
    flex-direction: column;
    scroll-margin-top: 90px;
  }
  .sky { --c: var(--sky); }
  .sun { --c: var(--sun); }
  .violet { --c: var(--violet); --t: #fff; }

  /* 首页、关于页：一张卡，上半截是彩色卡纸 */
  .compact {
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 0 0 1px var(--line), var(--paper-shadow);
    overflow: hidden;
    transition: transform 0.25s;
  }
  .compact:hover {
    transform: translateY(-4px) rotate(-0.6deg);
  }
  .compact .head {
    background: var(--c);
    color: var(--t);
    padding: 18px 22px 22px;
    min-height: 170px;
    display: flex;
    flex-direction: column;
  }
  .compact h3 {
    margin-top: auto;
    font-size: clamp(28px, 2.6vw, 36px);
  }
  .compact .cn {
    margin-top: 6px;
    font-size: 15px;
    font-weight: 600;
  }
  .compact .status,
  .compact .year {
    color: var(--t);
  }
  .compact .status::before {
    border-color: currentColor;
  }
  .compact .main {
    padding: 18px 22px 22px;
  }
  .compact .summary {
    color: var(--muted);
    font-size: 15px;
  }

  /* 作品页：一行一个项目，左边是彩色索引卡 */
  .row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
    gap: 18px clamp(24px, 5vw, 72px);
    padding-block: 32px 40px;
    border-top: 1px solid var(--line);
  }
  .row .head {
    align-self: start;
    padding: 18px 20px 22px;
    border-radius: 16px;
    background: var(--c);
    color: var(--t);
    box-shadow: var(--paper-shadow);
  }
  .row:nth-of-type(odd) .head {
    transform: rotate(-1deg);
  }
  .row:nth-of-type(even) .head {
    transform: rotate(1deg);
  }
  .row h3 {
    font-size: clamp(30px, 3vw, 40px);
    margin-top: 18px;
  }
  .row .cn {
    margin-top: 6px;
    font-weight: 600;
  }
  .row .status,
  .row .year,
  .row .role {
    color: var(--t);
  }
  .row .status::before {
    border-color: currentColor;
  }
  .row .role {
    margin-top: 10px;
    font-size: 14px;
    opacity: 0.85;
  }
  .row .summary {
    font-size: 18px;
    line-height: 1.75;
  }

  .main {
    display: flex;
    flex-direction: column;
    gap: 14px;
    flex: 1;
  }
  .top {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  .year {
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .points {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 8px;
  }
  .points li {
    position: relative;
    padding-left: 20px;
    font-size: 15px;
    color: #3a3946;
  }
  .points li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 0.7em;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--c);
    box-shadow: inset 0 0 0 1px rgba(23, 22, 28, 0.15);
  }
  .actions {
    margin-top: auto;
    padding-top: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 24px;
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
  @media (max-width: 760px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
