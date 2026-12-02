<script>
  import { profile } from '../content.js';
  export let dark = false;

  const { wechat } = profile;
  let copied = false;

  async function copyName() {
    try {
      await navigator.clipboard.writeText(wechat.name);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

<aside class="follow" class:dark aria-label="关注公众号">
  <div class="text">
    <h3>欢迎关注公众号：{wechat.name}</h3>
    <p>{wechat.pitch}</p>
    <p class="how">打开微信，搜索“{wechat.name}”就能找到。</p>
  </div>
  <div class="act">
    {#if wechat.qr}
      <img class="qr" src={wechat.qr} alt={`公众号“${wechat.name}”二维码`} width="132" height="132" />
      <span class="qr-note">微信扫一扫关注</span>
    {/if}
    <button type="button" class="btn" on:click={copyName}>{copied ? '已复制，去微信搜索' : '复制公众号名'}</button>
  </div>
</aside>

<style>
  .follow {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 20px 40px;
    align-items: center;
    padding: clamp(20px, 3vw, 32px);
    background: var(--paper);
    border: 1px solid var(--line);
    border-left: 4px solid var(--accent);
  }
  h3 {
    font-size: clamp(20px, 2vw, 24px);
  }
  p {
    margin-top: 8px;
    color: #3b4043;
    max-width: 44em;
  }
  .how {
    font-size: 14px;
    color: var(--muted);
  }
  .act {
    display: grid;
    justify-items: center;
    gap: 8px;
  }
  .qr {
    width: 132px;
    height: 132px;
    background: #fff;
    padding: 6px;
    border: 1px solid var(--line);
  }
  .qr-note {
    font-size: 13px;
    color: var(--muted);
  }
  .dark {
    background: rgba(240, 238, 232, 0.06);
    border-color: rgba(240, 238, 232, 0.2);
    border-left-color: var(--accent);
  }
  .dark p {
    color: #d3d5d0;
  }
  .dark .how,
  .dark .qr-note {
    color: #b9bcb8;
  }
  .dark .btn {
    background: var(--bg);
    color: var(--ink);
    border-color: var(--bg);
  }
  .dark .btn:hover {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }
  @media (max-width: 640px) {
    .follow {
      grid-template-columns: minmax(0, 1fr);
    }
    .act {
      justify-items: start;
    }
  }
</style>
