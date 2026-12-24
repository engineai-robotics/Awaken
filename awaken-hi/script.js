const TASKS = [
  {id:'t2', pi:60, gr:40, hi:100,
    enAlt:'Black-item pickup: approach the cart, reach and grasp, then lift and hold.',
    zhAlt:'抓取黑色物料：走近推车，伸手抓取物料，随后提起并保持抓握。'},
  {id:'t3', pi:50, gr:70, hi:100,
    enAlt:'The robot turns with the black material, places it on the middle shelf, and turns back.',
    zhAlt:'机器人手持黑色物料转身，将其放到中层货架上，然后转回。'},
  {id:'t4', pi:60, gr:60, hi:90,
    enAlt:'White-item pickup: reach, grasp, and lift the white item from the cart.',
    zhAlt:'抓取白色物料：伸手从推车上抓取并提起白色物料。'},
  {id:'t5', pi:60, gr:80, hi:100,
    enAlt:'The robot turns with the white material, places it on the upper shelf, and turns back.',
    zhAlt:'机器人手持白色物料转身，将其放到上层货架上，然后转回。'},
  {id:'t6', pi:40, gr:30, hi:80,
    enAlt:'The robot picks up a cup and a toy car and sorts them into separate bins.',
    zhAlt:'机器人拿起杯子和玩具车，并将它们分别放入不同的收纳筐。'},
  {id:'t7', pi:80, gr:80, hi:100,
    enAlt:'Garment hanging: pick up a garment, turn to the rack, and hang it.',
    zhAlt:'悬挂衣物：拿起一件衣物，转向衣架并将其挂起。'},
  {id:'t8', pi:50, gr:40, hi:90,
    enAlt:'The robot opens the wardrobe, crouches to lift the laundry basket, and sets it on the floor.',
    zhAlt:'机器人打开衣柜，蹲下提起洗衣篮，并将其放在地面上。'}
];

const taskTabs = [...document.querySelectorAll('#pills button')];
let selected = taskTabs.find(tab => tab.getAttribute('aria-selected') === 'true').dataset.task;

const storyList = document.getElementById('story-list');
const overviewBenches = [...document.querySelectorAll('.benches .bench[data-tasks]')];
const taskPanel = document.getElementById('task-panel');
const taskChart = document.getElementById('bench-task');
const taskChartTitle = document.getElementById('bench-task-title');

function taskById(id) { return TASKS.find(task => task.id === id); }
function taskLabel(id) { return taskTabs.find(tab => tab.dataset.task === id).textContent; }

function setBenchScore(bar, percent) {
  const label = `${bar.querySelector('small').textContent} ${percent}`;
  bar.style.setProperty('--h', percent);
  bar.dataset.score = percent;
  bar.setAttribute('aria-label', label);
  bar.title = label;
  return label;
}

function renderTaskChart() {
  const task = taskById(selected);
  taskPanel.setAttribute('aria-labelledby', `task-tab-${selected}`);
  taskChartTitle.textContent = taskLabel(selected);
  const scoreLabels = taskChart.querySelectorAll('.bench-scores b');
  taskChart.querySelectorAll('.bench-bar').forEach((bar, index) => {
    const percent = `${task[bar.dataset.model]}%`;
    scoreLabels[index].textContent = setBenchScore(bar, percent);
  });
}

const oodToggle = document.getElementById('ood-toggle');
const oodDetails = document.getElementById('ood-details');
// Table 3 has four placement rates and two separately scored object rates.
const oodRows = [...oodDetails.querySelectorAll('tbody tr')];
document.querySelectorAll('#bench-ood .bench-bar').forEach((bar, index) => {
  const total = oodRows.reduce((sum, row) => sum + parseFloat(row.cells[index + 1].textContent), 0);
  bar.setAttribute('role', 'img');
  setBenchScore(bar, `${(total / oodRows.length).toFixed(2)}%`);
});
oodToggle.addEventListener('click', () => {
  oodDetails.hidden = !oodDetails.hidden;
  oodToggle.setAttribute('aria-expanded', String(!oodDetails.hidden));
});

