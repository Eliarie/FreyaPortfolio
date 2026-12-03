<script>
  import { copyText } from '../lib/clipboard.js';
  import { profile } from '../lib/content.js';
  import SiteFooter from '../lib/components/SiteFooter.svelte';
  import FollowCard from '../lib/components/FollowCard.svelte';

  const topics = ['一起讨论带班问题', '工具使用反馈', '合作与邀请', '其他'];
  let name = '';
  let topic = topics[0];
  let message = '';
  let copied = false;

  const d = new Date();
  const today = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

  $: mailto =
    `mailto:${profile.email}?subject=${encodeURIComponent(`【${topic}】来自${name || '网站访客'}`)}` +
    `&body=${encodeURIComponent(message)}`;

  async function copyEmail() {
    copied = await copyText(profile.email);
    if (copied) setTimeout(() => (copied = false), 2000);
  }
</script>

<svelte:head>
  <title>联系 · 傅她</title>
</svelte:head>

<section class="wrap contact">
  <div class="info">
    <h1>写张明信片<br />给我</h1>
    <p class="lead">带班里遇到的问题、对工具的意见、合作邀请，都可以写来。我通常在一周内回复。</p>

    <div class="email">
      <span class="label">或者直接发邮件</span>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button type="button" class="btn small ghost" on:click={copyEmail}>{copied ? '已复制' : '复制邮箱'}</button>
    </div>

    <dl class="channels">
      {#each profile.channels as c, i}
        <div>
          <dt>{c.label}</dt>
          <dd><span class={`tag ${i ? 'sky' : 'orange'}`} style={`--r:${i ? 2 : -2}deg`}>{c.value}</span><span class="note">{c.note}</span></dd>
        </div>
      {/each}
    </dl>
  </div>

  <form class="send" on:submit|preventDefault={() => (window.location.href = mailto)}>
    <div class="postcard">
      <div class="message">
        <fieldset class="topics">
          <legend>想聊什么</legend>
          {#each topics as t, i}
            <label class="topic">
              <input type="radio" name="topic" value={t} bind:group={topic} />
              <span style={`--r:${[-2, 1.5, -1, 2][i]}deg`}>{t}</span>
            </label>
          {/each}
        </fieldset>
        <label class="field-label" for="c-message">内容</label>
        <textarea id="c-message" rows="7" bind:value={message} required placeholder="孩子的年龄、发生了什么、你已经试过什么，写得越具体越好聊。"></textarea>
      </div>

      <div class="address">
        <div class="stamp" aria-hidden="true">
          <div><b>F.</b><small>带班问题</small></div>
        </div>
        <div class="postmark" aria-hidden="true"><span>{today}</span></div>
        <div class="lines">
          <p><span>寄给</span><strong>{profile.name}</strong></p>
          <p><span>地址</span><strong class="mail">{profile.email}</strong></p>
          <p>
            <label for="c-name">来自</label>
            <input id="c-name" type="text" bind:value={name} autocomplete="name" placeholder="比如：李老师" />
          </p>
        </div>
      </div>
    </div>
    <div class="send-row">
      <button type="submit" class="btn orange">寄出这张明信片</button>
      <p class="hint">会打开你的邮件应用，内容已经填好，确认后发送即可。</p>
    </div>
  </form>
</section>

<section class="wrap follow-row"><FollowCard /></section>

<SiteFooter simple />

<style>
  .contact {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
    gap: 48px clamp(32px, 5vw, 80px);
    padding-block: clamp(40px, 6vw, 88px) 0;
    align-items: start;
  }
  h1 {
    font-size: clamp(48px, 6vw, 80px);
  }
  .lead {
    margin-top: 18px;
  }
  .email {
    margin-top: 36px;
    display: grid;
    gap: 8px;
    justify-items: start;
  }
  .email a {
    font: 400 clamp(26px, 2.8vw, 36px) / 1.2 var(--display);
    text-decoration: none;
    background: linear-gradient(var(--accent), var(--accent)) left 92% / 100% 6px no-repeat;
    overflow-wrap: anywhere;
  }
  .email .btn {
    margin-top: 6px;
  }
  .channels {
    margin: 36px 0 0;
    display: grid;
    gap: 18px;
  }
  .channels div {
    display: grid;
    grid-template-columns: 4em minmax(0, 1fr);
    gap: 12px;
    align-items: center;
  }
  dt {
    color: var(--muted);
    font-size: 14px;
  }
  dd {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    align-items: center;
  }
  dd .tag {
    font: 400 22px/1.2 var(--display);
  }
  .note {
    font-size: 14px;
    color: var(--muted);
  }

  /* 明信片 */
  .postcard {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    background: #fff;
    border-radius: 6px;
    box-shadow: 0 0 0 1px var(--line), 0 24px 40px -28px rgba(23, 22, 28, 0.45);
    position: relative;
  }
  .message {
    padding: clamp(22px, 3vw, 36px);
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
  }
  .topics {
    border: 0;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 8px;
  }
  legend,
  .field-label {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 10px;
    padding: 0;
  }
  .topic input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .topic span {
    display: inline-block;
    padding: 6px 14px;
    border-radius: 10px;
    background: var(--grey-paper);
    font-size: 14px;
    cursor: pointer;
    transform: rotate(var(--r));
    transition: background 0.15s, transform 0.15s;
  }
  .topic span:hover {
    transform: rotate(0deg);
  }
  .topic input:checked + span {
    background: var(--accent);
    font-weight: 600;
    box-shadow: var(--paper-shadow);
  }
  .topic input:focus-visible + span {
    outline: 2px solid var(--violet);
    outline-offset: 2px;
  }
  .field-label {
    margin-top: 24px;
  }
  textarea {
    flex: 1;
    width: 100%;
    min-height: 224px;
    border: 0;
    resize: vertical;
    padding: 0 2px;
    font-size: 16px;
    line-height: 32px;
    background: repeating-linear-gradient(transparent 0 31px, var(--line-strong) 31px 32px);
    background-attachment: local;
  }
  textarea:focus,
  .lines input:focus {
    outline: none;
  }
  textarea:focus {
    background-image: repeating-linear-gradient(transparent 0 31px, var(--accent) 31px 32px);
  }
  .address {
    position: relative;
    padding: clamp(22px, 3vw, 36px);
    display: flex;
    flex-direction: column;
    min-height: 360px;
  }
  .stamp {
    align-self: flex-end;
    width: 104px;
    height: 124px;
    padding: 6px;
    background: radial-gradient(circle, transparent 3px, var(--accent) 3.5px) -6px -6px / 12px 12px;
    transform: rotate(3deg);
  }
  .stamp div {
    height: 100%;
    background: var(--accent);
    display: grid;
    place-items: center;
    align-content: center;
    box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.7);
  }
  .stamp b {
    font: 400 46px/1 var(--display);
  }
  .stamp small {
    font-size: 12px;
    font-weight: 600;
  }
  .postmark {
    position: absolute;
    top: clamp(48px, 6vw, 64px);
    right: clamp(96px, 11vw, 130px);
    width: 96px;
    height: 96px;
    border-radius: 50%;
    border: 2px solid rgba(91, 75, 219, 0.55);
    display: grid;
    place-items: center;
    transform: rotate(-14deg);
    color: rgba(91, 75, 219, 0.85);
    font: 400 15px/1 var(--display);
    box-shadow: inset 0 0 0 6px #fff, inset 0 0 0 7px rgba(91, 75, 219, 0.4);
  }
  .lines {
    margin-top: auto;
    display: grid;
    gap: 6px;
  }
  .lines p {
    display: grid;
    grid-template-columns: 3em minmax(0, 1fr);
    align-items: end;
    gap: 10px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--line-strong);
    min-height: 48px;
  }
  .lines span,
  .lines label {
    font-size: 14px;
    color: var(--muted);
  }
  .lines strong {
    font: 400 24px/1.2 var(--display);
  }
  .lines .mail {
    font-size: 19px;
    overflow-wrap: anywhere;
  }
  .lines input {
    border: 0;
    padding: 0;
    font-size: 17px;
    background: transparent;
    width: 100%;
  }
  .lines p:focus-within {
    border-bottom-color: var(--accent);
  }
  .send-row {
    margin-top: 28px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 20px;
  }
  .hint {
    font-size: 14px;
    color: var(--muted);
  }
  .follow-row {
    padding-block: clamp(56px, 7vw, 96px);
  }

  @media (max-width: 960px) {
    .contact {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 640px) {
    .postcard {
      grid-template-columns: minmax(0, 1fr);
      transform: none;
    }
    .address {
      order: -1;
      min-height: 0;
      border-bottom: 1px solid var(--line);
    }
    .stamp {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 76px;
      height: 92px;
    }
    .stamp b {
      font-size: 32px;
    }
    .postmark {
      top: 54px;
      right: 80px;
      width: 72px;
      height: 72px;
      font-size: 12px;
    }
    .lines {
      margin-top: 112px;
    }
    .message {
      border-right: 0;
    }
  }
</style>
