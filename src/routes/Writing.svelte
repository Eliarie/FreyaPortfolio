<script>
  import { essays, essayTags, writingStats, profile } from '../lib/content.js';
  import EssayList from '../lib/components/EssayList.svelte';
  import FollowCard from '../lib/components/FollowCard.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  let active = '全部';
  const tags = [
    { name: '全部', count: essays.length },
    ...essayTags.map((t) => ({ name: t, count: essays.filter((e) => e.tag === t).length })),
  ].filter((t) => t.count > 0);

  $: shown = active === '全部' ? essays : essays.filter((e) => e.tag === active);
  const { highlight } = writingStats;
</script>

<svelte:head>
  <title>文章 · 傅她</title>
  <meta name="description" content="一线幼儿教师写给同行的文章：带班现场、动作与游戏、AI 与老师、读研究。" />
</svelte:head>

<section class="wrap head">
  <div>
    <h1>文章</h1>
    <p class="lead">
      写给有一个工作问题、想一起讨论的幼师。每篇都从班里的一件事开始，分清研究说的、我推断的和还没验证的。
    </p>
    <p class="where">
      发在公众号“{profile.channels[0].value}”、知乎和小红书“{profile.channels[1].value}”，按标题就能搜到。
    </p>
  </div>
  <figure class="highlight">
    <p class="big"><span>{highlight.likes}</span><small>个赞</small></p>
    <figcaption>
      《{highlight.title}》在{highlight.platform}收到的赞，是目前读者最多的一篇（{writingStats.asOf}）。
    </figcaption>
  </figure>
</section>

<section class="wrap list" aria-label="文章列表">
  <div class="filters" role="group" aria-label="按主题筛选">
    {#each tags as t}
      <button type="button" class:on={active === t.name} aria-pressed={active === t.name} on:click={() => (active = t.name)}>
        {t.name}<span>{t.count}</span>
      </button>
    {/each}
  </div>
  <EssayList items={shown} showTag={active === '全部'} />
  <div class="follow-wrap"><FollowCard /></div>
</section>

<section class="band sage" aria-labelledby="pillars-title">
  <div class="wrap">
    <h2 id="pillars-title">我主要写三件事</h2>
    <div class="pillars">
      {#each writingStats.pillars as p, i}
        <div class={['orange', 'white', 'violet'][i]} style={`--r:${[-1.5, 1, -1][i]}deg`}>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<SiteFooter />

<style>
  .head {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 32px 64px;
    align-items: center;
    padding-block: clamp(40px, 6vw, 88px) clamp(28px, 4vw, 48px);
  }
  .head .lead {
    margin-top: 18px;
  }
  .where {
    margin-top: 12px;
    font-size: 15px;
    color: var(--muted);
  }
  .highlight {
    margin: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 20px;
    align-items: center;
  }
  .big {
    width: clamp(150px, 14vw, 190px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--accent);
    display: grid;
    place-items: center;
    align-content: center;
    transform: rotate(-8deg);
    box-shadow: var(--paper-shadow);
  }
  .big span {
    font: 400 clamp(52px, 5vw, 68px) / 1 var(--display);
  }
  .big small {
    font-size: 14px;
    font-weight: 600;
  }
  figcaption {
    color: var(--muted);
    font-size: 15px;
  }
  .list {
    padding-bottom: clamp(56px, 7vw, 96px);
  }
  .follow-wrap {
    margin-top: 48px;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
  }
  .filters button {
    min-height: 40px;
    padding: 0 16px;
    border: 0;
    border-radius: 999px;
    background: var(--grey-paper);
    cursor: pointer;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background 0.2s, transform 0.2s;
  }
  .filters button span {
    font-size: 13px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .filters button:hover {
    transform: translateY(-2px);
  }
  .filters button.on {
    background: var(--ink);
    color: #fff;
    font-weight: 600;
  }
  .filters button.on span {
    color: var(--sun);
  }
  .pillars {
    margin-top: 36px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
  .pillars div {
    --c: #fff;
    --t: var(--ink);
    background: var(--c);
    color: var(--t);
    border-radius: 16px;
    padding: 22px 22px 26px;
    transform: rotate(var(--r));
    box-shadow: var(--paper-shadow);
  }
  .pillars .orange { --c: var(--accent); }
  .pillars .violet { --c: var(--violet); --t: #fff; }
  .pillars h3 {
    font-size: 26px;
  }
  .pillars p {
    margin-top: 12px;
    opacity: 0.9;
  }
  @media (max-width: 760px) {
    .head,
    .pillars {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
