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
    { time: '2025', title: '学前教育专业 本科', place: '北京师范大学 · 公费师范生', detail: '普通话二级甲等；CET-4' },
  ];
</script>

<svelte:head>
  <title>关于 · 傅她</title>
  <meta name="description" content={profile.intro} />
</svelte:head>

<section class="wrap intro">
  <figure class="portrait">
    <figcaption>{profile.name} · {profile.enName}</figcaption>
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

<section class="wrap band how" aria-labelledby="how-title">
  <h2 id="how-title">我怎么工作</h2>
  <Loop />
</section>

<section class="wrap band now-band" aria-labelledby="now-title">
  <h2 id="now-title">现在在做</h2>
  <div class="now">
    {#each now as project, i}
      <ProjectCard {project} tone={['orange', 'sky', 'violet'][i]} compact />
    {/each}
  </div>
</section>

<section class="band sage" aria-labelledby="skills-title">
  <div class="wrap two">
    <div>
      <h2 id="skills-title">会做的事</h2>
      <div class="skills">
        {#each skills as s, gi}
          <div>
            <h3>{s.group}</h3>
            <ul class="skill-tags">{#each s.items as item, ii}<li class={`tag ${['orange', 'white', 'sun'][gi]}`} style={`--r:${[-2, 1.5, -1, 2.5, -1.5, 1][ii % 6]}deg`}>{item}</li>{/each}</ul>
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
    gap: 40px clamp(32px, 6vw, 88px);
    align-items: center;
    padding-block: clamp(48px, 6vw, 96px);
  }
  .portrait {
    margin: 0 auto;
    position: relative;
    max-width: 360px;
    width: 100%;
    display: flex;
    flex-direction: column-reverse;
    background: #fff;
    padding: 14px 14px 0;
    box-shadow: 0 0 0 1px var(--line), var(--paper-shadow);
    transform: rotate(-3deg);
  }
  .portrait::before {
    content: '';
    position: absolute;
    top: -16px;
    left: 50%;
    width: 120px;
    height: 32px;
    background: rgba(255, 226, 122, 0.85);
    transform: translateX(-50%) rotate(4deg);
  }
  .portrait img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: center 20%;
  }
  .portrait figcaption {
    padding: 12px 4px 16px;
    text-align: center;
    font: 400 22px/1.2 var(--display);
  }
  .role {
    display: inline-block;
    padding: 2px 14px;
    border-radius: 10px;
    background: var(--sun);
    font-weight: 600;
    transform: rotate(-2deg);
  }
  h1 {
    margin-top: 14px;
    display: flex;
    align-items: baseline;
    gap: 18px;
    flex-wrap: wrap;
    font-size: clamp(64px, 8vw, 112px);
    line-height: 1;
  }
  .en {
    font: 400 clamp(26px, 2.6vw, 36px) / 1 var(--display);
    color: var(--accent-ink);
  }
  .motto {
    margin-top: 18px;
    font: 400 clamp(21px, 2vw, 26px) / 1.5 var(--display);
  }
  .paras {
    margin-top: 24px;
    display: grid;
    gap: 14px;
    max-width: 38em;
    color: #3a3946;
  }
  .how {
    display: grid;
    gap: 40px;
    padding-top: 0;
  }
  .now-band {
    padding-top: 0;
  }
  .now {
    margin-top: 32px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(18px, 2.4vw, 32px);
  }
  .two {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
    gap: 48px 72px;
  }
  .skills {
    margin-top: 24px;
    display: grid;
    gap: 26px;
  }
  .skills h3 {
    font-size: 22px;
    margin-bottom: 12px;
  }
  .skill-tags {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px 10px;
  }
  .skill-tags .tag {
    font-size: 15px;
  }
  .skill-tags .tag.white {
    --t: var(--ink);
  }
  .edu {
    margin-top: 24px;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 18px;
    background: #fff;
    border-radius: 14px;
    padding: 20px 22px;
    box-shadow: var(--paper-shadow);
  }
  .edu-time {
    font: 400 40px/1 var(--display);
    color: var(--accent-ink);
  }
  .edu h3 {
    font-size: 24px;
  }
  .edu p {
    margin-top: 4px;
  }
  .edu-detail {
    font-size: 14px;
    color: var(--muted);
  }
  @media (max-width: 860px) {
    .now,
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
