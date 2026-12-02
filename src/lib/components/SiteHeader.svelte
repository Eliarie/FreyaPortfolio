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
  $: hidden = path === '/';
  const isActive = (item, p) => item.match.some((m) => p === m || p.startsWith(m + '/'));
</script>

<svelte:head>
  <link rel="canonical" href={site.url + (path === '/' ? '/' : path)} />
</svelte:head>

{#if !hidden}
  <header class="site-header">
    <div class="wrap bar">
      <Link to="/" class="brand" aria-label="回到首页">
        <span class="mark">F.</span>
        <span class="name">{profile.name}</span>
      </Link>
      <nav aria-label="主导航">
        {#each nav as item}
          <Link to={item.href} class={isActive(item, path) ? 'active' : ''}>{item.label}</Link>
        {/each}
      </nav>
    </div>
  </header>
{/if}

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(240, 238, 232, 0.94);
    background: color-mix(in srgb, var(--bg) 94%, transparent);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--line);
  }
  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px 28px;
    min-height: 64px;
    flex-wrap: wrap;
  }
  .bar :global(.brand) {
    display: inline-flex;
    align-items: baseline;
    gap: 10px;
    text-decoration: none;
    color: var(--ink);
  }
  .mark {
    font: 700 26px/1 Georgia, serif;
    letter-spacing: -0.08em;
  }
  .name {
    font-family: var(--serif);
    font-weight: 600;
    font-size: 17px;
  }
  nav {
    display: flex;
    gap: 4px 26px;
    flex-wrap: wrap;
  }
  nav :global(a) {
    position: relative;
    padding: 6px 0;
    text-decoration: none;
    color: var(--ink);
    font-size: 15px;
    white-space: nowrap;
  }
  nav :global(a::after) {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 2px;
    height: 2px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s;
  }
  nav :global(a:hover::after),
  nav :global(a.active::after) {
    transform: scaleX(1);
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
  :global(body.competition-bg) .site-header .mark,
  :global(body.competition-bg) .site-header .name {
    color: #f4f1e8;
  }

  @media (max-width: 600px) {
    .bar {
      padding-block: 10px;
    }
    nav {
      width: 100%;
      justify-content: space-between;
      gap: 4px 12px;
    }
    nav :global(a) {
      font-size: 15px;
      padding: 8px 0;
    }
  }
</style>
