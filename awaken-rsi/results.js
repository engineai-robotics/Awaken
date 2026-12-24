import {leaderboardMarkup, mountLeaderboard} from './leaderboard.js?v=19';
import {RESULT_DATA as DATA} from './results-data.js?v=20';
import {mountPaperCharts} from './paper-charts.js';

const format = (value, places = 2) => Number(value).toLocaleString('en-US', {minimumFractionDigits: places, maximumFractionDigits: places});
const heading = title => `<header class="rs-heading"><h3 class="rs-label">${title}</h3></header>`;
const shortNames={'tic-tac-toe':'井字棋','five-block-stacking':'堆叠五块<br>积木','tower-of-hanoi':'汉诺塔','towel-folding':'折叠毛巾','push-t':'推移 T 形块','block-sorting':'积木分拣','block-storage':'积木收纳','ethernet-insertion':'插入网线<sup>*</sup>'};
function acquisition() {
  const metrics=[
    {key:'success',title:'成功率',unit:'%',max:100,ticks:[0,25,50,75,100],color:'#ea5405',text:'在 7 项无需在线智能体即可执行的任务中，<strong>开发期间记录的成功率为 91.67%–100%</strong>。该指标汇总多个程序版本的尝试，衡量整个开发过程。'},
    {key:'hours',title:'探索时间（小时）',unit:'小时',max:50,ticks:[0,10,20,30,40,50],color:'#5b7f9f',text:'首次完整成功所需时间约为 <strong>1.5 至 45 小时</strong>。不同任务的探索成本差异明显，其中推移 T 形块耗时最长。'},
    {key:'seconds',title:'执行时间（秒）',unit:'秒',max:1200,ticks:[0,300,600,900,1200],color:'#a67538',text:'习得的程序通过<strong>实时感知和控制</strong>执行，无需在运行时调用语言模型。柱状图展示成功试验的耗时中位数，井字棋、堆叠积木和汉诺塔的耗时包含复位。'}
  ];
  return `<article class="rs-story rs-acquisition" id="result-acquisition">
    ${heading('真机表现')}
    <div data-performance-slot></div>
    <div class="rs-metrics" id="real-world-charts">${metrics.map(metric=>`<figure class="rs-bar-chart" style="--bar-color:${metric.color}" aria-label="${metric.title}">
      <figcaption><h4>${metric.title}</h4>${metric.key==='seconds'?'<p class="rs-agent-time-note">涉及在线智能体的方法可能耗时超过 10 倍。 <a href="https://arxiv.org/pdf/2611.06768#page=16" target="_blank" rel="noopener">参见论文第 4.8 节。</a></p>':''}</figcaption>
      <div class="rs-vertical-chart">${metric.key==='success'?'<span class="rs-axis-unit">%</span>':''}
        <div class="rs-gridlines" aria-hidden="true">${metric.ticks.map(value=>`<div style="bottom:${value/metric.max*100}%"><span>${value.toLocaleString('en-US')}</span></div>`).join('')}</div>
        <div class="rs-columns">${DATA.tasks.map((task,i)=>`<div class="rs-column" data-task="${task.id}" style="--bar-size:${task[metric.key]/metric.max*100}%;--delay:${i*75}ms" aria-label="${task.name}: ${task[metric.key]} ${metric.unit}"><div class="rs-column-plot"><strong>${metric.key==='hours'?'~':''}${metric.key==='hours'?task.hours:format(task[metric.key])}</strong><i></i></div><span class="rs-column-name">${shortNames[task.id]}</span></div>`).join('')}</div>
      </div>
      <p class="rs-result-copy">${metric.text}</p><p class="rs-task-footnote">* 插入网线使用在线智能体辅助。${metric.key==='hours'?' 此前 240 小时的无在线智能体探索未能成功，随后额外探索约 15 小时。':''}</p>
    </figure>`).join('')}</div>
  </article>`;
}

