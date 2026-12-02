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
    <p class="big">{highlight.likes.toLocaleString('zh-CN')}</p>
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
      {#each writingStats.pillars as p}
        <div>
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
    align-items: end;
    padding-block: clamp(48px, 7vw, 96px) clamp(28px, 4vw, 48px);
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
    border-top: 2px solid var(--ink);
    padding-top: 14px;
  }
  .big {
    font: 700 clamp(64px, 8vw, 104px) / 1 var(--serif);
    color: var(--accent);
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }
  figcaption {
    margin-top: 10px;
    color: var(--muted);
    font-size: 15px;
  }
  .list {
    padding-bottom: clamp(56px, 7vw, 96px);
  }
  .follow-wrap {
    margin-top: 36px;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
  }
  .filters button {
    min-height: 40px;
    padding: 0 14px;
    border: 1px solid var(--line-strong);
    background: transparent;
    cursor: pointer;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background 0.2s, color 0.2s;
  }
  .filters button span {
    font-size: 13px;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .filters button:hover {
    border-color: var(--ink);
  }
  .filters button.on {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--bg);
  }
  .filters button.on span {
    color: var(--sage);
  }
  .pillars {
    margin-top: 32px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px 40px;
  }
  .pillars div {
    border-top: 1px solid rgba(32, 35, 38, 0.3);
    padding-top: 16px;
  }
  .pillars h3 {
    font-size: 20px;
  }
  .pillars p {
    margin-top: 10px;
    color: #3d4246;
  }
  @media (max-width: 760px) {
    .head,
    .pillars {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