function renderTaskCarousel() {
  const current = TASKS.findIndex(task => task.id === selected);
  storyList.replaceChildren();

  for (const offset of [-2, -1, 0, 1, 2]) {
    const task = TASKS[(current + offset + TASKS.length) % TASKS.length];
    const isCurrent = offset === 0;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'story-card';
    card.dataset.task = task.id;
    card.dataset.offset = String(offset);
    card.setAttribute('aria-pressed', String(isCurrent));

    const picture = document.createElement('span');
    picture.className = 'story-frame';
    const poster = `media/task-demos/${task.id}.jpg`;
    const image = document.createElement('img');
    image.src = poster;
    image.alt = localize(task.enAlt, task.zhAlt);
    image.width = 416;
    image.height = 234;
    image.loading = 'lazy';
    if (isCurrent && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const demo = document.createElement('video');
      demo.muted = demo.defaultMuted = demo.playsInline = demo.loop = demo.autoplay = true;
      demo.poster = poster;
      demo.setAttribute('aria-label', image.alt);
      demo.style.cssText = 'width:100%;display:block;aspect-ratio:16/9;object-fit:cover';
      demo.addEventListener('error', () => demo.replaceWith(image), {once:true});
      demo.src = `media/task-demos/${task.id}.mp4`;
      picture.append(demo);
    } else {
      picture.append(image);
    }

    const label = document.createElement('b');
    label.className = 'story-label';
    label.textContent = taskLabel(task.id);
    card.append(picture, label);
    card.addEventListener('click', () => {
      if (task.id === selected) return;
      selectTask(task.id);
      taskTabs.find(tab => tab.dataset.task === task.id).focus({preventScroll: true});
    });
    storyList.append(card);
  }
}

function benchTasks(bench) {
  return (bench.dataset.tasks || '').split(/\s+/).filter(Boolean);
}

function selectTask(id, scroll) {
  selected = id;
  taskTabs.forEach(button => {
    const active = button.dataset.task === id;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  let group = [];
  overviewBenches.forEach(bench => {
    const tasks = benchTasks(bench);
    const on = tasks.includes(id);
    bench.classList.toggle('is-current', on);
    if (on) {
      group = tasks;
      bench.setAttribute('aria-current', 'true');
    } else {
      bench.removeAttribute('aria-current');
    }
  });
  taskTabs.forEach(button => {
    button.classList.toggle('in-group', group.includes(button.dataset.task));
  });
  renderTaskChart();
  renderTaskCarousel();
  if (scroll === 'keys') document.getElementById('task-keys').scrollIntoView({behavior:'smooth', block:'nearest'});
}

document.querySelectorAll('.bench:not(#ood)').forEach(bench => {
  bench.addEventListener('click', event => {
    const tasks = benchTasks(bench);
    if (tasks.length && !tasks.includes(selected)) selectTask(tasks[0], 'keys');
    else if (tasks.length) document.getElementById('task-keys').scrollIntoView({behavior:'smooth', block:'nearest'});
    const bar = event.target.closest('.bench-bar');
    if (!bar || !bench.contains(bar)) return;
    const plot = bar.closest('.bench-plot');
    const on = plot.classList.contains('is-on');
    document.querySelectorAll('.bench-plot.is-on').forEach(el => el.classList.remove('is-on'));
    if (!on) plot.classList.add('is-on');
  });
});

if ('IntersectionObserver' in window) {
  const benchReveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.25) continue;
      entry.target.classList.replace('is-awaiting-reveal', 'is-revealed');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.25});

  document.querySelectorAll('.bench-chart').forEach(chart => {
    chart.classList.add('is-awaiting-reveal');
    benchReveal.observe(chart);
  });
}

