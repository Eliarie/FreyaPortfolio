<script>
  import { Link } from 'svelte-routing';
  import { profile, essays, competencies, findProject } from '../lib/content.js';
  import Loop from '../lib/components/Loop.svelte';
  import ProjectCard from '../lib/components/ProjectCard.svelte';
  import EssayList from '../lib/components/EssayList.svelte';
  import FollowCard from '../lib/components/FollowCard.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  const featured = ['kinderatlas', 'curriculum', 'classbox'].map(findProject);
  const featuredTones = ['orange', 'sky', 'violet'];
  const latest = essays.slice(0, 4);
  const layers = ['内在驱动', '多元专业实践', '外在扩散'].map((name) => ({
    name,
    items: competencies.filter((c) => c.layer === name),
  }));
  const forceTilt = [-3, 2, -1.5, 3, -2, 1];

  // 作品墙：位置是相对墙面的百分比，可以拖动
  let pieces = [
    { id: 'photo', x: 33, y: 5, r: -5 },
    { id: 't1', text: '立足真实场域', tone: '', x: 1, y: 10, r: -6 },
    { id: 't2', text: '教育本源为根基', tone: 'white', x: 62, y: 4, r: 5 },
    { id: 't3', text: '创新驱动', tone: 'sky', x: 72, y: 34, r: -4 },
    { id: 't4', text: '探索多元形态', tone: '', x: 3, y: 52, r: 4 },
    { id: 'note', x: 66, y: 60, r: 4 },
    { id: 't5', text: '幼儿教育实践者', tone: 'orange', x: 20, y: 72, r: -3 },
  ];
  let order = pieces.map((p) => p.id);
  let wall;
  let drag = null;
  let moved = false;

  function down(event, piece) {
    if (event.button !== 0) return;
    const rect = wall.getBoundingClientRect();
    drag = { id: piece.id, sx: event.clientX, sy: event.clientY, px: piece.x, py: piece.y, w: rect.width, h: rect.height };
    moved = false;
    order = [...order.filter((id) => id !== piece.id), piece.id];
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event) {
    if (!drag) return;
    const dx = event.clientX - drag.sx;
    const dy = event.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    pieces = pieces.map((p) =>
      p.id === drag.id
        ? { ...p, x: Math.max(-8, Math.min(92, drag.px + (dx / drag.w) * 100)), y: Math.max(-6, Math.min(94, drag.py + (dy / drag.h) * 100)) }
        : p,
    );
  }

  function up() {
    drag = null;
  }

  const z = (id, o) => o.indexOf(id) + 1;
  const pos = (p, o, i) => `left:${p.x}%;top:${p.y}%;--r:${p.r}deg;--d:${i * 90}ms;z-index:${z(p.id, o)}`;
</script>

<svelte:head>
  <title>傅她 · 一线幼儿教师的作品集</title>
  <meta name="description" content="傅她，一线幼儿教师。在班里看孩子，读研究、写文章，也把反复遇到的问题做成老师用得上的小工具。" />
</svelte:head>

