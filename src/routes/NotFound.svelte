<script>
  import { Link } from 'svelte-routing';
  import SiteFooter from '../lib/components/SiteFooter.svelte';
</script>

<svelte:head>
  <title>没有找到这一页 · 傅她</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap band missing">
  <h1>这一页还没有长出来。</h1>
  <p class="lead">链接可能改过了。可以从这里继续：</p>
  <div class="links">
    <Link to="/" class="arrow-link">首页</Link>
    <Link to="/work" class="arrow-link">作品</Link>
    <Link to="/writing" class="arrow-link">文章</Link>
  </div>
</section>
<SiteFooter />

<style>
  .missing {
    min-height: 60vh;
    display: grid;
    align-content: center;
    gap: 20px;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 28px;
  }
</style>
