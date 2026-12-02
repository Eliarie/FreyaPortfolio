<script>
  import { onMount, tick } from 'svelte';
  import { Link } from 'svelte-routing';
  import { projects, studies, findCompetency } from '../lib/content.js';
  import ProjectCard from '../lib/components/ProjectCard.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  // 从其他页面点“项目详情”进来时，滚到对应项目
  onMount(async () => {
    await tick();
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  });

  const liveCount = projects.filter((p) => p.live).length;
  const figures = [
    { n: projects.length, label: '个工具与项目' },
    { n: liveCount, label: '个已经上线' },
    { n: studies.length, label: '项研究与课程实践' },
  ];
</script>

<svelte:head>
  <title>作品 · 傅她</title>
  <meta name="description" content="傅她做给幼儿园老师用的工具，以及做过的研究与课程实践。" />
</svelte:head>

<section class="wrap head">
  <div>
    <h1>作品</h1>
    <p class="lead">
      两类东西：做给老师用的工具，和在幼儿园、课堂里做过的研究与课程。工具都从一个具体的带班问题开始，先在自己班上用。
    </p>
  </div>
  <dl class="figures">
    {#each figures as f}
      <div><dt>{f.label}</dt><dd>{f.n}</dd></div>
    {/each}
  </dl>
</section>

<section class="wrap tools" aria-labelledby="tools-title">
  <h2 id="tools-title" class="section-title">做给老师用的工具</h2>
  {#each projects as project (project.slug)}
    <ProjectCard {project} row />
  {/each}
</section>

<section class="band sage" aria-labelledby="studies-title">
  <div class="wrap">
    <div class="studies-head">
      <h2 id="studies-title">研究与课程实践</h2>
      <p>读书和实习期间的研究论文、课程和支教项目。点开能看到原始的教案、论文和演示。</p>
    </div>
    <div class="studies">
      {#each studies as s}
        {@const comp = findCompetency(s.competency)}
        <article class="study">
          <div class="thumb"><img src={s.image} alt="" loading="lazy" /></div>
          <p class="kind">{s.kind}</p>
          <h3>{s.title}</h3>
          <p class="time">{s.time}</p>
          <div class="study-links">
            {#if s.link}<a href={s.link} target="_blank" rel="noopener">{s.linkLabel}</a>{/if}
            {#if comp}<Link to={`/practice/${comp.slug}`}>{comp.name}</Link>{/if}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<SiteFooter />

<style>
  .head {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 32px 64px;
    align-items: end;
    padding-block: clamp(48px, 7vw, 96px) clamp(32px, 4vw, 56px);
  }
  .head .lead {
    margin-top: 18px;
  }
  .figures {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 2px solid var(--ink);
  }
  .figures div {
    display: flex;
    flex-direction: column-reverse;
    gap: 4px;
    padding: 14px 12px 0 0;
  }
  dd {
    margin: 0;
    font: 700 clamp(44px, 5vw, 64px) / 1 var(--serif);
    color: var(--accent);
    font-variant-numeric: tabular-nums;
  }
  dt {
    font-size: 14px;
    color: var(--muted);
  }
  .tools {
    padding-bottom: clamp(56px, 7vw, 96px);
  }
  .section-title {
    margin: 24px 0 8px;
  }
  .studies-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px 64px;
    align-items: end;
    margin-bottom: 36px;
  }
  .studies-head p {
    color: #3d4246;
    max-width: 32em;
  }
  .studies {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 32px 24px;
  }
  .study {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .thumb {
    aspect-ratio: 4 / 3;
    background: var(--paper);
    border: 1px solid rgba(32, 35, 38, 0.18);
    overflow: hidden;
    margin-bottom: 8px;
  }
  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
  .kind,
  .time {
    font-size: 13px;
    color: #3d4246;
  }
  .study h3 {
    font-size: 18px;
  }
  .study-links {
    margin-top: auto;
    padding-top: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    font-size: 14px;
  }
  .study-links :global(a) {
    color: var(--ink);
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid var(--accent);
  }
  @media (max-width: 760px) {
    .head,
    .studies-head {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