const mosaic = document.getElementById('ego-mosaic');
const rollout = document.getElementById('rollout-video');
const rolloutStage = document.querySelector('.rollout-stage');
const rolloutPlay = document.querySelector('.rollout-play');
const speedButtons = [...document.querySelectorAll('.rollout-speed button')];
const instructionSubtitle = document.querySelector('.rollout-subtitle');
const instructionText = document.getElementById('rollout-instruction-text');
const rolloutReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rolloutIntroEnd = 1.85;
const rolloutSubtitleReady = 2.2;
let rolloutIntroFrame = 0;
let instructionFade;
const inset = document.getElementById('rollout-inset-video');
const insetFrame = document.getElementById('rollout-inset');
const insetLabel = document.getElementById('rollout-inset-label');
// Exact prompt_schedule text from recorded simulation artifacts; sources in rollouts-1117/simulation-prompts.json.
const ROLLOUT_PHASES = {
  "household": [
    {
      "time": 0,
      "en": "Walk to the table and raise both hands.",
      "zh": "走到桌前，举起双手。",
      "promptId": "S1",
      "promptSource": "sort"
    },
    {
      "time": 11.25,
      "en": "Pick up the light pink cup with the left hand.",
      "zh": "用左手拿起浅粉色杯子。",
      "promptId": "S2",
      "promptSource": "sort"
    },
    {
      "time": 15.5,
      "en": "Pick up the green toy car with the right hand.",
      "zh": "用右手拿起绿色玩具车。",
      "promptId": "S3",
      "promptSource": "sort"
    },
    {
      "time": 21,
      "en": "Turn left to face the table where the baskets are.",
      "zh": "向左转，面向放有篮子的桌子。",
      "promptId": "S4",
      "promptSource": "sort"
    },
    {
      "time": 25.25,
      "en": "Put the cup into the pink basket and the toy car into the green basket.",
      "zh": "将杯子放入粉色篮子，将玩具车放入绿色篮子。",
      "promptId": "S5",
      "promptSource": "sort"
    },
    {
      "time": 31.5,
      "en": "Turn right to face the tabletop.",
      "zh": "向右转，面向桌面。",
      "promptId": "S6",
      "promptSource": "sort"
    },
    {
      "time": 37.5,
      "en": "Tidy up the clothes.",
      "zh": "整理衣物。",
      "promptId": "clothes",
      "promptSource": "user_requested_placeholder"
    },
    {
      "time": 62.5,
      "en": "Walk to the wardrobe",
      "zh": "走到衣柜前。",
      "promptId": "3-1",
      "promptSource": "wardrobe"
    },
    {
      "time": 71.5,
      "en": "Push the wardrobe door open to the left with the right hand",
      "zh": "用右手向左推开衣柜门。",
      "promptId": "3-2",
      "promptSource": "wardrobe"
    },
    {
      "time": 79,
      "en": "Squat and lift the laundry basket with the right hand",
      "zh": "蹲下，用右手提起洗衣篮。",
      "promptId": "3-3",
      "promptSource": "wardrobe"
    },
    {
      "time": 94.75,
      "en": "Step back and grab the other side of the laundry basket with the left hand",
      "zh": "向后退一步，用左手抓住洗衣篮的另一侧。",
      "promptId": "3-4",
      "promptSource": "wardrobe"
    },
    {
      "time": 105.5,
      "en": "Set the laundry basket on the floor to the right of the wardrobe",
      "zh": "将洗衣篮放在衣柜右侧的地面上。",
      "promptId": "3-5",
      "promptSource": "wardrobe"
    }
  ],
  "factory": [
    {
      "time": 0,
      "en": "Walk to the cart nearly",
      "zh": "走到推车旁。",
      "promptId": "S1",
      "promptSource": "factory"
    },
    {
      "time": 11.25,
      "en": "Pick a black item from the cart",
      "zh": "从推车上抓取一件黑色物品。",
      "promptId": "S2",
      "promptSource": "factory"
    },
    {
      "time": 22,
      "en": "Place the black item on the middle shelf",
      "zh": "将黑色物品放到中层货架上。",
      "promptId": "S3",
      "promptSource": "factory"
    },
    {
      "time": 34,
      "en": "Walk to the cart nearly",
      "zh": "走到推车旁。",
      "promptId": "S4",
      "promptSource": "factory"
    },
    {
      "time": 44.25,
      "en": "Pick a white item from the cart",
      "zh": "从推车上抓取一件白色物品。",
      "promptId": "S5",
      "promptSource": "factory"
    },
    {
      "time": 53,
      "en": "Place the white item on the upper shelf",
      "zh": "将白色物品放到上层货架上。",
      "promptId": "S6",
      "promptSource": "factory"
    }
  ]
};
let activeRollout = 'household';
function configureInset(button) {
  inset.pause();
  inset.muted=true;inset.playsInline=true;
  inset.removeAttribute('src');
  inset.load();
  const source=button.dataset.insetSrc;
  insetFrame.hidden=!source;
  if(!source){delete inset.dataset.src;return;}
  inset.dataset.src=source;
  inset.poster=button.dataset.insetPoster||'';
  insetLabel.textContent = localize(button.dataset.insetLabel, button.dataset.insetLabelZh) || '';
}
function syncInset(force=false) {
  if(insetFrame.hidden)return;
  if(!visibleEnough(rollout)||document.hidden){inset.pause();return;}
  if(!inset.getAttribute('src')&&(rollout.currentSrc||rollout.getAttribute('src'))){inset.preload='auto';inset.src=inset.dataset.src;inset.load();}
  if(inset.readyState<1)return;
  inset.playbackRate=rollout.playbackRate;
  const target=Math.min(rollout.currentTime,Math.max(0,inset.duration-1/30));
  const drift=Math.abs(inset.currentTime-target);
  if(drift > (force ? .015 : .08)){try{inset.currentTime=target;}catch(_){}}
  if(!rollout.paused&&!rollout.ended&&!rollout.seeking&&rollout.readyState>=3){
    if(inset.paused)inset.play().catch(()=>{});
  }
  else inset.pause();
}


const seekRange = document.getElementById('rollout-range');
const seekElapsed = document.getElementById('rollout-elapsed');
const seekDuration = document.getElementById('rollout-duration');
let scrubbing = false;
let scrubWasPlaying = false;
let scrubFrame = 0;
let holdPlaying = false;

function formatClock(seconds, round) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = round ? Math.round(seconds) : Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function paintSeek(seconds) {
  const duration = Number.isFinite(rollout.duration) ? rollout.duration : 0;
  const ratio = duration > 0 ? Math.min(1, Math.max(0, seconds / duration)) : 0;
  if (!scrubbing) seekRange.value = String(Math.round(ratio * 1000));
  seekRange.style.setProperty('--p', `${ratio * 100}%`);
  seekElapsed.textContent = formatClock(scrubbing ? (Number(seekRange.value) / 1000) * duration : seconds);
  seekDuration.textContent = duration ? formatClock(duration, true) : '0:00';
  seekRange.setAttribute('aria-valuetext', seekElapsed.textContent);
}

