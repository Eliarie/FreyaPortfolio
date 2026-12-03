<script>
  import { loop } from '../content.js';
  export let dark = false;

  const tones = ['orange', 'sky', 'sun', 'violet'];
  const tilts = [-2, 1.5, -1, 2];
</script>

<div class="loop-wrap" class:dark>
  <ol class="loop" aria-label="我的工作循环">
    {#each loop as step, i}
      <li class={`card ${tones[i % tones.length]}`} style={`--r:${tilts[i % tilts.length]}deg`}>
        <span class="num" aria-hidden="true">{i + 1}</span>
        <strong>{step.label}</strong>
        <span class="text">{step.text}</span>
      </li>
    {/each}
  </ol>
  <div class="back" aria-hidden="true">
    <svg viewBox="0 0 100 20" preserveAspectRatio="none">
      <path d="M96 2 C96 16, 90 17, 50 17 S4 16, 4 4" />
    </svg>
    <span>↺ 再带回新的问题</span>
  </div>
</div>

<style>
  .loop {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(14px, 2vw, 28px);
  }
  .card {
    --c: var(--grey-paper);
    --t: var(--ink);
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 20px 20px 24px;
    border-radius: 14px;
    background: var(--c);
    color: var(--t);
    transform: rotate(var(--r));
    box-shadow: var(--paper-shadow);
    transition: transform 0.25s;
  }
  .card:hover {
    transform: rotate(0deg) translateY(-4px);
  }
  .card:not(:last-child)::after {
    content: '→';
    position: absolute;
    right: calc(-1 * clamp(14px, 2vw, 28px) / 2 - 9px);
    top: 26px;
    width: 18px;
    text-align: center;
    font-weight: 700;
    color: var(--ink);
    z-index: 1;
  }
  .orange { --c: var(--accent); }
  .sky { --c: var(--sky); }
  .sun { --c: var(--sun); }
  .violet { --c: var(--violet); --t: #fff; }
  .num {
    font: 400 52px/1 var(--display);
  }
  strong {
    font: 400 24px/1.2 var(--display);
    margin-top: 6px;
  }
  .text {
    font-size: 15px;
    line-height: 1.65;
    opacity: 0.88;
  }
  .back {
    position: relative;
    height: 44px;
    margin: 4px 6% 0;
  }
  .back svg {
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .back path {
    fill: none;
    stroke: var(--accent);
    stroke-width: 2;
    stroke-dasharray: 6 6;
    vector-effect: non-scaling-stroke;
  }
  .back span {
    position: absolute;
    left: 50%;
    bottom: -4px;
    transform: translateX(-50%);
    background: var(--bg);
    padding: 0 12px;
    font-size: 14px;
    font-weight: 600;
    color: var(--accent-ink);
    white-space: nowrap;
  }
  .dark .back span {
    background: var(--night);
    color: #ffb08f;
  }
  @media (max-width: 860px) {
    .loop {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .card:nth-child(2)::after {
      content: none;
    }
  }
  @media (max-width: 520px) {
    .loop {
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }
    .card::after {
      content: none !important;
    }
    .card {
      display: grid;
      grid-template-columns: 44px minmax(0, 1fr);
      column-gap: 12px;
      padding: 16px 18px;
    }
    .num {
      grid-row: span 2;
      font-size: 44px;
    }
    strong {
      margin-top: 0;
    }
    .back {
      height: auto;
      margin: 12px 0 0;
    }
    .back svg {
      display: none;
    }
    .back span {
      position: static;
      transform: none;
      padding: 0;
      background: none;
    }
  }
</style>
