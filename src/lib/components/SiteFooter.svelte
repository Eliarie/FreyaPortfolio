<script>
  import { Link } from 'svelte-routing';
  import { profile, site } from '../content.js';
  import { copyText } from '../clipboard.js';

  /** 联系页上已经有全部联系方式，只留最后一行 */
  export let simple = false;
  const year = new Date().getFullYear();
  const tones = ['orange', 'white'];
  let copied = '';

  async function copy(text) {
    if (await copyText(text)) {
      copied = text;
      setTimeout(() => (copied = ''), 2000);
    }
  }
</script>

<footer class="site-footer" class:simple>
  {#if !simple}
  <div class="wrap grid">
    <div class="ask">
      <h2>有一个带班问题，<br />想一起聊聊？</h2>
      <p>写信给我，或者在公众号、小红书找到我。工具用起来哪里不顺，也欢迎直接告诉我。</p>
      <div class="mail">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" class="btn small ghost" on:click={() => copy(profile.email)}>
          {copied === profile.email ? '已复制' : '复制邮箱'}
        </button>
      </div>
    </div>
    <ul class="ways">
      {#each profile.channels as c, i}
        <li>
          <span class="way-label">{c.label}</span>
          <button type="button" class={`tag ${tones[i % tones.length]}`} style={`--r:${i ? 2 : -3}deg`} on:click={() => copy(c.value)}>
            {c.value}
          </button>
          <span class="way-note">{copied === c.value ? '已复制，去搜索' : c.note}</span>
        </li>
      {/each}
    </ul>
  </div>
  {/if}
  <div class="wrap base">
    <span>© {year} {profile.name} · {profile.enName}</span>
    <span class="motto">{profile.motto}</span>
    <a class="icp" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">{site.icp}</a>
    {#if !simple}<Link to="/contact">去联系页 →</Link>{/if}
  </div>
</footer>

<style>
  .site-footer {
    background: var(--sky);
    color: var(--ink);
    padding-top: clamp(56px, 7vw, 96px);
  }
  .simple {
    padding-top: 0;
  }
  .simple .base {
    margin-top: 0;
    background: none;
  }
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 40px 64px;
    align-items: end;
  }
  h2 {
    font-size: clamp(34px, 4.4vw, 60px);
  }
  .ask p {
    margin-top: 16px;
    max-width: 30em;
    color: #2b3a46;
  }
  .mail {
    margin-top: 28px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
  }
  .mail a {
    font: 400 clamp(26px, 3vw, 38px) / 1.2 var(--display);
    text-decoration: none;
    background: linear-gradient(var(--accent), var(--accent)) left 92% / 100% 6px no-repeat;
    overflow-wrap: anywhere;
  }
  .ways {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 22px;
  }
  .ways li {
    display: grid;
    grid-template-columns: 4.5em auto minmax(0, 1fr);
    align-items: center;
    gap: 14px;
  }
  .way-label {
    font-size: 14px;
    color: #2b3a46;
  }
  .ways .tag {
    border: 0;
    font: 400 24px/1.2 var(--display);
    cursor: pointer;
    transition: transform 0.2s;
  }
  .ways .tag:hover {
    transform: rotate(0deg) scale(1.04);
  }
  .way-note {
    font-size: 14px;
    color: #2b3a46;
  }
  .base {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    margin-top: clamp(48px, 6vw, 80px);
    padding-block: 18px 26px;
    background: linear-gradient(rgba(23, 22, 28, 0.2), rgba(23, 22, 28, 0.2)) center top / calc(100% - 2 * var(--gutter)) 1px no-repeat;
    font-size: 14px;
    color: #2b3a46;
  }
  .base .icp {
    font-weight: 400;
    color: #2b3a46;
  }
  .base :global(a) {
    text-decoration: none;
    color: var(--ink);
    font-weight: 600;
  }
  @media (max-width: 800px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .motto {
      display: none;
    }
  }
</style>
