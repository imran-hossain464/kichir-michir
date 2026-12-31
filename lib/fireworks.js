/**
 * Live, decorative fireworks rendered in a transparent canvas.
 * The simulation is purely visual: every frame uses animated light trails,
 * fading colour, gravity and drag. No video, GIF, audio or external library.
 */
export function startFireworks(canvas, pauseControl) {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return () => {};
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palettes = [
    ["255,218,155", "255,239,200", "255,174,90"],
    ["245,199,226", "255,235,245", "226,155,210"],
    ["189,216,255", "238,248,255", "145,194,255"],
    ["255,226,169", "255,247,224", "219,163,98"]
  ];
  let width = 0, height = 0, raf = 0, previous = 0, time = 0;
  let particles = [], rockets = [], halos = [];
  let nextLaunch = 0, launches = 0, bursts = 0, running = false;
  const random = (a,b) => a + Math.random() * (b-a);
  const rgba = (color, alpha) => "rgba(" + color + "," + Math.max(0, Math.min(1, alpha)) + ")";

  // Keep stars anchored to the sky as the canvas resizes.
  const stars = Array.from({length: 36}, (_, i) => ({
    x: (i % 9 + random(.12, .88)) / 9,
    y: (Math.floor(i / 9) + random(.32, .78)) / 4,
    radius: random(.65, 1.45),
    phase: random(0, Math.PI * 2),
    speed: random(1.4, 2.8),
    color: i % 3 ? "#fff2cf" : "#d9ecff"
  }));

  function drawStars() {
    ctx.save();
    for (const star of stars) {
      const x = star.x * width, y = star.y * height;
      const glow = .5 + .5 * Math.sin(time * star.speed + star.phase);
      const radius = star.radius * (.75 + .4 * glow);
      ctx.fillStyle = star.color;
      ctx.globalAlpha = .12 + .85 * glow;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (star.radius > 1.25) {
        ctx.globalAlpha = .55 * glow * glow;
        ctx.fillRect(x - radius * 3, y - .4, radius * 6, .8);
        ctx.fillRect(x - .4, y - radius * 4, .8, radius * 8);
      }
    }
    ctx.restore();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (Math.abs(rect.width-width)<.25 && Math.abs(rect.height-height)<.25 && canvas.width) return;
    width = rect.width; height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    canvas.width = Math.round(width*dpr);
    canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    particles = []; rockets = []; halos = [];
    nextLaunch = time + .12;
  }
  function explode(x,y, palette, power=1) {
    bursts++;
    canvas.dataset.burstCount = String(bursts);
    const limit = width < 520 ? 68 : 105;
    const radius = Math.min(width*.23,height*.43)*power;
    const spin = random(0,Math.PI*2);
    // One dense ring with uneven speeds, and a softer silver inner core.
    for (let i=0; i<limit; i++) {
      const theta = spin + Math.PI*2 * i/limit + random(-.13,.13);
      const speed = radius*random(.82,1.75);
      const color = palette[Math.random() < .24 ? 1 : Math.random()<.78 ? 0 : 2];
      particles.push({x,y,vx:Math.cos(theta)*speed,vy:Math.sin(theta)*speed,
        age:0,life:random(1.35,2.45),color,
        trail:[],size:random(.65,1.45),twinkle:random(0,Math.PI*2)});
    }
    for (let i=0;i<(width<520?15:24);i++){
      const theta=random(0,Math.PI*2), speed=radius*random(.25,.85);
      particles.push({x,y,vx:Math.cos(theta)*speed,vy:Math.sin(theta)*speed,
        age:0,life:random(.65,1.45),color:palette[1],trail:[],size:random(.45,.9),twinkle:random(0,Math.PI*2)});
    }
    halos.push({x,y,color:palette[0],age:0,life:.9,radius:radius*.62});
  }

  function launch(instant=false) {
    if (!width || !height) return;
    const columns = [.28,.71,.49,.83,.19,.62];
    const x = width*Math.max(.17,Math.min(.83,columns[launches%columns.length]+random(-.055,.055)));
    const y = height*random(.30,.5);
    const palette = palettes[launches++ % palettes.length];
    if (instant) { explode(x,y,palette,random(.78,1.04)); return; }
    rockets.push({x:x+random(-width*.06,width*.06),y:height+10,targetX:x,targetY:y,
      age:0,duration:random(.72,1.02),trail:[],palette});
  }

  function pushTrail(p, max) {
    p.trail.push([p.x,p.y]);
    if(p.trail.length>max) p.trail.shift();
  }
  function update(dt) {
    time += dt;
    if(time >= nextLaunch && rockets.length<3 && particles.length < 310) {
      launch();
      nextLaunch = time + random(.97,1.48);
    }
    rockets = rockets.filter(r=>{
      r.age += dt;
      const p = Math.min(1,r.age/r.duration);
      pushTrail(r,12);
      r.x += (r.targetX-r.x)*Math.min(1,dt*5);
      // Gracefully rising luminous comet, slowing near its apex.
      r.y = r.targetY + (height + 10 - r.targetY) * Math.pow(1-p,1.36);
      if(p>=1) { explode(r.targetX,r.targetY,r.palette,random(.82,1.03)); return false; }
      return true;
    });
    particles = particles.filter(p=>{
      p.age += dt;
      if(p.age >= p.life || p.y>height+22) return false;
      pushTrail(p,8);
      const drag=Math.exp(-1.08*dt);
      p.vx*=drag; p.vy=p.vy*drag+height*.20*dt;
      p.x+=p.vx*dt; p.y+=p.vy*dt;
      return true;
    });
    halos = halos.filter(h=>{h.age+=dt;return h.age<h.life;});
  }

  function trail(p, color, opacity, lineWidth) {
    if(p.trail.length) {
      ctx.beginPath();
      ctx.moveTo(p.trail[0][0],p.trail[0][1]);
      for(let i=1;i<p.trail.length;i++)ctx.lineTo(p.trail[i][0],p.trail[i][1]);
      ctx.lineTo(p.x,p.y);
      ctx.strokeStyle=rgba(color,opacity*.26); ctx.lineWidth=lineWidth*3.4; ctx.stroke();
      ctx.strokeStyle=rgba(color,opacity*.80); ctx.lineWidth=lineWidth; ctx.stroke();
    }
    ctx.beginPath();ctx.arc(p.x,p.y,lineWidth*.9,0,Math.PI*2);
    ctx.fillStyle=rgba(color,opacity*.92);ctx.fill();
  }

  function draw(){
    ctx.clearRect(0,0,width,height);
    drawStars();
    ctx.globalCompositeOperation="lighter";
    ctx.lineCap="round";ctx.lineJoin="round";
    for(const h of halos){
      const alpha=Math.pow(1-h.age/h.life,2)*.12;
      const radius=h.radius*(.65+h.age*.62);
      const g=ctx.createRadialGradient(h.x,h.y,0,h.x,h.y,radius);
      g.addColorStop(0,rgba(h.color,alpha));g.addColorStop(.4,rgba(h.color,alpha*.3));g.addColorStop(1,rgba(h.color,0));
      ctx.fillStyle=g;ctx.fillRect(h.x-radius,h.y-radius,radius*2,radius*2);
    }
    for(const r of rockets)trail(r,r.palette[0],.76,1.2);
    for(const p of particles) {
      const fade=Math.pow(1-p.age/p.life,.8);
      // Smooth random shimmer, kept above zero; avoids rapid flashing.
      const shimmer=.82+.18*Math.sin(p.age*7+p.twinkle);
      trail(p,p.color,fade*shimmer*.98,p.size);
    }
    ctx.globalCompositeOperation="source-over";
  }

  function frame(now) {
    if(!running) return;
    const dt=previous?Math.min((now-previous)/1000,.20):1/60;
    previous=now;
    if(width&&height) {
      let remaining=dt;
      while(remaining>0) { const step=Math.min(.04,remaining);update(step);remaining-=step; }
      draw();
    }
    raf=requestAnimationFrame(frame);
  }

  function shouldPause() {
    return preference.matches || !!pauseControl?.checked || document.hidden;
  }
  function sync() {
    const paused=shouldPause();
    canvas.dataset.fireworksState=preference.matches?"reduced":paused?"paused":"running";
    if(paused){
      running=false; cancelAnimationFrame(raf); previous=0;
      if(preference.matches)ctx.clearRect(0,0,width,height);
    } else if(!running){
      running=true; previous=0; raf=requestAnimationFrame(frame);
    }
  }

  resize();
  // Start with one fully formed, small distant burst. Subsequent launches are sequential.
  if (!preference.matches) { launch(true); nextLaunch=.45; }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  pauseControl?.addEventListener("change",sync);
  preference.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  sync();
  return ()=>{
    running=false;cancelAnimationFrame(raf);
    observer.disconnect();
    pauseControl?.removeEventListener("change",sync);
    preference.removeEventListener("change",sync);
    document.removeEventListener("visibilitychange",sync);
  };
}