function timeFromRange() {
  const duration = Number.isFinite(rollout.duration) ? rollout.duration : 0;
  return (Number(seekRange.value) / 1000) * duration;
}

// Use the media clock so the opening follows playback, clip changes and seeks.
function paintRolloutIntro(time = rollout.currentTime) {
  const motion = !rolloutReducedMotion.matches;
  const introEnd = motion ? rolloutIntroEnd : 0.35;
  const fade = (start, end) => Math.min(1, Math.max(0, (time - start) / (end - start)));
  const titleOpacity = motion ? 1 - fade(1.0, introEnd) : Number(time < introEnd);
  const blackOpacity = motion ? 1 - fade(0.28, introEnd) : titleOpacity;
  const subtitleOpacity = motion ? fade(1.55, rolloutSubtitleReady) : 1 - titleOpacity;
  rolloutStage.classList.toggle('is-intro', time < introEnd);
  rolloutStage.style.setProperty('--rollout-title-opacity', titleOpacity);
  rolloutStage.style.setProperty('--rollout-black-opacity', blackOpacity);
  rolloutStage.style.setProperty('--rollout-subtitle-opacity', subtitleOpacity);
}

function syncRolloutIntro() {
  cancelAnimationFrame(rolloutIntroFrame);
  paintRolloutIntro();
  const end = rolloutReducedMotion.matches ? 0.35 : rolloutSubtitleReady;
  if (rollout.currentTime < end && !rollout.paused && !rollout.seeking && rollout.readyState >= 3) {
    rolloutIntroFrame = requestAnimationFrame(syncRolloutIntro);
  }
}

function syncRolloutLabel() {
  if (!rolloutPlay) return;
  const paused = rollout.paused;
  rolloutPlay.setAttribute('aria-label', paused ? localize('Play', '播放') : localize('Pause', '暂停'));
  updateCurrentInstruction(rollout.currentTime || 0);
}

