<script>
  import { profile } from '../lib/content.js';
  import SiteFooter from '../lib/components/SiteFooter.svelte';
  import FollowCard from '../lib/components/FollowCard.svelte';

  const topics = ['一起讨论带班问题', '工具使用反馈', '合作与邀请', '其他'];
  let name = '';
  let topic = topics[0];
  let message = '';
  let copied = false;

  $: mailto =
    `mailto:${profile.email}?subject=${encodeURIComponent(`【${topic}】来自${name || '网站访客'}`)}` +
    `&body=${encodeURIComponent(message)}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

<svelte:head>
  <title>联系 · 傅她</title>
</svelte:head>

<section class="wrap contact">
  <div class="info">
    <h1>联系我</h1>
    <p class="lead">带班里遇到的问题、对工具的意见、合作邀请，都可以写信给我。我通常在一周内回复。</p>

    <div class="email">
      <span class="label">邮箱</span>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button type="button" class="btn ghost small" on:click={copyEmail}>{copied ? '已复制' : '复制邮箱'}</button>
    </div>

    <dl class="channels">
      {#each profile.channels as c}
        <div>
          <dt>{c.label}</dt>
          <dd><strong>{c.value}</strong><span>{c.note}</span></dd>
        </div>
      {/each}
    </dl>
    <div class="contact-follow"><FollowCard /></div>
  </div>

  <form class="compose" on:submit|preventDefault={() => (window.location.href = mailto)}>
    <h2>写一封信</h2>
    <label for="c-name">怎么称呼你</label>
    <input id="c-name" type="text" bind:value={name} autocomplete="name" placeholder="比如：李老师" />

    <label for="c-topic">想聊什么</label>
    <select id="c-topic" bind:value={topic}>
      {#each topics as t}<option>{t}</option>{/each}
    </select>

    <label for="c-message">内容</label>
    <textarea id="c-message" rows="6" bind:value={message} required placeholder="孩子的年龄、发生了什么、你已经试过什么，写得越具体越好聊。"></textarea>

    <button type="submit" class="btn">用邮件应用发送</button>
    <p class="hint">点击后会打开你的邮件应用，内容已经填好，确认后发送即可。</p>
  </form>
</section>

<SiteFooter />

<style>
  .contact {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 48px clamp(32px, 6vw, 96px);
    padding-block: clamp(48px, 7vw, 96px);
    align-items: start;
  }
  .lead {
    margin-top: 18px;
  }
  .email {
    margin-top: 36px;
    padding-top: 16px;
    border-top: 2px solid var(--ink);
    display: grid;
    gap: 10px;
    justify-items: start;
  }
  .email a {
    font: 700 clamp(24px, 3vw, 34px) / 1.2 var(--serif);
    text-decoration: none;
    border-bottom: 2px solid var(--accent);
    overflow-wrap: anywhere;
  }
  .small {
    min-height: 40px;
    font-size: 14px;
    padding: 0 16px;
  }
  .channels {
    margin: 32px 0 0;
  }
  .channels div {
    display: grid;
    grid-template-columns: 5em minmax(0, 1fr);
    gap: 12px;
    padding: 14px 0;
    border-top: 1px solid var(--line);
  }
  dt {
    color: var(--muted);
    font-size: 14px;
  }
  dd {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: baseline;
  }
  dd span {
    font-size: 14px;
    color: var(--muted);
  }
  .contact-follow {
    margin-top: 28px;
  }
  .compose {
    background: var(--paper);
    border: 1px solid var(--line);
    padding: clamp(22px, 3vw, 36px);
    display: grid;
    gap: 8px;
  }
  .compose h2 {
    font-size: 26px;
    margin-bottom: 10px;
  }
  label {
    font-size: 14px;
    font-weight: 600;
    margin-top: 10px;
  }
  input,
  select,
  textarea {
    width: 100%;
    font-size: 16px;
    padding: 11px 12px;
    border: 1px solid var(--line-strong);
    background: #fff;
    border-radius: 0;
  }
  textarea {
    resize: vertical;
    line-height: 1.6;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid var(--accent);
    outline-offset: 0;
    border-color: transparent;
  }
  .compose .btn {
    margin-top: 18px;
    justify-self: start;
  }
  .hint {
    font-size: 13px;
    color: var(--muted);
  }
  @media (max-width: 800px) {
    .contact {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
