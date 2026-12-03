<script>
  /** @type {Array<{date:string, tag:string, title:string, digest:string}>} */
  export let items = [];
  export let showDigest = true;
  export let showTag = true;

  const fmt = (d) => d.slice(5).replace('-', '.');
  const tagTone = {
    '带班现场': 'orange',
    '动作与游戏': 'sun',
    'AI 与老师': 'violet',
    '研究方法': 'sky',
    '读研究': 'sky',
    '家园沟通': 'sun',
  };
</script>

<ol class="essays">
  {#each items as e (e.title)}
    <li>
      <time datetime={e.date}>{fmt(e.date)}</time>
      <div class="body">
        <h3>{e.title}</h3>
        {#if showDigest}<p>{e.digest}</p>{/if}
      </div>
      {#if showTag}<span class={`tag ${tagTone[e.tag] || ''}`}>{e.tag}</span>{/if}
    </li>
  {/each}
</ol>

<style>
  .essays {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    display: grid;
    grid-template-columns: 3.6em minmax(0, 1fr) auto;
    gap: 6px 28px;
    padding: 22px 0;
    border-top: 1px solid var(--line);
    align-items: baseline;
  }
  li:last-child {
    border-bottom: 1px solid var(--line);
  }
  time {
    font: 400 22px/1 var(--display);
    color: var(--muted);
    white-space: nowrap;
  }
  h3 {
    font-family: var(--sans);
    font-weight: 700;
    font-size: 19px;
    line-height: 1.5;
  }
  p {
    margin-top: 6px;
    color: var(--muted);
    font-size: 15px;
    max-width: 44em;
  }
  .tag {
    font-size: 13px;
    box-shadow: none;
  }
  @media (max-width: 600px) {
    li {
      grid-template-columns: minmax(0, 1fr) auto;
      padding: 18px 0;
    }
    time {
      grid-row: 1;
    }
    .tag {
      grid-row: 1;
      grid-column: 2;
    }
    .body {
      grid-column: 1 / -1;
    }
  }
</style>