function updateCurrentInstruction(time) {
  const sourceTime = time + Number(rollout.dataset.trimStart || 0);
  const phases = ROLLOUT_PHASES[activeRollout];
  let phase = phases[0];
  for (const candidate of phases) {
    if (candidate.time > sourceTime) break;
    phase = candidate;
  }
  if (!instructionText || !phase) return;
  const instruction = localize(phase.en, phase.zh);
  if (instructionText.textContent !== instruction) {
    instructionText.textContent = instruction;
    instructionFade?.cancel();
    if (!rolloutReducedMotion.matches && time >= rolloutSubtitleReady && !rollout.paused && !rollout.seeking) {
      instructionFade = instructionSubtitle.animate([{opacity: 0.5}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
    }
  }
}

function showRolloutPlayButton(error) {
  if (error.name !== 'AbortError') rolloutStage.classList.add('show-play-control');
}

function toggleRollout() {
  if (rollout.paused) {
    rollout._userPaused = false;
    ensureVideoSource(rollout);
    rollout.play().catch(showRolloutPlayButton);
  } else {
    rollout._userPaused = true;
    rolloutStage.classList.add('show-play-control');
    rollout.pause();
  }
}

function seekTo(time, resume) {
  const shouldPlay = resume !== false;
  updateCurrentInstruction(time);
  const play = () => {
    holdPlaying = false;
    paintSeek(Number.isFinite(rollout.currentTime) ? rollout.currentTime : time);
    if (!shouldPlay) {
      rollout.pause();
      rolloutStage.classList.remove('is-playing');
      syncRolloutLabel();
      return;
    }
    rollout.play().catch(() => rolloutStage.classList.remove('is-playing'));
  };
  if (shouldPlay) holdPlaying = true;
  const apply = () => {
    if (Math.abs(rollout.currentTime - time) < 0.25) {
      play();
      return;
    }
    const after = () => {
      rollout.removeEventListener('seeked', after);
      updateCurrentInstruction(rollout.currentTime);
      play();
    };
    rollout.addEventListener('seeked', after);
    rollout.pause();
    try {
      rollout.currentTime = time;
    } catch (error) {
      after();
    }
  };
  if (mediaCanSeek()) {
    apply();
    return;
  }
  const before = rollout.currentTime;
  try { rollout.currentTime = time; } catch (error) { /* not seekable yet */ }
  window.setTimeout(() => {
    if (Math.abs(rollout.currentTime - time) < 0.75) {
      updateCurrentInstruction(rollout.currentTime);
      play();
      return;
    }
    try { rollout.currentTime = before; } catch (error) { /* ignore */ }
    holdPlaying = false;
    makeSeekable(time);
  }, 350);
}

function mediaCanSeek() {
  try {
    return rollout.seekable && rollout.seekable.length > 0 && rollout.seekable.end(0) > 1;
  } catch (error) {
    return false;
  }
}

let seekableTask = null;
let seekTarget = 0;
let clipGen = 0;
function makeSeekable(time) {
  seekTarget = time;
  const gen = clipGen;
  const src = rollout.dataset.src;
  if (!seekableTask) {
    seekableTask = fetch(src)
      .then(response => response.blob())
      .then(blob => new Promise(resolve => {
        if (gen !== clipGen) {
          resolve();
          return;
        }
        const rate = rollout.playbackRate;
        const paused = rollout.paused;
        if (clipUrl) URL.revokeObjectURL(clipUrl);
        clipUrl = URL.createObjectURL(blob);
        rollout.src = clipUrl;
        rollout.addEventListener('loadedmetadata', () => {
          rollout.playbackRate = rate;
          const after = () => {
            rollout.removeEventListener('seeked', after);
            updateCurrentInstruction(rollout.currentTime);
            if (!paused) rollout.play().catch(() => rolloutStage.classList.remove('is-playing'));
            resolve();
          };
          rollout.addEventListener('seeked', after);
          try {
            rollout.currentTime = seekTarget;
          } catch (error) {
            after();
          }
        }, {once: true});
      }))
      .catch(() => { seekableTask = null; });
  }
  return seekableTask;
}

const sourceReady = new Promise(resolve => {
  const done = () => resolve();
  rollout.muted = true;
  rollout.loop = true;
  rollout.autoplay = false;
  rollout.playsInline = true;
  rollout.preload = 'metadata';
  if (rollout.readyState >= 1) done();
  else {
    rollout.addEventListener('loadedmetadata', done, {once: true});
    rollout.addEventListener('error', done, {once: true});
  }
});

const scrollPlays = [];

function ensureVideoSource(video) {
  if (video.dataset.poster && !video.poster) video.poster = video.dataset.poster;
  if (!video.getAttribute('src') && video.dataset.src) {
    video.preload = 'metadata';
    video.src = video.dataset.src;
  } else if (video.preload === 'none') {
    video.preload = 'metadata';
  }
}

function visibleEnough(el) {
  const rect = el.getBoundingClientRect();
  if (rect.height < 8) return false;
  const viewH = window.innerHeight || document.documentElement.clientHeight;
  const shown = Math.min(rect.bottom, viewH) - Math.max(rect.top, 64);
  const need = Math.min(rect.height * 0.3, Math.max(120, viewH * 0.22));
  return shown >= need;
}

function bindScrollPlay(video) {
  if (!video) return;
  video.muted = true;
  video.playsInline = true;
  video.autoplay = false;
  video._userPaused = false;
  video._autoPaused = false;
  if(video.dataset.poster){
    const posterLoader=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){video.poster=video.dataset.poster;posterLoader.disconnect();}
    },{rootMargin:'600px 0px'});
    posterLoader.observe(video);
  }
  const sync = () => {
    const inView = !document.hidden && visibleEnough(video);
    if (inView) {
      if (video.paused && !video._userPaused && !scrubbing && !rolloutReducedMotion.matches) {
        ensureVideoSource(video);
        video.muted = true;
        video.playsInline = true;
        video._autoPaused = false;
        video.play().catch(error => {
          if (video === rollout) showRolloutPlayButton(error);
        });
      }
    } else {
      video._userPaused = false;
      if (!video.paused) {
        video._autoPaused = true;
        video.pause();
      }
    }
  };
  scrollPlays.push(sync);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(sync, {threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.75, 1]});
    observer.observe(video);
  }
}

