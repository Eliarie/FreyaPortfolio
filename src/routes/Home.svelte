<script lang="ts">
  import { onMount } from 'svelte';
  import { Link } from 'svelte-routing';
  import { reduceInteraction, createInitialState } from '../lib/exploration-state.js';
  import { profile, essays, competencies, findProject } from '../lib/content.js';
  import Loop from '../lib/components/Loop.svelte';
  import ProjectCard from '../lib/components/ProjectCard.svelte';
  import EssayList from '../lib/components/EssayList.svelte';
  import FollowCard from '../lib/components/FollowCard.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  const featured = ['kinderatlas', 'curriculum', 'classbox'].map(findProject);
  const latest = essays.slice(0, 4);
  const layers = ['内在驱动', '多元专业实践', '外在扩散'].map((name) => ({
    name,
    items: competencies.filter((c) => c.layer === name),
  }));

  type Action = 'observe' | 'offer' | 'guide';
  let state = createInitialState();
  let learnerX = 50;
  let learnerY = 49;
  let pulse = 0;
  let selectedAction: Action | null = null;
  let showReflection = false;
  let showIndex = false;
  let trail: Array<{ x: number; y: number }> = [];
  let pointerX = 50;
  let pointerY = 50;
  let pointerActive = false;

  const motes = [
    { x: 20, y: 23, size: 12, tone: 'violet', delay: '0s' },
    { x: 78, y: 25, size: 8, tone: 'lime', delay: '1.4s' },
    { x: 26, y: 74, size: 7, tone: 'orange', delay: '.8s' },
    { x: 76, y: 72, size: 14, tone: 'blue', delay: '2.2s' },
    { x: 58, y: 17, size: 6, tone: 'pink', delay: '1s' },
    { x: 44, y: 82, size: 10, tone: 'yellow', delay: '1.8s' }
  ];

  function followPointer(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const field = event.currentTarget as HTMLElement;
    const rect = field.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width) * 100;
    pointerY = ((event.clientY - rect.top) / rect.height) * 100;
    pointerActive = true;

    // The learner notices the visitor, but keeps a little distance instead of
    // becoming a cursor ornament. Repeated guidance weakens this autonomy.
    const pull = .18 + (1 - state.initiative) * .52;
    learnerX += (pointerX - learnerX) * pull;
    learnerY += (pointerY - learnerY) * pull;
    learnerX = Math.max(10, Math.min(90, learnerX));
    learnerY = Math.max(12, Math.min(88, learnerY));
  }

  function leavePointer() {
    pointerActive = false;
  }

  function act(action: Action) {
    state = reduceInteraction(state, action);
    selectedAction = action;
    pulse += 1;
    if (action === 'observe') {
      learnerX += (Math.random() - .5) * 8;
      learnerY += (Math.random() - .5) * 8;
    } else if (action === 'offer') {
      learnerX += learnerX > 50 ? -4 : 4;
      learnerY += learnerY > 50 ? -3 : 3;
    } else {
      learnerX = 50;
      learnerY = 49;
    }
    learnerX = Math.max(16, Math.min(84, learnerX));
    learnerY = Math.max(18, Math.min(82, learnerY));
    trail = [...trail.slice(-11), { x: learnerX, y: learnerY }];
  }

  function reset() {
    state = createInitialState();
    learnerX = 50;
    learnerY = 49;
    trail = [];
    pulse += 1;
    selectedAction = null;
    showReflection = false;
  }

  function reflect() {
    showReflection = true;
  }

  function observeFromKeyboard(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      act('observe');
    }
  }

  onMount(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        showReflection = false;
        showIndex = false;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
</script>

<svelte:head>
  <title>傅她 · 一线幼儿教师的作品集</title>
  <meta name="description" content="傅她，一线幼儿教师。在班里看孩子，读研究、写文章，也把反复遇到的问题做成老师用得上的小工具。" />
</svelte:head>

<section class="exploration-page" class:reflection-open={showReflection} on:pointermove={followPointer} on:pointerleave={leavePointer}>
  <div class="grain"></div>
  <header class="topbar">
    <Link class="mark" to="/" aria-label="回到探索场">F.</Link>
    <div class="top-actions">
      <button class="tiny-button" class:active={showIndex} on:click={() => showIndex = !showIndex} aria-label="打开索引">
        <span></span><span></span><span></span>
      </button>
      <span class="counter">{String(state.observations + state.offers + state.guides).padStart(2, '0')}</span>
    </div>
  </header>

  <main class="scene" aria-label="探索场">
    {#if pointerActive}
      <div class="pointer-presence" style={`left:${pointerX}%;top:${pointerY}%`} aria-hidden="true"><span>你</span></div>
    {/if}
    <div class="possibility-key"><i></i><span>它可能发现的东西</span></div>
    <div class="constellation" class:pulse on:click={() => act('observe')} on:keydown={observeFromKeyboard} role="button" tabindex="0" aria-label="观察探索场">
      <div class="halo halo-one"></div>
      <div class="halo halo-two"></div>
      {#each motes.slice(0, state.possibilities) as mote}
        <span class="mote {mote.tone}" style={`left:${mote.x}%;top:${mote.y}%;--size:${mote.size}px;--delay:${mote.delay}`}></span>
      {/each}
      {#each trail as point, i}
        <span class="trail-point" style={`left:${point.x}%;top:${point.y}%;opacity:${(i + 1) / trail.length * .42}`}></span>
      {/each}
      <div class="learner" class:hesitant={state.learnerMode === 'hesitant'} style={`left:${learnerX}%;top:${learnerY}%;--initiative:${state.initiative}`}>
        <span class="learner-core"></span>
        <span class="learner-ring"></span>
        <span class="learner-ring ring-two"></span>
      </div>
      <span class="orbit orbit-one"></span>
      <span class="orbit orbit-two"></span>
    </div>

    <div class="scene-hint">{state.learnerMode === 'hesitant' ? '…' : '·'}</div>

    <div class="action-dock" aria-label="行动选择">
      <button class="action observe" class:selected={selectedAction === 'observe'} on:click={() => act('observe')}>
        <span class="action-glyph eye-glyph"></span><small>看</small>
      </button>
      <button class="action offer" class:selected={selectedAction === 'offer'} on:click={() => act('offer')}>
        <span class="action-glyph hand-glyph"></span><small>给</small>
      </button>
      <button class="action guide" class:selected={selectedAction === 'guide'} on:click={() => act('guide')}>
        <span class="action-glyph arrow-glyph">↗</span><small>带</small>
      </button>
    </div>
  </main>

  <a class="scroll-mark" href="#who">往下，认识我 <span>↓</span></a>

  {#if state.readyToReflect}
    <button class="reflect-button" on:click={reflect}>看见发生了什么 <span>↗</span></button>
  {/if}

  {#if showReflection}
    <div class="reflection-layer">
      <button class="close-button" on:click={() => showReflection = false} aria-label="关闭">×</button>
      <div class="reflection-content">
        <div class="reflection-orb"><span></span></div>
        <p class="reflection-kicker">你的轨迹</p>
        <div class="trace-list">
          <div><b>{state.guides}</b><span>次带它走</span></div>
          <div><b>{state.offers}</b><span>次放下可能</span></div>
          <div><b>{state.observations}</b><span>次只是看着</span></div>
        </div>
        <p class="reflection-question">下一次，你会先做什么？在班里，我也每天问自己这个问题。</p>
        <div class="reflection-actions">
          <button class="again-button" on:click={reset}>再来一次 <span>↻</span></button>
          <Link to="/practice/rootofEducation" class="again-button">看我怎样先看孩子 <span>↗</span></Link>
        </div>
      </div>
    </div>
  {/if}

  {#if showIndex}
    <aside class="index-panel">
      <button class="close-index" on:click={() => showIndex = false}>×</button>
      <span class="panel-kicker">索引</span>
      <h2>从这里<br /><em>继续。</em></h2>
      <nav>
        <Link to="/work">作品 <span>↗</span></Link>
        <Link to="/PreEduCoreCompetition">七种力 <span>↗</span></Link>
        <Link to="/writing">文章 <span>↗</span></Link>
        <Link to="/about">关于 <span>↗</span></Link>
        <Link to="/contact">联系 <span>↗</span></Link>
      </nav>
    </aside>
  {/if}
</section>

<section id="who" class="who wrap">
  <div class="who-text">
    <h2>我是{profile.name}，<br />一名一线幼儿教师。</h2>
    <p class="lead">{profile.intro}</p>
    <div class="who-links">
      <Link to="/about" class="arrow-link">关于我</Link>
      <Link to="/work" class="arrow-link">看作品</Link>
    </div>
  </div>
  <p class="who-motto">{profile.motto}</p>
  <div class="who-loop"><Loop /></div>
</section>

<section class="wrap home-block" aria-labelledby="now-title">
  <div class="block-head">
    <h2 id="now-title">正在做</h2>
    <Link to="/work" class="arrow-link">全部作品</Link>
  </div>
  <div class="featured">
    {#each featured as project}<ProjectCard {project} compact />{/each}
  </div>
</section>

<section class="band night forces-band" aria-labelledby="forces-title">
  <div class="wrap forces-grid">
    <div>
      <h2 id="forces-title">七种力，一盏灯</h2>
      <p>
        我把一名幼儿教师需要积攒的能量画成一盏灯：从内在驱动出发，经过多元的专业实践，再向外扩散。每一种力下面，都是我真实做过的事。
      </p>
      <Link to="/PreEduCoreCompetition" class="btn light">打开那盏灯</Link>
    </div>
    <ol class="layers">
      {#each layers as layer, i}
        <li class={`layer-${i}`}>
          <span class="layer-name">{layer.name}</span>
          <div class="layer-items">
            {#each layer.items as c}<Link to={`/practice/${c.slug}`}>{c.name}</Link>{/each}
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section class="wrap home-block" aria-labelledby="latest-title">
  <div class="block-head">
    <h2 id="latest-title">最近写的</h2>
    <Link to="/writing" class="arrow-link">全部文章</Link>
  </div>
  <EssayList items={latest} />
  <div class="home-follow"><FollowCard /></div>
</section>

<SiteFooter />

<style>
  .exploration-page { min-height: 100vh; position: relative; overflow: hidden; background: #f0eee8; isolation: isolate; font-family: 'Helvetica Neue', 'Noto Sans SC', sans-serif; }
  .grain { position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .15; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.42'/%3E%3C/svg%3E"); mix-blend-mode: multiply; }
  .topbar { position: absolute; left: 0; right: 0; top: 0; z-index: 5; display: flex; justify-content: space-between; align-items: center; padding: 30px 42px; }
  .topbar :global(.mark) { color: #202326; font-family: Georgia, serif; font-size: 29px; font-weight: 700; text-decoration: none; letter-spacing: -.08em; }
  .top-actions { display: flex; align-items: center; gap: 19px; }
  .counter { font-size: 10px; letter-spacing: .18em; color: #7b7f7e; }
  .tiny-button { border: 0; padding: 8px 0 8px 10px; background: none; cursor: pointer; display: grid; gap: 4px; }
  .tiny-button span { width: 24px; height: 1px; display: block; background: #202326; transition: transform .3s, opacity .3s; }
  .tiny-button.active span:first-child { transform: translateY(5px) rotate(45deg); }.tiny-button.active span:nth-child(2) { opacity: 0; }.tiny-button.active span:last-child { transform: translateY(-5px) rotate(-45deg); }
  .scene { position: relative; min-height: 100vh; max-width: 1440px; margin: 0 auto; }
  .pointer-presence { position: absolute; width: 18px; height: 18px; border: 1px solid rgba(221,86,56,.65); border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 6; transition: left .12s ease-out, top .12s ease-out; }.pointer-presence::after { content: ''; position: absolute; inset: 5px; background: #dd5638; border-radius: 50%; }.pointer-presence span { position: absolute; left: 14px; top: -9px; color: #dd5638; font-size: 10px; white-space: nowrap; }
  .possibility-key { position: absolute; left: 42px; bottom: 42px; z-index: 4; display: flex; align-items: center; gap: 9px; color: #777d7a; font-size: 11px; letter-spacing: .04em; }.possibility-key i { width: 7px; height: 7px; border-radius: 50%; background: #7b73ad; box-shadow: 10px 0 #b5bc67, 20px 0 #e17242; margin-right: 20px; }
  .eyebrow, .panel-kicker, .reflection-kicker { display: block; color: #777d7a; font-size: 10px; letter-spacing: .2em; text-transform: uppercase; }
  .index-panel h2 { margin: 8px 0 0; font-family: Georgia, 'Songti SC', serif; font-weight: 400; letter-spacing: -.055em; line-height: .94; }
  .index-panel h2 em { color: #dd5638; font-style: italic; }
  .constellation { position: absolute; width: min(59vw, 790px); height: min(59vw, 790px); min-width: 470px; min-height: 470px; left: 50%; top: 50%; transform: translate(-50%, -50%); cursor: crosshair; }
  .halo { position: absolute; border: 1px solid rgba(101, 113, 110, .25); border-radius: 50%; transform: translate(-50%, -50%); left: 50%; top: 50%; }.halo-one { width: 78%; height: 78%; }.halo-two { width: 53%; height: 53%; border-color: rgba(222, 86, 56, .25); }
  .orbit { position: absolute; left: 50%; top: 50%; border: 1px solid rgba(32,35,38,.12); border-radius: 50%; transform: translate(-50%, -50%) rotate(-22deg); }.orbit-one { width: 94%; height: 27%; }.orbit-two { width: 37%; height: 96%; transform: translate(-50%, -50%) rotate(27deg); }
  .mote { position: absolute; width: var(--size); height: var(--size); display: block; border-radius: 50%; transform: translate(-50%, -50%); animation: breathe 4.8s ease-in-out var(--delay) infinite; }.mote::after { content: ''; position: absolute; inset: -10px; border: 1px solid currentColor; border-radius: 50%; opacity: .26; }.violet { background: #7b73ad; color: #7b73ad; }.lime { background: #b5bc67; color: #b5bc67; }.orange { background: #e17242; color: #e17242; }.blue { background: #78a4a0; color: #78a4a0; }.pink { background: #d18ca0; color: #d18ca0; }.yellow { background: #d0ad5e; color: #d0ad5e; }
  .learner { position: absolute; width: 31px; height: 31px; border-radius: 50%; transform: translate(-50%, -50%) scale(calc(.72 + var(--initiative) * .28)); opacity: calc(.35 + var(--initiative) * .65); transition: left 1.6s cubic-bezier(.22,1,.36,1), top 1.6s cubic-bezier(.22,1,.36,1), transform .8s, opacity .8s; z-index: 3; }.learner-core { position: absolute; inset: 8px; background: #202326; border-radius: 50%; box-shadow: 0 0 24px 4px rgba(32,35,38,.18); }.learner-ring { position: absolute; inset: -6px; border: 1px solid #202326; border-radius: 50%; animation: spin 10s linear infinite; transition: inset .7s, border-radius .7s; }.ring-two { inset: -15px; border-color: rgba(221,86,56,.55); animation-direction: reverse; animation-duration: 15s; }.learner.hesitant .learner-ring { inset: -2px; border-radius: 42%; }.learner.hesitant .ring-two { inset: -7px; }
  .trail-point { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #202326; transform: translate(-50%, -50%); transition: all 1s; }
  .scene-hint { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); margin-top: 56px; color: #dd5638; font-size: 26px; pointer-events: none; }.pulse .learner-ring { animation: pulse .8s ease-out; }
  .action-dock { position: absolute; z-index: 4; right: 12vw; bottom: 17vh; display: flex; gap: 13px; }.action { border: 1px solid rgba(32,35,38,.24); width: 58px; height: 72px; display: grid; place-items: center; align-content: center; gap: 7px; background: rgba(240,238,232,.5); cursor: pointer; color: #202326; transition: transform .3s, background .3s, color .3s; }.action:hover, .action.selected { transform: translateY(-8px); background: #202326; color: #f0eee8; }.action small { font-size: 11px; }.action-glyph { width: 18px; height: 18px; display: block; position: relative; }.eye-glyph { border: 1px solid currentColor; border-radius: 80% 0; transform: rotate(45deg) scale(.75); }.eye-glyph::after { content: ''; position: absolute; width: 5px; height: 5px; border: 1px solid currentColor; border-radius: 50%; left: 5px; top: 5px; }.hand-glyph { border: 1px solid currentColor; border-radius: 50% 50% 40% 40%; transform: scale(.65); }.hand-glyph::after { content: '+'; position: absolute; left: 4px; top: -4px; font-size: 19px; }.arrow-glyph { font-size: 24px; line-height: 16px; }
  .orbit-label { position: absolute; z-index: 2; color: #8a8d89; font-size: 9px; letter-spacing: .18em; }.label-a { left: 5vw; top: 52%; transform: rotate(-90deg); }.label-b { right: 5vw; top: 47%; transform: rotate(90deg); }.side-note { position: absolute; z-index: 2; bottom: 37px; left: 42px; color: #8a8d89; font-size: 9px; letter-spacing: .16em; line-height: 1.7; }.bottom-note { position: absolute; left: 10.5vw; bottom: 38px; color: #8a8d89; display: flex; align-items: center; gap: 14px; font-size: 9px; letter-spacing: .18em; text-transform: uppercase; }.line { width: 44px; height: 1px; background: #8a8d89; }.scroll-mark { position: absolute; z-index: 4; right: 42px; bottom: 36px; color: #5d6265; font-size: 13px; text-decoration: none; }.scroll-mark:hover { color: #202326; }.scroll-mark span { margin-left: 10px; font-size: 15px; color: #dd5638; }
  .reflect-button { position: absolute; z-index: 6; left: 50%; bottom: 45px; transform: translateX(-50%); border: 0; border-bottom: 1px solid #202326; padding: 0 0 6px; color: #202326; background: none; cursor: pointer; font-size: 12px; }.reflect-button span { color: #dd5638; margin-left: 11px; }
  .reflection-layer { position: fixed; inset: 0; z-index: 10; background: #202326; color: #f0eee8; display: grid; place-items: center; animation: appear .6s both; }.close-button, .close-index { position: absolute; right: 38px; top: 30px; border: 0; background: none; color: inherit; font-size: 30px; font-weight: 200; cursor: pointer; }.reflection-content { width: min(560px, 80vw); }.reflection-orb { width: 100px; height: 100px; border-radius: 50%; background: #dd5638; margin-bottom: 50px; display: grid; place-items: center; }.reflection-orb span { width: 27px; height: 27px; border-radius: 50%; border: 1px solid #f0eee8; }.trace-list { display: flex; gap: 42px; margin: 55px 0 42px; border-top: 1px solid rgba(240,238,232,.3); padding-top: 16px; }.trace-list div { display: grid; gap: 5px; }.trace-list b { font: 28px Georgia, serif; color: #dd5638; }.trace-list span { font-size: 10px; color: #a6aaa5; }.reflection-question { color: #a6aaa5; font-size: 13px; }.again-button { margin-top: 35px; border: 1px solid rgba(240,238,232,.5); background: transparent; color: #f0eee8; padding: 13px 22px; cursor: pointer; }.again-button span { color: #dd5638; margin-left: 16px; }
  .index-panel { position: fixed; z-index: 9; inset: 0 0 0 auto; width: min(390px, 85vw); background: #d9dfc3; padding: 130px 54px; box-sizing: border-box; animation: slide .5s both; }.index-panel h2 { font-size: 66px; margin: 34px 0 75px; }.index-panel nav { display: grid; }.index-panel nav :global(a) { color: #202326; text-decoration: none; border-top: 1px solid rgba(32,35,38,.35); padding: 17px 0; display: flex; justify-content: space-between; font-size: 14px; }.close-index { color: #202326; }
  @keyframes breathe { 0%,100% { transform: translate(-50%,-50%) scale(.8); opacity: .55; } 50% { transform: translate(-50%,-50%) scale(1.3); opacity: 1; } } @keyframes spin { to { transform: rotate(360deg); } } @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.6); opacity: .2; } 100% { transform: scale(1); opacity: 1; } } @keyframes appear { from { opacity: 0; } to { opacity: 1; } } @keyframes slide { from { transform: translateX(100%); } to { transform: translateX(0); } }
  @media (max-width: 700px) { .topbar { padding: 22px 24px; }.constellation { width: 118vw; height: 118vw; min-width: 0; min-height: 0; transform: translate(-50%, -43%); }.action-dock { right: 24px; bottom: 16vh; }.action { width: 50px; height: 62px; }.side-note { left: 24px; bottom: 24px; }.bottom-note { left: 24px; bottom: 90px; }.scroll-mark { display: none; }.orbit-label { display: none; }.reflection-content { width: calc(100vw - 48px); }.trace-list { gap: 22px; }.index-panel { padding: 110px 32px; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }

  .reflection-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 35px; }
  .reflection-actions .again-button, .reflection-actions :global(.again-button) { margin-top: 0; text-decoration: none; display: inline-flex; align-items: center; font-size: 14px; }
  .who { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 32px clamp(32px, 6vw, 96px); align-items: end; padding-block: clamp(64px, 9vw, 128px) clamp(40px, 5vw, 64px); scroll-margin-top: 0; }
  .who h2 { font-size: clamp(34px, 4.6vw, 58px); line-height: 1.15; }
  .who .lead { margin-top: 20px; }
  .who-links { display: flex; flex-wrap: wrap; gap: 14px 28px; margin-top: 26px; }
  .who-motto { font-family: var(--serif); font-size: clamp(19px, 2vw, 24px); line-height: 1.65; padding-left: 20px; border-left: 3px solid var(--accent); }
  .who-loop { grid-column: 1 / -1; margin-top: 28px; }
  .home-block { padding-block: clamp(40px, 6vw, 80px); }
  .home-follow { margin-top: 32px; }
  .block-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-bottom: 28px; }
  .featured { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
  .forces-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 40px clamp(32px, 6vw, 96px); align-items: center; }
  .forces-grid p { margin: 18px 0 28px; color: #c9ccc7; max-width: 30em; }
  .forces-band :global(.btn.light) { background: #f0eee8; color: #202326; border-color: #f0eee8; }
  .forces-band :global(.btn.light:hover) { background: var(--accent); border-color: var(--accent); color: #fff; }
  .layers { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
  .layers li { display: grid; grid-template-columns: 7.5em minmax(0, 1fr); gap: 16px; padding: 18px 0; border-top: 1px solid rgba(240,238,232,.2); align-items: baseline; }
  .layer-name { font-size: 14px; color: #c9ccc7; }
  .layer-items { display: flex; flex-wrap: wrap; gap: 6px 22px; }
  .layer-items :global(a) { color: #f0eee8; text-decoration: none; font: 700 clamp(20px, 2.2vw, 26px)/1.3 var(--serif); }
  .layer-items :global(a:hover) { color: #ff9a7a; }
  .layer-0 .layer-items :global(a) { color: #ff9a7a; }
  .layer-2 .layer-items :global(a) { color: #c8c2f0; }
  @media (max-width: 860px) { .who, .forces-grid { grid-template-columns: minmax(0, 1fr); } .featured { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 520px) { .layers li { grid-template-columns: minmax(0, 1fr); gap: 6px; } .scroll-mark { right: 24px; bottom: 24px; } .possibility-key { display: none; } }
</style>
