<script>
  import { Link, useLocation } from 'svelte-routing';
  import { profile, site } from '../content.js';

  const location = useLocation();

  const nav = [
    { href: '/work', label: '作品', match: ['/work', '/portfolio_sum'] },
    { href: '/PreEduCoreCompetition', label: '七种力', match: ['/PreEduCoreCompetition', '/practice'] },
    { href: '/writing', label: '文章', match: ['/writing', '/insight'] },
    { href: '/about', label: '关于', match: ['/about'] },
    { href: '/contact', label: '联系', match: ['/contact', '/contect'] },
  ];

  $: path = $location.pathname;
  const isActive = (item, p) => item.match.some((m) => p === m || p.startsWith(m + '/'));
</script>

<svelte:head>
  <link rel="canonical" href={site.url + (path === '/' ? '/' : path)} />
</svelte:head>

  <header class="site-header">
    <div class="wrap bar">
      <Link to="/" class="brand" aria-label="回到首页">
        <span class="mark" aria-hidden="true">F.</span>
        <span class="name">{profile.name}</span>
      </Link>
      <nav aria-label="主导航">
        {#each nav as item}
          <Link to={item.href} class={isActive(item, path) ? 'active' : ''}>{item.label}</Link>
        {/each}
      </nav>
    </div>
  </header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
  }
  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px 28px;
    min-height: 68px;
    flex-wrap: wrap;
  }
  .bar :global(.brand) {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--ink);
  }
  .mark {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--accent);
    color: var(--ink);
    font: 400 21px/1 var(--display);
    transform: rotate(-8deg);
    transition: transform 0.3s;
  }
  :global(.brand:hover) .mark {
    transform: rotate(8deg);
  }
  .name {
    font-family: var(--display);
    font-size: 24px;
    line-height: 1;
  }
  nav {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }
  nav :global(a) {
    padding: 6px 14px;
    border-radius: 999px;
    text-decoration: none;
    color: var(--ink);
    font-size: 15px;
    white-space: nowrap;
    transition: background 0.2s;
  }
  nav :global(a:hover) {
    background: var(--grey-paper);
  }
  nav :global(a.active) {
    background: var(--sun);
    font-weight: 600;
  }

  /* 七种力（灯泡）页是黑底整屏，导航浮在上面 */
  :global(body.competition-bg) .site-header {
    position: fixed;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.82);
    border-bottom-color: rgba(255, 255, 255, 0.14);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
  :global(body.competition-bg) .site-header :global(a),
  :global(body.competition-bg) .site-header .name {
    color: #f4f1e8;
  }
  :global(body.competition-bg) nav :global(a:hover) {
    background: rgba(255, 255, 255, 0.12);
  }
  :global(body.competition-bg) nav :global(a.active) {
    background: #ffe066;
    color: #000;
  }

  @media (max-width: 640px) {
    .bar {
      padding-block: 10px;
      min-height: 0;
    }
    nav {
      width: 100%;
      justify-content: space-between;
      margin-inline: -10px;
      width: calc(100% + 20px);
    }
    nav :global(a) {
      padding: 6px 10px;
    }
  }
</style>