bindScrollPlay(rollout);
bindScrollPlay(mosaic);
function syncMosaicLanguage() {
  if (!mosaic) return;
  const wantSrc = localize(mosaic.dataset.srcEn, mosaic.dataset.srcZh);
  const wantPoster = localize(mosaic.dataset.posterEn, mosaic.dataset.posterZh);
  if (wantPoster) {
    mosaic.dataset.poster = wantPoster;
    mosaic.poster = wantPoster;
  }
  if (wantSrc && mosaic.getAttribute('src') !== wantSrc) {
    const wasPlaying = !mosaic.paused;
    const savedTime = Number.isFinite(mosaic.currentTime) ? mosaic.currentTime : 0;
    mosaic.src = wantSrc;
    mosaic.load();
    const restore = () => {
      if (savedTime > 0 && Number.isFinite(mosaic.duration)) {
        try { mosaic.currentTime = Math.min(savedTime, Math.max(0, mosaic.duration - 0.1)); } catch (_) {}
      }
      if (wasPlaying || (!document.hidden && visibleEnough(mosaic) && !mosaic._userPaused && !rolloutReducedMotion.matches)) {
        mosaic.play().catch(() => {});
      }
    };
    mosaic.addEventListener('loadedmetadata', restore, {once: true});
  }
}
syncMosaicLanguage();
const mosaicPlay = document.querySelector('.mosaic-play');
const mosaicFrame = document.querySelector('.mosaic-frame');
if (mosaic && mosaicPlay) {
  let mosaicHover = false;
  mosaic.addEventListener('play', () => {
    mosaic._userPaused = false;
    mosaic.controls = mosaicHover;
    mosaicPlay.hidden = true;
  });
  mosaic.addEventListener('pause', () => {
    if (mosaic._autoPaused) {
      mosaic._autoPaused = false;
      mosaic.controls = false;
      return;
    }
    if (!document.hidden && visibleEnough(mosaic)) {
      mosaic._userPaused = true;
      mosaic.controls = true;
    }
  });
  if (mosaicFrame) {
    mosaicFrame.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' && !mosaicHover) {
        mosaicHover = true;
        if (mosaicPlay.hidden) mosaic.controls = true;
      }
    });
    mosaicFrame.addEventListener('pointerleave', () => {
      mosaicHover = false;
      if (!mosaic.paused) mosaic.controls = false;
    });
  }
  mosaic.addEventListener('click', () => {
    if (!mosaic.controls) {
      mosaic.controls = true;
      if (mosaic.paused) {
        mosaic._userPaused = false;
        mosaic.play().catch(() => {});
      }
    }
  });
  mosaicPlay.addEventListener('click', () => {
    mosaic._userPaused = false;
    mosaic.play().then(() => {
      mosaic.controls = mosaicHover;
      mosaicPlay.hidden = true;
    }).catch(() => {
      mosaic.controls = true;
      mosaicPlay.hidden = true;
    });
  });
}

let videoScrollFrame = 0;
function syncScrollVideos() {
  if (videoScrollFrame) return;
  videoScrollFrame = requestAnimationFrame(() => {
    videoScrollFrame = 0;
    scrollPlays.forEach(sync => sync());
  });
}
window.addEventListener('scroll', syncScrollVideos, {passive: true});
window.addEventListener('resize', syncScrollVideos);
window.addEventListener('hashchange', syncScrollVideos);
document.addEventListener('visibilitychange', syncScrollVideos);
requestAnimationFrame(syncScrollVideos);

function whenReady(fn) {
  ensureVideoSource(rollout);
  sourceReady.then(fn);
}

rolloutPlay.addEventListener('click', toggleRollout);
rollout.addEventListener('click', toggleRollout);
rollout.addEventListener('play', () => {
  rolloutStage.classList.add('is-playing');
  rolloutStage.classList.remove('show-play-control');
  syncRolloutLabel();
});
['loadeddata', 'playing', 'pause', 'seeking', 'seeked', 'timeupdate'].forEach(type => {
  rollout.addEventListener(type, syncRolloutIntro);
});
rolloutReducedMotion.addEventListener('change', syncRolloutIntro);
rollout.addEventListener('pause', () => {
  if (!scrubbing && !holdPlaying) rolloutStage.classList.remove('is-playing');
  syncRolloutLabel();
});
const hasRolloutFrameClock = typeof rollout.requestVideoFrameCallback === 'function';
if (hasRolloutFrameClock) {
  function syncInstructionFrame(_, {mediaTime}) {
    if (!rollout.paused && !rollout.seeking) updateCurrentInstruction(mediaTime);
    rollout.requestVideoFrameCallback(syncInstructionFrame);
  }
  rollout.requestVideoFrameCallback(syncInstructionFrame);
}
rollout.addEventListener('timeupdate', () => {
  if (!hasRolloutFrameClock || rollout.paused || rollout.seeking) updateCurrentInstruction(rollout.currentTime);
  if (!scrubbing) paintSeek(rollout.currentTime);
});
rollout.addEventListener('seeked', () => updateCurrentInstruction(rollout.currentTime));
rollout.addEventListener('loadedmetadata', () => {
  seekRange.disabled = !(Number.isFinite(rollout.duration) && rollout.duration > 0);
  paintSeek(rollout.currentTime || 0);
});
rollout.addEventListener('durationchange', () => {
  seekRange.disabled = !(Number.isFinite(rollout.duration) && rollout.duration > 0);
  if (!scrubbing) paintSeek(rollout.currentTime || 0);
});
seekRange.addEventListener('pointerdown', () => {
  scrubbing = true;
  scrubWasPlaying = !rollout.paused;
  rollout.pause();
});
seekRange.addEventListener('input', () => {
  const ratio = Number(seekRange.value) / 10;
  seekRange.style.setProperty('--p', `${ratio}%`);
  seekElapsed.textContent = formatClock(timeFromRange());
  seekRange.setAttribute('aria-valuetext', seekElapsed.textContent);
  if (!mediaCanSeek()) return;
  if (scrubFrame) return;
  scrubFrame = requestAnimationFrame(() => {
    scrubFrame = 0;
    try { rollout.currentTime = timeFromRange(); } catch (error) { /* not seekable yet */ }
    updateCurrentInstruction(rollout.currentTime);
  });
});
seekRange.addEventListener('change', () => {
  if (scrubFrame) {
    cancelAnimationFrame(scrubFrame);
    scrubFrame = 0;
  }
  const resume = scrubbing ? scrubWasPlaying : !rollout.paused;
  scrubbing = false;
  whenReady(() => seekTo(timeFromRange(), resume));
});
if (rollout.readyState >= 1) {
  seekRange.disabled = !(Number.isFinite(rollout.duration) && rollout.duration > 0);
  paintSeek(rollout.currentTime || 0);
}
speedButtons.forEach(button => {
  button.addEventListener('click', () => {
    const rate = Number(button.dataset.rate);
    speedButtons.forEach(item => item.setAttribute('aria-pressed', item === button ? 'true' : 'false'));
    whenReady(() => { rollout.playbackRate = rate; });
  });
});
['timeupdate','ratechange'].forEach(type=>rollout.addEventListener(type,()=>syncInset()));
['play','playing','pause','ended'].forEach(type=>rollout.addEventListener(type,()=>syncInset(true)));
['waiting','seeking'].forEach(type=>rollout.addEventListener(type,()=>inset.pause()));
rollout.addEventListener('seeked',()=>syncInset(true));
inset.addEventListener('loadedmetadata',()=>syncInset(true));
inset.addEventListener('canplay',()=>syncInset());
inset.addEventListener('seeked',()=>syncInset());

