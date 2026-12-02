<script>
  import { Link } from 'svelte-routing';
  import { profile } from '../content.js';
  const year = new Date().getFullYear();
</script>

<footer class="site-footer">
  <div class="wrap grid">
    <div class="ask">
      <h2>有一个带班问题，想一起聊聊？</h2>
      <p>写信给我，或者在公众号、小红书找到我。工具用起来哪里不顺，也欢迎直接告诉我。</p>
      <p class="follow-line">欢迎关注公众号：<strong>{profile.wechat.name}</strong></p>
    </div>
    <dl class="ways">
      <div>
        <dt>邮箱</dt>
        <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
      </div>
      {#each profile.channels as c}
        <div>
          <dt>{c.label}</dt>
          <dd>{c.value}</dd>
        </div>
      {/each}
    </dl>
  </div>
  <div class="wrap base">
    <span>© {year} {profile.name} · {profile.enName}</span>
    <span class="motto">{profile.motto}</span>
    <Link to="/contact">联系页 →</Link>
  </div>
</footer>

<style>
  .site-footer {
    background: var(--night);
    color: var(--bg);
    padding-top: clamp(48px, 6vw, 80px);
  }
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: 32px 64px;
    align-items: end;
  }
  .ask p {
    margin-top: 14px;
    max-width: 30em;
    color: #b9bcb8;
  }
  .ask .follow-line {
    margin-top: 18px;
    color: var(--bg);
    font-size: 17px;
  }
  .follow-line strong {
    border-bottom: 2px solid var(--accent);
  }
  .ways {
    margin: 0;
    display: grid;
    gap: 0;
  }
  .ways div {
    display: grid;
    grid-template-columns: 5em minmax(0, 1fr);
    gap: 12px;
    padding: 12px 0;
    border-top: 1px solid rgba(240, 238, 232, 0.2);
  }
  dt {
    color: #b9bcb8;
    font-size: 14px;
  }
  dd {
    margin: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  dd a {
    text-decoration: none;
    border-bottom: 1px solid var(--accent);
  }
  .base {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    margin-top: clamp(40px, 5vw, 64px);
    padding-block: 20px 28px;
    border-top: 0;
    background: linear-gradient(rgba(240, 238, 232, 0.2), rgba(240, 238, 232, 0.2)) center top / calc(100% - 2 * var(--gutter)) 1px no-repeat;
    font-size: 14px;
    color: #b9bcb8;
  }
  .base :global(a) {
    text-decoration: none;
    color: var(--bg);
  }
  @media (max-width: 760px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .motto {
      display: none;
    }
  }
</style>
