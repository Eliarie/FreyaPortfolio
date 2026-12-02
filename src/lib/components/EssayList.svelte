<script>
  /** @type {Array<{date:string, tag:string, title:string, digest:string}>} */
  export let items = [];
  export let showDigest = true;
  export let showTag = true;

  const fmt = (d) => d.slice(5).replace('-', '.');
</script>

<ol class="essays">
  {#each items as e (e.title)}
    <li>
      <time datetime={e.date}>{fmt(e.date)}</time>
      <div class="body">
        <h3>{e.title}</h3>
        {#if showDigest}<p>{e.digest}</p>{/if}
      </div>
      {#if showTag}<span class="tag">{e.tag}</span>{/if}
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
    grid-template-columns: 4.2em minmax(0, 1fr) auto;
    gap: 6px 24px;
    padding: 18px 0;
    border-top: 1px solid var(--line);
    align-items: baseline;
  }
  li:last-child {
    border-bottom: 1px solid var(--line);
  }
  time {
    font-variant-numeric: tabular-nums;
    color: var(--muted);
    font-size: 14px;
    white-space: nowrap;
  }
  h3 {
    font-size: 19px;
    line-height: 1.45;
  }
  p {
    margin-top: 6px;
    color: var(--muted);
    font-size: 15px;
    max-width: 44em;
  }
  .tag {
    font-size: 13px;
    color: var(--accent-ink);
    white-space: nowrap;
  }
  @media (max-width: 600px) {
    li {
      grid-template-columns: minmax(0, 1fr) auto;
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