const rolloutCap = document.querySelector('.rollout-cap');
const rolloutScene = document.getElementById('rollout-scene');
const rolloutPicks = [...document.querySelectorAll('.rollout-picks button')];
let clipUrl = null;

function selectRollout(button) {
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  rolloutPicks.forEach(item => {
    const on = item === button;
    item.setAttribute('aria-pressed', on ? 'true' : 'false');
    item.classList.toggle('is-on', on);
  });
  const section = document.getElementById('rollout');
  if (section) section.dataset.clip = button.dataset.clip;
  activeRollout = button.dataset.clip;
  cancelAnimationFrame(rolloutIntroFrame);
  instructionFade?.cancel();
  rolloutStage.classList.remove('show-play-control');
  paintRolloutIntro(0);
  configureInset(button);
  rolloutCap.textContent = localize(button.dataset.cap, button.dataset.capZh);
  rolloutScene.textContent = button.querySelector("span").textContent;
  const rate = rollout.playbackRate || 1;
  clipGen += 1;
  seekableTask = null;
  if (clipUrl) {
    URL.revokeObjectURL(clipUrl);
    clipUrl = null;
  }
  rollout.dataset.src = button.dataset.src;
  rollout.dataset.trimStart = button.dataset.trimStart || '0';
  rollout.dataset.poster = button.dataset.poster || '';
  rollout.poster = button.dataset.poster || '';
  rollout.src = button.dataset.src;
  rollout.playbackRate = rate;
  rollout.muted = true;
  rollout.loop = true;
  rollout._userPaused = false;
  updateCurrentInstruction(0);
  paintSeek(0);
  if (!document.hidden && visibleEnough(rollout) && !rolloutReducedMotion.matches) {
    rollout.play().catch(showRolloutPlayButton);
  } else {
    rollout.pause();
  }
}

rolloutPicks.forEach(button => {
  button.addEventListener('click', () => selectRollout(button));
});
document.querySelectorAll('.rollout-arrows button').forEach(button => {
  button.addEventListener('click', () => {
    const index = rolloutPicks.findIndex(pick => pick.dataset.clip === activeRollout);
    selectRollout(rolloutPicks[(index + Number(button.dataset.step) + rolloutPicks.length) % rolloutPicks.length]);
  });
});
configureInset(rolloutPicks[0]);
updateCurrentInstruction(0);

const taskPills = document.getElementById('pills');
taskPills.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) selectTask(button.dataset.task);
});
taskPills.addEventListener('keydown', event => {
  const current = taskTabs.indexOf(event.target);
  if (current < 0) return;
  const last = taskTabs.length - 1;
  const destinations = {
    ArrowLeft: current > 0 ? current - 1 : last,
    ArrowRight: current < last ? current + 1 : 0,
    Home: 0,
    End: last
  };
  const next = destinations[event.key];
  if (next === undefined) return;
  event.preventDefault();
  selectTask(taskTabs[next].dataset.task);
  taskTabs[next].focus();
});

const copyButton = document.getElementById('copy-bib');
let copyReset;
copyButton.addEventListener('click', async () => {
  const text = document.getElementById('bibtex').textContent.trim();
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    } else {
      const field = document.createElement('textarea');
      field.value = text;
      field.className = 'sr-only';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      copyButton.focus();
      if (!copied) throw new Error('Clipboard is unavailable');
    }
    clearTimeout(copyReset);
    copyButton.textContent = localize('Copied', '已复制');
    copyReset = setTimeout(() => {
      copyReset = undefined;
      copyButton.textContent = localize('Copy BibTeX', '复制 BibTeX');
    }, 1400);
  } catch (error) { /* clipboard unavailable */ }
});

