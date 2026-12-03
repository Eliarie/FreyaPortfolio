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
    { n: projects.length, label: '个工具与项目', tone: 'orange', r: -4 },
    { n: liveCount, label: '个已经上线', tone: 'sky', r: 3 },
    { n: studies.length, label: '项研究与课程实践', tone: 'sun', r: -2 },
  ];
  const tones = ['orange', 'sky', 'sun', 'violet'];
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
      <div class={`sticker ${f.tone}`} style={`--r:${f.r}deg`}><dt>{f.label}</dt><dd>{f.n}</dd></div>
    {/each}
  </dl>
</section>

<section class="wrap tools" aria-labelledby="tools-title">
  <h2 id="tools-title" class="section-title">做给老师用的工具</h2>
  {#each projects as project, i (project.slug)}
    <ProjectCard {project} tone={tones[i % tones.length]} row />
  {/each}
</section>

<section class="band sage" aria-labelledby="studies-title">
  <div class="wrap">
    <div class="studies-head">
      <h2 id="studies-title">研究与课程实践</h2>
      <p>读书和实习期间的研究论文、课程和支教项目。点开能看到原始的教案、论文和演示。</p>
    </div>
    <div class="studies">
      {#each studies as s, i}
        {@const comp = findCompetency(s.competency)}
        <article class="study" style={`--r:${[-2, 1.5, -1, 2, -1.5][i % 5]}deg`}>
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
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: 32px 64px;
    align-items: center;
    padding-block: clamp(40px, 6vw, 88px) clamp(32px, 4vw, 56px);
  }
  .head .lead {
    margin-top: 18px;
  }
  .figures {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: flex-end;
  }
  .sticker {
    --c: var(--accent);
    width: clamp(120px, 11vw, 150px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--c);
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 12px;
    transform: rotate(var(--r));
    box-shadow: var(--paper-shadow);
  }
  .sticker.sky { --c: var(--sky); }
  .sticker.sun { --c: var(--sun); }
  dd {
    margin: 0;
    font: 400 clamp(48px, 5vw, 64px) / 1 var(--display);
  }
  dt {
    font-size: 13px;
    line-height: 1.4;
    font-weight: 600;
  }
  .tools {
    padding-bottom: clamp(56px, 7vw, 96px);
  }
  .section-title {
    margin: 16px 0 12px;
  }
  .studies-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px 64px;
    align-items: end;
    margin-bottom: 44px;
  }
  .studies-head p {
    color: #2b3a46;
    max-width: 32em;
  }
  .studies {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 40px 28px;
  }
  .study {
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: #fff;
    padding: 10px 10px 18px;
    box-shadow: var(--paper-shadow);
    transform: rotate(var(--r));
    transition: transform 0.25s;
    position: relative;
  }
  .study::before {
    content: '';
    position: absolute;
    top: -12px;
    left: 50%;
    width: 72px;
    height: 24px;
    background: rgba(255, 226, 122, 0.85);
    transform: translateX(-50%) rotate(-3deg);
  }
  .study:hover {
    transform: rotate(0deg) translateY(-4px);
  }
  .thumb {
    aspect-ratio: 4 / 3;
    background: var(--paper);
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
  .time,
  .study h3,
  .study-links {
    padding-inline: 4px;
  }
  .kind,
  .time {
    font-size: 13px;
    color: var(--muted);
  }
  .study h3 {
    font-size: 20px;
  }
  .study-links {
    margin-top: auto;
    padding-top: 8px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    font-size: 14px;
  }
  .study-links :global(a) {
    color: var(--ink);
    font-weight: 600;
    text-decoration: none;
    background: linear-gradient(var(--accent), var(--accent)) left bottom / 100% 2px no-repeat;
  }
  @media (max-width: 760px) {
    .head,
    .studies-head {
      grid-template-columns: minmax(0, 1fr);
    }
    .figures {
      justify-content: flex-start;
    }
  }
</style>