<section class="wrap hero">
  <div class="intro">
    <span class="tag sun kicker" style="--r:-3deg">{profile.role}</span>
    <h1>{profile.name}</h1>
    <p class="lead">{profile.intro}</p>
    <div class="cta">
      <Link to="/work" class="btn orange">看看我做的工具</Link>
      <Link to="/contact" class="btn ghost">写信给我</Link>
    </div>
  </div>

  <div class="wall" bind:this={wall} aria-label="作品墙：可以拖动上面的卡片">
    <span class="blob" aria-hidden="true"></span>
    {#each pieces as p, i (p.id)}
      <div
        class="piece"
        class:dragging={drag?.id === p.id}
        style={pos(p, order, i)}
        on:pointerdown={(e) => down(e, p)}
        on:pointermove={move}
        on:pointerup={up}
        on:pointercancel={up}
      >
        {#if p.id === 'photo'}
          <figure class="polaroid">
            <img src="/assets/portrait.jpg" alt={`${profile.name}的照片`} width="720" height="1080" draggable="false" />
            <figcaption>{profile.name} · {profile.enName}</figcaption>
          </figure>
        {:else if p.id === 'note'}
          <div class="note">
            <b>这周在想</b>
            放学前那几分钟，孩子静不下来。先动再静，用活动代替喊？
          </div>
        {:else}
          <span class={`tag ${p.tone} wall-tag`}>{p.text}</span>
        {/if}
      </div>
    {/each}
    <span class="hint" aria-hidden="true">这面墙上的卡片可以拖动</span>
  </div>
</section>

<section class="wrap block" aria-labelledby="how-title">
  <div class="block-head">
    <h2 id="how-title">看孩子，查研究，做工具，<br />再回到班里</h2>
    <p class="motto">{profile.motto}</p>
  </div>
  <Loop />
</section>

<section class="wrap block" aria-labelledby="now-title">
  <div class="block-head row">
    <h2 id="now-title">正在做</h2>
    <Link to="/work" class="arrow-link">全部作品</Link>
  </div>
  <div class="featured">
    {#each featured as project, i}<ProjectCard {project} tone={featuredTones[i]} compact />{/each}
  </div>
</section>

<section class="band orange" aria-labelledby="forces-title">
  <div class="wrap forces">
    <div>
      <h2 id="forces-title">七种力，一盏灯</h2>
      <p>
        我把一名幼儿教师需要积攒的能量画成一盏灯：从内在驱动出发，经过多元的专业实践，再向外扩散。每一种力下面，都是我真实做过的事。
      </p>
      <Link to="/PreEduCoreCompetition" class="btn">打开那盏灯</Link>
    </div>
    <ol class="layers">
      {#each layers as layer, li}
        <li>
          <span class="layer-name">{layer.name}</span>
          <div class="layer-items">
            {#each layer.items as c, ci}
              <Link to={`/practice/${c.slug}`} class={`tag force ${li === 0 ? 'sun' : li === 2 ? 'violet' : 'white'}`} style={`--r:${forceTilt[(li * 3 + ci) % forceTilt.length]}deg`}>{c.name}</Link>
            {/each}
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section class="wrap block" aria-labelledby="latest-title">
  <div class="block-head row">
    <h2 id="latest-title">最近写的</h2>
    <Link to="/writing" class="arrow-link">全部文章</Link>
  </div>
  <EssayList items={latest} />
  <div class="home-follow"><FollowCard /></div>
</section>

<SiteFooter />

<style>
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 32px clamp(24px, 4vw, 64px);
    align-items: center;
    min-height: min(calc(100svh - 68px), 820px);
    padding-block: clamp(32px, 5vw, 72px);
  }
  .kicker {
    font-size: 16px;
    font-weight: 600;
  }
  h1 {
    margin-top: 18px;
    font-size: clamp(96px, 13vw, 184px);
    line-height: 0.95;
  }
  .intro .lead {
    margin-top: 22px;
    font-size: clamp(18px, 1.6vw, 21px);
    color: var(--ink);
    max-width: 22em;
  }
  .cta {
    margin-top: 32px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .wall {
    position: relative;
    height: clamp(440px, 46vw, 640px);
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .blob {
    position: absolute;
    left: 20%;
    top: 12%;
    width: 64%;
    aspect-ratio: 1;
    border-radius: 46% 54% 52% 48% / 50% 44% 56% 50%;
    background: var(--sky-soft);
  }
  .piece {
    position: absolute;
    rotate: var(--r);
    cursor: grab;
    touch-action: none;
    animation: land 0.6s cubic-bezier(0.2, 1.3, 0.4, 1) var(--d) both;
    transition: scale 0.2s, filter 0.2s;
  }
  .piece.dragging {
    cursor: grabbing;
    scale: 1.05;
    filter: drop-shadow(0 14px 14px rgba(23, 22, 28, 0.22));
  }
  .wall-tag {
    font: 400 clamp(19px, 2.1vw, 30px) / 1.2 var(--display);
    padding: 0.35em 0.8em;
    transform: none;
  }
  .polaroid {
    margin: 0;
    width: clamp(150px, 17vw, 240px);
    padding: 10px 10px 0;
    background: #fff;
    box-shadow: 0 0 0 1px var(--line), var(--paper-shadow);
    position: relative;
  }
  .polaroid::before {
    content: '';
    position: absolute;
    top: -14px;
    left: 50%;
    width: 46%;
    height: 28px;
    background: rgba(255, 226, 122, 0.85);
    transform: translateX(-50%) rotate(-4deg);
  }
  .polaroid img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: center 20%;
    pointer-events: none;
  }
  .polaroid figcaption {
    padding: 8px 2px 12px;
    font: 400 18px/1.2 var(--display);
    text-align: center;
  }
  .note {
    width: clamp(150px, 15vw, 210px);
    padding: 16px 16px 18px;
    background: var(--sun);
    font-size: 14px;
    line-height: 1.6;
    box-shadow: var(--paper-shadow);
    border-radius: 2px 2px 2px 18px;
  }
  .note b {
    display: block;
    font: 400 20px/1.2 var(--display);
    margin-bottom: 6px;
  }
  .hint {
    position: absolute;
    right: 0;
    bottom: -6px;
    font-size: 13px;
    color: var(--muted);
  }
  @keyframes land {
    from {
      opacity: 0;
      translate: 0 -24px;
      rotate: calc(var(--r) * -2);
    }
  }

  .block {
    padding-block: clamp(56px, 7vw, 104px) 0;
  }
  .block-head {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 16px 48px;
    align-items: end;
    margin-bottom: clamp(28px, 4vw, 48px);
  }
  .block-head.row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
  }
  .motto {
    font: 400 clamp(20px, 1.9vw, 24px) / 1.5 var(--display);
    color: var(--accent-ink);
  }
  .featured {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(18px, 2.4vw, 32px);
  }

  .orange {
    margin-top: clamp(64px, 8vw, 112px);
  }
  .forces {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
    gap: 40px clamp(32px, 6vw, 96px);
    align-items: center;
  }
  .forces h2 {
    font-size: clamp(40px, 5vw, 68px);
  }
  .forces p {
    margin: 18px 0 30px;
    max-width: 28em;
    font-size: 17px;
  }
  .layers {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 22px;
  }
  .layers li {
    display: grid;
    grid-template-columns: 7em minmax(0, 1fr);
    gap: 14px;
    align-items: center;
  }
  .layer-name {
    font-size: 15px;
    font-weight: 600;
  }
  .layer-items {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 12px;
  }
  .layer-items :global(.force) {
    font: 400 clamp(22px, 2.2vw, 30px) / 1.2 var(--display);
    text-decoration: none;
    transition: transform 0.2s;
  }
  .layer-items :global(.force.white) {
    --t: var(--ink);
    box-shadow: var(--paper-shadow);
  }
  .layer-items :global(.force:hover) {
    transform: rotate(0deg) scale(1.06);
  }

  .home-follow {
    margin-top: 48px;
  }
  section.block:last-of-type {
    padding-bottom: clamp(64px, 8vw, 112px);
  }

  @media (max-width: 960px) {
    .featured {
      grid-template-columns: minmax(0, 1fr);
    }
    .forces,
    .block-head {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 820px) {
    .hero {
      grid-template-columns: minmax(0, 1fr);
      min-height: 0;
      padding-top: 28px;
    }
    .wall {
      height: clamp(380px, 92vw, 520px);
      margin-top: 8px;
    }
  }
  @media (max-width: 520px) {
    h1 {
      font-size: 76px;
      margin-top: 12px;
    }
    .intro .lead {
      margin-top: 14px;
      font-size: 17px;
    }
    .cta {
      margin-top: 22px;
    }
    .layers li {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
    }
    .wall-tag {
      font-size: 17px;
    }
    .polaroid {
      width: 136px;
      padding: 7px 7px 0;
    }
    .polaroid figcaption {
      font-size: 15px;
      padding: 6px 2px 8px;
    }
    .note {
      width: 132px;
      font-size: 12.5px;
      padding: 12px;
    }
    .note b {
      font-size: 17px;
    }
  }
</style>
