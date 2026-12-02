<script>
  import { loop } from '../content.js';
  export let dark = false;
</script>

<ol class="loop" class:dark aria-label="我的工作循环">
  {#each loop as step, i}
    <li>
      <span class="dot" aria-hidden="true">{i + 1}</span>
      <strong>{step.label}</strong>
      <span class="text">{step.text}</span>
    </li>
  {/each}
  <li class="back" aria-hidden="true"><span>再带回新的问题</span></li>
</ol>

<style>
  .loop {
    --c: var(--ink);
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    position: relative;
  }
  .loop::before {
    content: '';
    position: absolute;
    left: 18px;
    right: 0;
    top: 18px;
    height: 2px;
    background: var(--c);
  }
  li {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-right: 18px;
  }
  .dot {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--bg);
    border: 2px solid var(--c);
    font: 700 15px/1 Georgia, serif;
    margin-bottom: 10px;
    position: relative;
  }
  li:first-child .dot {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }
  strong {
    font-family: var(--serif);
    font-size: 19px;
  }
  .text {
    font-size: 14px;
    color: var(--muted);
  }
  .back {
    grid-column: 1 / -1;
    margin-top: 22px;
    padding: 0;
    border-bottom: 2px dashed var(--accent);
    border-left: 2px dashed var(--accent);
    border-right: 2px dashed var(--accent);
    height: 26px;
    margin-inline: 18px;
  }
  .back span {
    position: absolute;
    left: 50%;
    bottom: -12px;
    transform: translateX(-50%);
    background: var(--bg);
    padding: 0 10px;
    font-size: 13px;
    color: var(--accent-ink);
    white-space: nowrap;
  }
  .dark {
    --c: var(--bg);
  }
  .dark .dot,
  .dark .back span {
    background: var(--night);
  }
  .dark .text {
    color: #b9bcb8;
  }
  .dark .back span {
    color: #ff9a7a;
  }
  @media (max-width: 700px) {
    .loop {
      grid-template-columns: minmax(0, 1fr);
      gap: 18px;
    }
    .loop::before {
      left: 18px;
      right: auto;
      top: 18px;
      bottom: 40px;
      width: 2px;
      height: auto;
    }
    li {
      display: grid;
      grid-template-columns: 38px minmax(0, 1fr);
      column-gap: 14px;
      row-gap: 2px;
      padding-right: 0;
    }
    .dot {
      grid-row: span 2;
      margin-bottom: 0;
    }
    .back {
      margin-top: 4px;
      height: auto;
      border: 0;
      padding-left: 52px;
    }
    .back span {
      position: static;
      transform: none;
      padding: 0;
      background: none;
    }
    .back span::before {
      content: '↺ ';
    }
  }
</style>
