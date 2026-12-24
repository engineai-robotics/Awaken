/** Reveal the opening mosaic as the page scrolls past the reel. */
export function mountCinematic(root, items = [], reel = []) {
  const doc=root.ownerDocument, win=doc.defaultView;
  const reduced=win.matchMedia('(prefers-reduced-motion: reduce)'), abort=new AbortController();
  const on=(target,event,fn,options={})=>target.addEventListener(event,fn,{...options,signal:abort.signal});
  const make=(tag,cls)=>Object.assign(doc.createElement(tag),{className:cls});
  const playlist=reel.length?reel:items.slice(0,2);
  let paused=false,visible=(!win.location.hash||win.location.hash==='#top'),destroyed=false,progress=0,scrollFrame=0;
  let shot=0,active=0,fading=false,fadeTimer=0;
  const openingVideo=root.querySelector('[data-opening-video]');
  const sticky=root.querySelector('.cin-sticky')||make('div','cin-sticky'),field=make('div','cin-field'),overlay=make('div','cin-overlay');
  const identity=make('div','cin-identity');
  identity.innerHTML='<div class="cin-wordmark">EngineAI Awaken-RSI</div><div class="cin-subtitle">真实世界中的机器人探索与自适应学习 · 递归自我改进</div>';
  const down=make('button','cin-down');down.type='button';
  overlay.append(identity,down);sticky.append(field,overlay);root.classList.add('cin-stage');if(sticky.parentElement!==root)root.replaceChildren(sticky);
  function videoFor(item){
    const v=make('video','cin-video');v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;
    v.preload='none';v.poster=item.poster;v.src=item.src;return v;
  }
  const entries=items.slice(0,16).map(item=>{
    const tile=make('div','cin-tile'),video=videoFor(item);tile.dataset.task=item.taskId||item.id;video.loop=true;video.preload='none';tile.append(video);field.append(tile);return {tile,video,pending:false};
  });
  const hero=make('div','cin-hero');field.append(hero);
  const heroes=[0,1].map(i=>{const video=i===0&&openingVideo?openingVideo:videoFor(playlist[i%playlist.length]);video.autoplay=false;video.preload=i===0&&visible?'auto':'none';video.classList.add('cin-reel-layer');video.style.opacity=i?'0':'1';hero.append(video);return {video,pending:false};});
  // Preserve the initial element and its downloaded buffer; warm the next clip
  // only after the opening has started playing.
  let nextWarmed=false;
  function warmNext(){
    if(nextWarmed||destroyed||paused||!visible||doc.hidden)return;
    nextWarmed=true;heroes[1].video.preload='auto';heroes[1].video.load();
  }
  on(heroes[0].video,'playing',warmNext);
  if(!heroes[0].video.paused&&heroes[0].video.readyState>=3)warmNext();
  function play(entry,allowed,warm=false){
    if(!allowed){entry.video.pause();entry.video.preload=warm?'auto':'none';return;}
    if(!entry.video.paused||entry.pending)return;
    entry.pending=true;Promise.resolve(entry.video.play()).catch(error=>{if(heroes.includes(entry)&&error.name==='NotAllowedError')playback.hidden=false;}).finally(()=>{entry.pending=false;if(destroyed||paused||!visible||doc.hidden)entry.video.pause();});
  }
  function sync(){
    const enabled=!destroyed&&!paused&&visible&&!doc.hidden;
    heroes.forEach((e,i)=>play(e,enabled&&(i===active||fading),enabled&&nextWarmed));
    entries.forEach(e=>play(e,enabled&&progress>0));
    root.dataset.motion=paused?'paused':'playing';
  }
  function updatePoster(){hero.style.setProperty('--hero-poster',`url("${playlist[shot].poster}")`);root.dataset.shot=playlist[shot].id;}
  function crossfade(){
    if(fading||paused||!visible||doc.hidden)return;
    const next=1-active;if(heroes[next].video.readyState<3){const current=heroes[active].video;if(current.ended){current.currentTime=0;sync();}return;}
    const old=active;active=next;shot=(shot+1)%playlist.length;fading=true;
    heroes[active].video.currentTime=0;heroes[active].video.style.opacity='1';heroes[old].video.style.opacity='0';updatePoster();sync();
    fadeTimer=win.setTimeout(()=>{fading=false;const v=heroes[old].video,item=playlist[(shot+1)%playlist.length];v.pause();v.preload='auto';v.poster=item.poster;v.src=item.src;v.load();sync();},650);
  }
  heroes.forEach((entry,i)=>{
    on(entry.video,'timeupdate',()=>{if(i===active&&entry.video.duration-entry.video.currentTime<.55)crossfade();});
    on(entry.video,'ended',()=>{if(i===active)crossfade();});
    on(entry.video,'canplay',()=>{if(i!==active&&heroes[active].video.ended)crossfade();sync();});
  });
  function render(){
    const w=sticky.clientWidth,h=sticky.clientHeight,cw=w/4,ch=h/4,eased=progress*progress*(3-2*progress);
    hero.style.left=`${3*cw*eased}px`;hero.style.top=`${3*ch*eased}px`;hero.style.width=`${w+(cw-w)*eased}px`;hero.style.height=`${h+(ch-h)*eased}px`;
    entries.forEach(({tile},i)=>{tile.style.left=`${i%4*cw}px`;tile.style.top=`${Math.floor(i/4)*ch}px`;tile.style.width=`${cw}px`;tile.style.height=`${ch}px`;tile.style.opacity=i===15?'0':String(Math.min(1,progress*3));});
    const reveal=Math.min(1,progress*1.6);identity.style.opacity=String(reveal);identity.style.transform=`translate(-50%,calc(-50% + ${(1-reveal)*40}px))`;
    hero.dataset.expanded=String(progress<.85);
  }
  const revealDistance=()=>Math.max(0,(root.offsetHeight-sticky.offsetHeight)*.8);
  function updateOpening(force=false){
    const distance=revealDistance();
    const next=distance ? Math.min(1, Math.max(0,-root.getBoundingClientRect().top/distance)) : 0;
    const mode=next===1?'mosaic':next>0?'shrink':'reel';
    const reading=!distance||mode==='mosaic';
    const label=reading?'继续阅读研究介绍':'展开项目介绍';
    if(down.getAttribute('aria-label')!==label){
      down.innerHTML=reading?'向下滚动阅读<span>↓</span>':'向下滚动探索<span>↓</span>';
      down.setAttribute('aria-label',label);
    }
    if(!force&&progress===next)return;
    root.dataset.cinematic=mode;
    const playbackChanged=(progress===0)!==(next===0);
    progress=next;
    render();
    if(playbackChanged)sync();
  }
  function advance(){
    const distance=revealDistance();
    if(distance&&progress<1)win.scrollTo({top:Math.ceil(win.scrollY+root.getBoundingClientRect().top+distance),behavior:'smooth'});
    else doc.getElementById('paper').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
  }
  on(win,'scroll',()=>{
    if(!scrollFrame)scrollFrame=win.requestAnimationFrame(()=>{scrollFrame=0;updateOpening();});
  },{passive:true});
  function replayOpening(){
    win.clearTimeout(fadeTimer);fading=false;shot=0;active=0;paused=false;nextWarmed=false;
    heroes.forEach((e,i)=>{e.video.pause();e.video.style.transition='none';e.video.style.opacity=i?'0':'1';e.video.src=playlist[i%playlist.length].src;e.video.poster=playlist[i%playlist.length].poster;e.video.load();});
    win.requestAnimationFrame(()=>heroes.forEach(e=>e.video.style.transition=''));entries.forEach(e=>{e.video.currentTime=0;});root.scrollIntoView({behavior:'instant'});updatePoster();updateOpening();sync();
  }
  const playback=make('button','cin-play');playback.type='button';playback.textContent='播放视频';playback.setAttribute('aria-label','播放开场视频');overlay.append(playback);on(playback,'click',()=>{paused=false;visible=true;sync();});heroes.forEach(({video})=>{on(video,'playing',()=>{playback.hidden=true;});on(video,'error',()=>{playback.hidden=false;});});playback.hidden=!paused;
  on(down,'click',advance);on(doc,'visibilitychange',sync);
  on(reduced,'change',()=>updateOpening(true));
  const resize=new ResizeObserver(()=>updateOpening(true));resize.observe(sticky);
  const visibility=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();},{threshold:0});visibility.observe(sticky);
  root.classList.add('cin-ready');
  updatePoster();updateOpening(true);sync();
  return {replay:replayOpening,pause(){paused=true;sync();},resume(){paused=false;sync();},destroy(){destroyed=true;abort.abort();resize.disconnect();visibility.disconnect();win.cancelAnimationFrame(scrollFrame);win.clearTimeout(fadeTimer);[...entries,...heroes].forEach(({video})=>{video.pause();video.removeAttribute('src');video.load();});root.classList.remove('cin-ready');root.replaceChildren();}};
}