const progress = document.getElementById('progress');
function onScroll() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
  const hero = document.getElementById('hero');
  document.body.classList.toggle('on-hero', hero ? hero.getBoundingClientRect().bottom > 72 : false);
  const links = [...document.querySelectorAll('.toc a')];
  const line = parseFloat(getComputedStyle(document.getElementById('intro')).scrollMarginTop) + 8;
  let current = links[0];
  links.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.getBoundingClientRect().top <= line) current = link;
  });
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
  if (atBottom) current = links[links.length - 1];
  links.forEach(link => {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', onScroll);
requestAnimationFrame(() => document.body.classList.add('ready'));
selectTask(selected, false);
onScroll();

const scaleStill = document.getElementById('scale-still');
const scaleFrameEl = document.getElementById('scale-frame');
const scaleReplay = document.getElementById('scale-replay');
const scaleImage = scaleStill.querySelector('img');
const scaleReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scaleSvg = null;
let scaleAnim = 0;
let scaleRequest;
let scalePlayed = false;

const scaleWatch = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  if (scaleSvg && entries.some(entry => entry.intersectionRatio >= 0.35)) playScale();
}, {threshold: 0.35}) : null;

function paintScale(progress) {
  if (!scaleSvg) return;
  scaleSvg.querySelectorAll('.scale-reveal').forEach(rect => {
    rect.setAttribute('width', String(Number(rect.dataset.width) * progress));
  });
}

function playScale() {
  cancelAnimationFrame(scaleAnim);
  if (!scaleSvg) return;
  scalePlayed = true;
  scaleWatch?.disconnect();
  if (scaleReducedMotion.matches) {
    paintScale(1);
    return;
  }
  const started = performance.now();
  const dur = 2800;
  const tick = now => {
    const p = Math.min(1, (now - started) / dur);
    paintScale(1 - Math.pow(1 - p, 2));
    if (p < 1) scaleAnim = requestAnimationFrame(tick);
  };
  paintScale(0);
  scaleAnim = requestAnimationFrame(tick);
}

function loadScaleFigure() {
  scaleRequest?.abort();
  const request = new AbortController();
  scaleRequest = request;
  cancelAnimationFrame(scaleAnim);
  scaleSvg?.remove();
  scaleSvg = null;
  scaleStill.hidden = false;
  scaleReplay.hidden = true;
  const src = originalAttribute(scaleImage, 'src');
  fetch(src, {signal: request.signal})
    .then(response => {
      if (!response.ok) throw new Error('scale svg');
      return response.text();
    })
    .then(text => {
      if (request.signal.aborted) return;
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
      const svg = doc.querySelector('svg');
      if (!svg || doc.querySelector('parsererror')) throw new Error('Invalid scaling figure');
      svg.setAttribute('aria-label', scaleImage.alt);
      scaleStill.hidden = true;
      scaleStill.removeAttribute('data-localized-fallback');
      scaleFrameEl.append(svg);
      scaleSvg = svg;
      scaleReplay.hidden = false;
      if (scalePlayed) {
        paintScale(1);
      } else {
        if (!scaleReducedMotion.matches) paintScale(0);
        if (scaleWatch) scaleWatch.observe(scaleFrameEl);
        else playScale();
      }
    })
    .catch(() => {
      if (!request.signal.aborted) enableLocalizedFigureFallback(scaleStill);
    });
}

if (scaleWatch) {
  const scaleLoader=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){scaleLoader.disconnect();loadScaleFigure();}
  },{rootMargin:'600px 0px'});
  scaleLoader.observe(scaleFrameEl);
} else {
  loadScaleFigure();
}
scaleReplay.addEventListener('click', playScale);

document.addEventListener('awakenlanguagechange', () => {
  taskChartTitle.textContent = taskLabel(selected);
  renderTaskCarousel();

  const clip = rolloutPicks.find(button => button.dataset.clip === activeRollout);
  rolloutCap.textContent = localize(clip.dataset.cap, clip.dataset.capZh);
  rolloutScene.textContent = clip.querySelector("span").textContent;
  insetLabel.textContent = localize(clip.dataset.insetLabel, clip.dataset.insetLabelZh) || '';
  syncRolloutLabel();
  syncMosaicLanguage();

  if (copyReset) copyButton.textContent = localize('Copied', '已复制');
  if (!isChinese) {
    if (scaleRequest) loadScaleFigure();
    else if (scaleFrameEl.getBoundingClientRect().top < innerHeight + 600) loadScaleFigure();
  }
  requestAnimationFrame(onScroll);
});