function improvement() {
  return `<article class="rs-story rs-improvement" id="result-improvement">
    ${heading('持续改进')}
    <div class="rs-paper-charts">
      <figure class="rs-animated-figure" data-chart-src="assets/improvement-stacking-animated.svg?v=3"><img src="assets/improvement-stacking.webp?v=3" width="846" height="1578" decoding="async" alt="堆叠五块积木: 33 个程序版本的成功率和执行时间。" loading="lazy"></figure>
      <figure class="rs-animated-figure" data-chart-src="assets/improvement-tic-animated.svg?v=3"><img src="assets/improvement-tic-tac-toe.webp?v=3" width="846" height="1578" decoding="async" alt="井字棋: 9 个程序版本的成功率和执行时间。" loading="lazy"></figure>
      <figure class="rs-animated-figure" data-chart-src="assets/improvement-hanoi-animated.svg?v=3"><img src="assets/improvement-hanoi.webp?v=3" width="846" height="1578" decoding="async" alt="汉诺塔: 7 个程序版本的成功率和执行时间。" loading="lazy"></figure>
    </div>
    <p class="rs-result-copy"><strong>首次成功后，程序仍能继续改进</strong>。积木堆叠的周期从 285.3 秒缩短至 156.0 秒。调整动作策略后，井字棋和汉诺塔也更快完成。部分迭代出现性能回退，因此需要同时评估速度和可靠性。</p>
  </article>`;
}

function benchmark() {
  return `<article class="rs-story rs-benchmark" id="result-benchmark">
    ${heading('RoboDojo 评测表现')}
    ${leaderboardMarkup()}
    <p class="rs-result-copy">在 42 项任务（54 种配置、2,100 次试验）上，固定程序无需在评测期间调用语言模型，即可取得 <strong>84.42% 的成功率和 88.53 分</strong>。这是在开发用随机种子下的结果。同一批程序在留出的随机种子 2 上取得 <strong>80.73% 的成功率和 85.36 分</strong>。对比数据来自分别报告的评测，五类能力等权统计。</p>
  </article>`;
}

function findings(){
 const findings=[
  ['额外引入评审智能体会显著拖慢探索，且未改善结果。', '4.4', 11],
  ['将研究调研和真机探索分配给不同的智能体。', '4.4', 12],
  ['基于图像的反馈最有利于探索和自我改进。', '4.5', 13],
  ['明确的数值要求带来的泛化收益最大。', '4.6', 13],
  ['已有任务的经验能正向迁移到新任务。', '4.7', 14]
 ];
 return `<article class="rs-story rs-findings" id="other-findings">${heading('进一步发现')}<div class="rs-finding-grid">${findings.map(([copy,section,page])=>`<article class="rs-finding-card"><p>${copy} <a href="https://arxiv.org/pdf/2611.06768#page=${page}" target="_blank" rel="noopener">参见论文第 ${section} 节。</a></p></article>`).join('')}</div></article>`;
}

export function mountResults(root) {
  if (!root) return () => {};
  root.resultsDestroy?.();
  root.className = 'rs-root';
  // Keep the initial HTML anchor node when enhancing the results.
  const performance = root.querySelector('#performance');
  root.innerHTML = acquisition() + improvement() + benchmark() + findings();
  if (performance) root.querySelector('[data-performance-slot]').append(performance);
  const abort = new AbortController();
  const destroyCharts = mountPaperCharts(root.querySelector('.rs-paper-charts'));
  const destroyLeaderboard = mountLeaderboard(root.querySelector('.lb-panel'));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('rs-visible'); observer.unobserve(entry.target); }
  }), {threshold: .12});
  root.querySelectorAll('.rs-story').forEach(item => observer.observe(item));
  const metricCharts = root.querySelectorAll('.rs-bar-chart');
  const chartObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('bars-visible');chartObserver.unobserve(entry.target);}
  }),{threshold:.35});
  metricCharts.forEach(chart=>chartObserver.observe(chart));
  const destroy = () => { abort.abort(); observer.disconnect(); chartObserver.disconnect(); destroyCharts(); destroyLeaderboard(); delete root.resultsDestroy; };
  root.resultsDestroy = destroy;
  return destroy;
}
