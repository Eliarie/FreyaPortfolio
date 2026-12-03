<script>
  import { copyText } from '../clipboard.js';
  import { profile } from '../content.js';
  export let dark = false;

  const { wechat } = profile;
  let copied = false;

  async function copyName() {
    copied = await copyText(wechat.name);
    if (copied) setTimeout(() => (copied = false), 2000);
  }
</script>

<aside class="follow" class:dark aria-label="关注公众号">
  <div class="text">
    <p class="kicker">欢迎关注公众号</p>
    <h3>{wechat.name}</h3>
    <p class="pitch">{wechat.pitch}</p>
  </div>
  <div class="act">
    {#if wechat.qr}
      <img class="qr" src={wechat.qr} alt={`公众号“${wechat.name}”二维码`} width="132" height="132" />
      <span class="note">微信扫一扫关注</span>
    {/if}
    <button type="button" class="btn" on:click={copyName}>{copied ? '已复制，去微信搜索' : '复制公众号名'}</button>
    <span class="note">打开微信，搜索“{wechat.name}”就能找到</span>
  </div>
</aside>

<style>
  .follow {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 18px 40px;
    align-items: center;
    padding: clamp(24px, 3vw, 34px) clamp(22px, 3vw, 36px);
    background: var(--sun);
    border-radius: 4px 4px 4px 28px;
    transform: rotate(-0.8deg);
    box-shadow: var(--paper-shadow);
  }
  /* 一条胶带 */
  .follow::before {
    content: '';
    position: absolute;
    top: -12px;
    left: 50%;
    width: 110px;
    height: 26px;
    background: rgba(255, 255, 255, 0.6);
    box-shadow: inset 0 0 0 1px rgba(23, 22, 28, 0.06);
    transform: translateX(-50%) rotate(3deg);
  }
  .kicker {
    font-size: 15px;
    font-weight: 600;
  }
  h3 {
    margin-top: 2px;
    font-size: clamp(38px, 4vw, 52px);
    line-height: 1.05;
  }
  .pitch {
    margin-top: 10px;
    color: #3d3618;
    max-width: 34em;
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
    border-radius: 8px;
  }
  .note {
    font-size: 13px;
    color: #3d3618;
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
