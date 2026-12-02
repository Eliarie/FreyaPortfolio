<script>
  import { profile, findProject } from '../lib/content.js';
  import Loop from '../lib/components/Loop.svelte';
  import ProjectCard from '../lib/components/ProjectCard.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';

  const now = ['curriculum', 'classbox', 'kinderatlas'].map(findProject);

  const skills = [
    { group: '教学与研究', items: ['课程设计', '儿童行为观察', '玩教具设计', '文献检索与综述', '量化研究（SPSS、STATA）', '用户研究'] },
    { group: '写作与表达', items: ['公众号与知乎长文', '小红书笔记', '研究底稿与论文写作', '剪映', '库乐队', 'Sketch'] },
    { group: '工具与开发', items: ['Claude 与 AI 协作', 'Cursor', 'VS Code', 'Svelte', 'Next.js', 'Node.js', 'Office'] },
  ];

  const education = [
    { time: '2025', title: '学前教育专业 本科', place: '北京师范大学', detail: 'GPA 3.5 / 4.0；普通话二级甲等；CET-4' },
  ];
</script>

<svelte:head>
  <title>关于 · 傅她</title>
  <meta name="description" content={profile.intro} />
</svelte:head>

<section class="wrap intro">
  <figure class="portrait">
    <img src="/assets/portrait.jpg" alt={`${profile.name}的照片`} width="720" height="1080" />
  </figure>
  <div class="text">
    <p class="role">{profile.role}</p>
    <h1>{profile.name}<span class="en">{profile.enName}</span></h1>
    <p class="motto">{profile.motto}</p>
    <div class="paras">
      {#each profile.about as p}<p>{p}</p>{/each}
    </div>
  </div>
</section>

<section class="band night" aria-labelledby="how-title">
  <div class="wrap how">
    <h2 id="how-title">我怎么工作</h2>
    <Loop dark />
  </div>
</section>

<section class="wrap band" aria-labelledby="now-title">
  <h2 id="now-title">现在在做</h2>
  <div class="now">
    {#each now as project}
      <ProjectCard {project} compact />
    {/each}
  </div>
</section>

<section class="band sage" aria-labelledby="skills-title">
  <div class="wrap two">
    <div>
      <h2 id="skills-title">会做的事</h2>
      <div class="skills">
        {#each skills as s}
          <div>
            <h3>{s.group}</h3>
            <ul class="chips">{#each s.items as item}<li>{item}</li>{/each}</ul>
          </div>
        {/each}
      </div>
    </div>
    <div>
      <h2>教育背景</h2>
      {#each education as e}
        <div class="edu">
          <span class="edu-time">{e.time}</span>
          <div>
            <h3>{e.title}</h3>
            <p>{e.place}</p>
            <p class="edu-detail">{e.detail}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<SiteFooter />

<style>
  .intro {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
    gap: 32px clamp(32px, 6vw, 88px);
    align-items: center;
    padding-block: clamp(40px, 6vw, 88px);
  }
  .portrait {
    margin: 0;
    position: relative;
    max-width: 380px;
  }
  .portrait::before {
    content: '';
    position: absolute;
    inset: 18px -18px -18px 18px;
    background: var(--accent);
    z-index: -1;
  }
  .portrait img {
    width: 100%;
    height: auto;
    aspect-ratio: 2 / 3;
    object-fit: cover;
  }
  .role {
    color: var(--accent-ink);
    font-weight: 600;
  }
  h1 {
    margin-top: 8px;
    display: flex;
    align-items: baseline;
    gap: 16px;
    flex-wrap: wrap;
  }
  .en {
    font: 400 clamp(20px, 2vw, 26px) / 1 Georgia, serif;
    color: var(--muted);
    letter-spacing: 0;
  }
  .motto {
    margin-top: 16px;
    font-family: var(--serif);
    font-size: clamp(18px, 1.8vw, 22px);
    line-height: 1.6;
  }
  .paras {
    margin-top: 24px;
    display: grid;
    gap: 14px;
    max-width: 38em;
    color: #3b4043;
  }
  .how {
    display: grid;
    gap: 40px;
  }
  .now {
    margin-top: 32px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
  }
  .two {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
    gap: 48px 72px;
  }
  .skills {
    margin-top: 24px;
    display: grid;
    gap: 22px;
  }
  .skills h3 {
    font-size: 17px;
    margin-bottom: 10px;
  }
  .skills .chips li {
    border-color: rgba(32, 35, 38, 0.28);
    color: var(--ink);
    background: rgba(255, 255, 255, 0.35);
  }
  .edu {
    margin-top: 24px;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 16px;
    border-top: 1px solid rgba(32, 35, 38, 0.3);
    padding-top: 16px;
  }
  .edu-time {
    font: 700 22px/1.3 var(--serif);
    color: var(--accent-ink);
  }
  .edu p {
    margin-top: 4px;
  }
  .edu-detail {
    font-size: 14px;
    color: #3d4246;
  }
  @media (max-width: 860px) {
    .now {
      grid-template-columns: minmax(0, 1fr);
    }
    .two {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 680px) {
    .intro {
      grid-template-columns: minmax(0, 1fr);
    }
    .portrait {
      max-width: 240px;
    }
  }
</style>
