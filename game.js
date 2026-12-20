"use strict";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const $ = id => document.getElementById(id);

const COLORS = window.COLORS;

class Rail {
  constructor(id, type, position, slots=8) {
    this.id=id;
    this.type=type;
    this.position=position;
    this.slots=slots;
  }

  slotPoint(index,g) {
    const usable=index/(this.slots-1);
    if(this.type==="horizontal"){
      return {x:g.cx-g.radius*.78+usable*g.radius*1.56,y:this.position};
    }
    const radius=this.position;
    const angle=-Math.PI*.78+usable*Math.PI*1.56;
    return {x:g.cx+Math.cos(angle)*radius,y:g.cy+Math.sin(angle)*radius};
  }
}

let nextNodeId=1;
const NodeModel = class Node {
  constructor(charge, railId, slot) {
    this.id=`charge-node-${nextNodeId++}`;
    this.charge=charge;
    this.railId=railId;
    this.slot=slot;
  }
};

const TEST_RAILS=[
  new Rail("h-upper","horizontal",290,7),
  new Rail("h-center","horizontal",360,7),
  new Rail("h-lower","horizontal",430,7),
  new Rail("c-inner","curved",115,8),
  new Rail("c-mid","curved",190,8),
  new Rail("c-outer","curved",265,8)
];

const TEST_NODES=[
  new NodeModel("red","h-upper",1),
  new NodeModel("blue","h-upper",5),
  new NodeModel("green","h-center",2),
  new NodeModel("gold","h-center",6),
  new NodeModel("violet","h-lower",3),
  new NodeModel("cyan","c-mid",2),
  new NodeModel("rose","c-outer",5),
  new NodeModel("amber","c-inner",6)
];

let selectedTestNodeId=TEST_NODES[0].id;
let testMoveCount=0;
let conflictWarning={railIds:[],nodeIds:[],until:0};
let shakeUntil=0;

TEST_NODES.forEach(node=>{
  node.animation=null;
  node.displayPoint=null;
});

const NODE_COLORS={
  red:"#ef5268", blue:"#5797ef", green:"#55cc82", gold:"#f4c46a",
  violet:"#a98be8", cyan:"#62d7d7", rose:"#ef7188", amber:"#f4c46a"
};

window.ChronographRail=Rail;
window.ChronographNode=NodeModel;

/* Legacy in-file level data retained only as a reference.
const LEVELS = [
  {
    name:"I · Symmetry Awakening",
    sectors:6, rails:2, axisOffset:0, beatInterval:6000, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:3}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"amber",rail:2,angle:4,beat:1}
    ]
  },
  {
    name:"II · Ember Rosette",
    sectors:8, rails:3, axisOffset:2, shards:[
      {id:"a",charge:"amber",rail:1,angle:1},
      {id:"b",charge:"rose",rail:2,angle:5},
      {id:"c",charge:"cyan",rail:3,angle:6},
      {id:"d",charge:"violet",rail:1,angle:5}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"rose",rail:3,angle:5,beat:1},
      {id:"r3",charge:"violet",rail:2,angle:7,beat:2}
    ]
  },
  {
    name:"III · Axis Ascendant",
    sectors:8, rails:4, axisOffset:3, rotatingAxis:true, sequence:true,
    beatInterval:2200, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:2,angle:1}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:3,beat:1},
      {id:"r3",charge:"cyan",rail:4,angle:5,beat:2},
      {id:"r4",charge:"violet",rail:3,angle:7,beat:3}
    ]
  },
  {
    name:"IV · Chronograph Overload",
    sectors:8, rails:4, axisOffset:2, axisSecondary:1, adjustmentLimit:14,
    beatInterval:1100, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:3,angle:1},
      {id:"f",charge:"rose",rail:4,angle:5}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:2,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:4,beat:1},
      {id:"r3",charge:"cyan",rail:3,angle:6,beat:2},
      {id:"r4",charge:"violet",rail:4,angle:0,beat:3},
      {id:"r5",charge:"amber",rail:3,angle:5,beat:0}
    ]
  },
  {
    name:"V · Master Chronograph",
    sectors:10, rails:5, axisOffset:3, axisSecondary:2, axisTertiary:-1,
    rapidlyShifting:true, sequence:true, beatInterval:850, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:5,angle:8},
      {id:"f",charge:"rose",rail:3,angle:1},
      {id:"g",charge:"cyan",rail:1,angle:7},
      {id:"h",charge:"violet",rail:5,angle:3}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:2,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:4,beat:1},
      {id:"r3",charge:"cyan",rail:3,angle:6,beat:2},
      {id:"r4",charge:"violet",rail:4,angle:8,beat:3},
      {id:"r5",charge:"amber",rail:5,angle:1,beat:0},
      {id:"r6",charge:"rose",rail:4,angle:3,beat:1}
    ]
  }
];
*/
const LEVELS=window.LEVELS;

let levelIndex = 0;
let state;
let selectedId = null;
let beat = 0;
let paused = false;
let sound = true;
let lastTime = performance.now();
let beatAccumulator = 0;
let toastTimer;
let victoryActive=false;
let victoryStart=0;
let victoryParticles=[];
let relayEffects=[];
let masterRelayActive=false;
let score=0;
let penaltyUntil=0;
let failedSyncs=0;
let levelMoves=0;
let audioContext=null;

const LEVEL_THEMES=[
  {glass:["#5cc4ca","#d7b86a","#ef7188"],glow:"#62d7d7"},
  {glass:["#ef7188","#f4c46a","#a98be8"],glow:"#ef7188"},
  {glass:["#5797ef","#62d7d7","#a98be8"],glow:"#5797ef"},
  {glass:["#ef5268","#f4c46a","#55cc82"],glow:"#ef5268"},
  {glass:["#fff1a6","#62d7d7","#a98be8","#ef7188"],glow:"#fff1a6"}
];

const GAME_STATES=Object.freeze({
  MENU:"MENU",
  LEVEL_SELECT:"LEVEL_SELECT",
  PLAYING:"PLAYING",
  PAUSED:"PAUSED",
  LEVEL_COMPLETE:"LEVEL_COMPLETE",
  GAME_OVER:"GAME_OVER",
  VICTORY:"VICTORY"
});
let gameState=GAME_STATES.MENU;

function setGameState(next) {
  gameState=next;
  $("mainMenu").classList.toggle("hidden",next!==GAME_STATES.MENU);
  $("levelSelect").classList.toggle("hidden",next!==GAME_STATES.LEVEL_SELECT);
  $("pauseScreen").classList.toggle("hidden",next!==GAME_STATES.PAUSED);
  $("levelCompleteScreen").classList.toggle("hidden",next!==GAME_STATES.LEVEL_COMPLETE);
  $("gameOverScreen").classList.toggle("hidden",next!==GAME_STATES.GAME_OVER);
  $("victoryScreen").classList.toggle("hidden",next!==GAME_STATES.VICTORY);
  if(next===GAME_STATES.PLAYING)paused=false;
}

function startLevel(index) {
  levelIndex=Math.max(0,Math.min(index,LEVELS.length-1));
  resetLevel();
  setGameState(GAME_STATES.PLAYING);
  draw();
}

function buildLevelSelect() {
  $("levelGrid").innerHTML="";
  LEVELS.forEach((level,index)=>{
    const button=document.createElement("button");
    button.textContent=index+1;
    button.title=level.name;
    button.onclick=()=>startLevel(index);
    $("levelGrid").appendChild(button);
  });
}

function cloneLevel(level) {
  const railIndex=id=>{
    const rails=level.rails||[];
    const found=rails.findIndex(r=>typeof r==="object"?r.id===id:r===Number(String(id).split("-").pop()));
    return found>=0?found+1:Math.max(1,Number(String(id).split("-").pop())||1);
  };
  const schemaNodes=level.nodes||level.shards;
  const schemaRelays=level.relays||[];
  const railCount=(level.rails||[]).length||(level.railsCount||level.rails||3);
  const normalizedNodes=(schemaNodes||[]).map(n=>n.railId?{
    ...n,id:n.id,charge:n.charge==="gold"?"amber":n.charge,rail:railIndex(n.railId),angle:n.slot
  }:n);
  const normalizedRelays=schemaRelays.map(r=>r.railId?{
    ...r,charge:r.charge==="gold"?"amber":r.charge,rail:railIndex(r.railId),angle:r.slot
  }:r);
  return {
    name:level.name,
    sectors:level.sectors||(level.rails?.[0]?.slots)||6,
    rails:railCount,
    beatInterval:level.beat?.interval||level.beatInterval||1400,
    rotatingAxis:Boolean(level.rotatingAxis),
    sequence:Boolean(level.sequence),
    axisOffset:level.axes?.[0]?.offset||level.axisOffset||0,
    axisInitial:level.axes?.[0]?.offset||level.axisOffset||0,
    axisSecondary:level.axisSecondary||0,
    axisTertiary:level.axisTertiary||0,
    rapidlyShifting:Boolean(level.rapidlyShifting),
    adjustmentMoves:level.movesLimit||level.adjustmentLimit||null,
    moveLimit:level.movesLimit||null,
    axisVisualOffset:level.axes?.[0]?.offset||level.axisOffset||0,
    axisTarget:level.axes?.[0]?.offset||level.axisOffset||0,
    shards:normalizedNodes.map(s => ({...s, origin:s.id, split:false})),
    relays:normalizedRelays.map(r => ({...r,synced:false}))
  };
}

function resetLevel() {
  state = cloneLevel(LEVELS[levelIndex]);
  selectedId = state.shards[0]?.id || null;
  beat = 0;
  beatAccumulator = 0;
  paused = false;
  victoryActive=false;
  victoryParticles=[];
  relayEffects=[];
  masterRelayActive=false;
  score=0;
  penaltyUntil=0;
  failedSyncs=0;
  levelMoves=0;
  state.axisVisualOffset=state.axisOffset;
  state.axisTarget=state.axisOffset;
  $("pauseBtn").textContent = "Pause chronograph";
  $("resultOverlay").classList.add("hidden");
  updateUI();
}

function sfx(name) {
  if(!sound)return;
  try{
    audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    const presets={
      select:[220,.06,"sine"],move:[330,.08,"triangle"],conflict:[90,.18,"sawtooth"],
      sync:[660,.16,"sine"],win:[880,.28,"triangle"],lose:[70,.35,"sawtooth"]
    };
    const p=presets[name]||presets.select,osc=audioContext.createOscillator(),gain=audioContext.createGain();
    osc.type=p[2];osc.frequency.value=p[0];gain.gain.setValueAtTime(.035,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+p[1]);
    osc.connect(gain).connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+p[1]);
  }catch{}
}

function resizeCanvas() {
  window.KC_ENGINE.resize();
  ctx.setTransform(1,0,0,1,0,0);
  draw();
}

function boardGeometry() {
  const w = window.KC_CONFIG.logicalWidth, h = window.KC_CONFIG.logicalHeight;
  const cx = w/2, cy = h/2;
  const radius = Math.min(w,h)*.43;
  return {w,h,cx,cy,radius};
}

function polar(cx,cy,r,sector) {
  const count = state.sectors;
  const angle = (sector/count)*Math.PI*2 - Math.PI/2;
  return {x:cx+Math.cos(angle)*r,y:cy+Math.sin(angle)*r};
}

function railRadius(g, rail) {
  const span=state.rails>1?0.48/(state.rails-1):0;
  return g.radius*(0.30+(rail-1)*span);
}

function effectiveAngle(shard) {
  const axis=state.axisVisualOffset??state.axisOffset;
  const base=shard.angle+axis+(state.axisSecondary||0)+(state.axisTertiary||0);
  return mod(shard.mirror?mod(-base+2*axis,state.sectors):base,state.sectors);
}

function mod(n,m){ return ((n%m)+m)%m; }

function draw() {
  if (!state) return;
  const g = boardGeometry();
  ctx.clearRect(0,0,g.w,g.h);
  ctx.fillStyle="#090d18";
  ctx.fillRect(0,0,g.w,g.h);

  drawRoseWindow(g);
  drawLevelThemeParticles(g);
  if(gameState===GAME_STATES.MENU||gameState===GAME_STATES.LEVEL_SELECT){
    drawMenuShimmer(g);
    return;
  }
  drawRelays(g);
  drawShards(g);
  drawBeatCenter(g);
  if(victoryActive)drawVictory(g);
  drawRailNodeTestLayout(g);
}

function drawLevelThemeParticles(g) {
  const theme=LEVEL_THEMES[levelIndex]||LEVEL_THEMES[0];
  const t=performance.now()/1800;
  ctx.save();ctx.globalCompositeOperation="screen";
  for(let i=0;i<(levelIndex===4?38:18);i++){
    const a=i/18*Math.PI*2+t*(.08+i%3*.02);
    const r=g.radius*(.18+(i%7)/9);
    ctx.beginPath();ctx.arc(g.cx+Math.cos(a)*r,g.cy+Math.sin(a)*r,1+i%3,0,Math.PI*2);
    ctx.fillStyle=theme.glass[i%theme.glass.length];ctx.globalAlpha=.18+.12*Math.sin(t+i);ctx.fill();
  }
  ctx.restore();
}

function drawRailNodeTestLayout(g) {
  const shake=shakeUntil>performance.now()?Math.sin(performance.now()/24)*5:0;
  ctx.save();
  ctx.translate(shake,0);
  ctx.lineWidth=2;
  TEST_RAILS.forEach(rail=>{
    ctx.beginPath();
    if(rail.type==="horizontal"){
      ctx.moveTo(g.cx-g.radius*.78,rail.position);
      ctx.lineTo(g.cx+g.radius*.78,rail.position);
    }else{
      const start=-Math.PI*.78,end=Math.PI*.78;
      ctx.arc(g.cx,g.cy,rail.position,start,end);
    }
    const conflict=conflictWarning.railIds.includes(rail.id)&&conflictWarning.until>performance.now();
    const pulse=.55+.45*Math.abs(Math.sin(performance.now()/110));
    ctx.strokeStyle=conflict?`rgba(255,55,72,${pulse})`:"rgba(180,203,240,.38)";
    ctx.lineWidth=conflict?5:2;
    ctx.stroke();
    for(let i=0;i<rail.slots;i++){
      const p=rail.slotPoint(i,g);
      ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);
      ctx.fillStyle="rgba(8,12,28,.95)";
      ctx.fill();ctx.strokeStyle="rgba(187,202,235,.55)";ctx.stroke();
    }
  });

  TEST_NODES.forEach(node=>{
    const rail=TEST_RAILS.find(r=>r.id===node.railId);
    if(!rail)return;
    let p;
    if(node.animation){
      const elapsed=performance.now()-node.animation.start;
      const t=Math.min(1,elapsed/420);
      const eased=1-Math.pow(1-t,3);
      p={
        x:node.animation.from.x+(node.animation.to.x-node.animation.from.x)*eased,
        y:node.animation.from.y+(node.animation.to.y-node.animation.from.y)*eased
      };
      if(t>=1)node.animation=null;
    }else{
      p=rail.slotPoint(node.slot,g);
    }
    node.displayPoint=p;
    const color=NODE_COLORS[node.charge]||"#ffffff";
    const conflict=conflictWarning.nodeIds.includes(node.id)&&conflictWarning.until>performance.now();
    ctx.save();
    if(conflict){
      ctx.beginPath();ctx.arc(p.x,p.y,18,0,Math.PI*2);
      ctx.strokeStyle=`rgba(255,48,68,${.55+.45*Math.abs(Math.sin(performance.now()/100))})`;
      ctx.lineWidth=4;ctx.stroke();
    }
    if(node.id===selectedTestNodeId){
      ctx.beginPath();ctx.arc(p.x,p.y,16,0,Math.PI*2);
      ctx.strokeStyle="#fff6c8";ctx.lineWidth=2;ctx.setLineDash([4,3]);ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.shadowColor=color;ctx.shadowBlur=18;
    ctx.beginPath();ctx.arc(p.x,p.y,10,0,Math.PI*2);
    ctx.fillStyle=color;ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,.82)";ctx.lineWidth=1.5;ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

function occupiedTestSlot(railId,slot,excludeId) {
  return TEST_NODES.some(node=>node.id!==excludeId&&node.railId===railId&&node.slot===slot);
}

function sameChargeConflict(charge,railId,excludeId) {
  return TEST_NODES.find(node=>node.id!==excludeId&&node.charge===charge&&node.railId===railId);
}

function warnConflict(railId,nodeId,otherNodeId) {
  conflictWarning={railIds:[railId],nodeIds:[nodeId,otherNodeId].filter(Boolean),until:performance.now()+1300};
  shakeUntil=performance.now()+650;
  sfx("conflict");
  toast("Charge conflict — move rejected");
  draw();
}

function moveTestNodeRailSlot(railDelta,slotDelta) {
  const node=TEST_NODES.find(n=>n.id===selectedTestNodeId);
  if(!node)return;
  const railIndex=TEST_RAILS.findIndex(r=>r.id===node.railId);
  const targetRailIndex=Math.max(0,Math.min(TEST_RAILS.length-1,railIndex+railDelta));
  const targetRail=TEST_RAILS[targetRailIndex];
  const targetSlot=Math.max(0,Math.min(targetRail.slots-1,node.slot+slotDelta));
  if(targetRailIndex===railIndex&&targetSlot===node.slot)return;
  if(occupiedTestSlot(targetRail.id,targetSlot,node.id)){
    toast("That rail slot is occupied");
    return;
  }
  const conflict=sameChargeConflict(node.charge,targetRail.id,node.id);
  if(conflict){warnConflict(targetRail.id,node.id,conflict.id);return;}
  const g=boardGeometry();
  const oldRail=TEST_RAILS[railIndex];
  const oldPoint=node.animation?.to||node.displayPoint||oldRail.slotPoint(node.slot,g);
  node.railId=targetRail.id;
  node.slot=targetSlot;
  const to=targetRail.slotPoint(targetSlot,g);
  node.animation={from:oldPoint,to,start:performance.now()};
  testMoveCount++;
  sfx("move");
  if($("testMoveCount"))$("testMoveCount").textContent=testMoveCount;
  draw();
}

function drawRoseWindow(g) {
  ctx.save();
  ctx.translate(g.cx,g.cy);

  ctx.beginPath(); ctx.arc(0,0,g.radius+8,0,Math.PI*2);
  ctx.strokeStyle="#7890bd"; ctx.lineWidth=3; ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,g.radius+18,0,Math.PI*2);
  ctx.strokeStyle="rgba(126,147,190,.25)"; ctx.lineWidth=1; ctx.stroke();

  for (let rail=1; rail<=state.rails; rail++) {
    const r=railRadius(g,rail);
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);
    ctx.strokeStyle="rgba(181,199,235,.36)";ctx.lineWidth=rail===2?2:1.5;ctx.stroke();
  }

  for(let i=0;i<state.sectors;i++){
    const p=polar(0,0,g.radius+8,i);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(p.x,p.y);
    ctx.strokeStyle="rgba(145,166,211,.23)";ctx.lineWidth=1;ctx.stroke();
  }

  for(let i=0;i<state.sectors;i++){
    const a=i/state.sectors*Math.PI*2-Math.PI/2;
    const inner=g.radius*.15, outer=g.radius*.98;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);
    ctx.lineTo(Math.cos(a)*outer,Math.sin(a)*outer);
    ctx.strokeStyle=i%2?"rgba(98,215,215,.13)":"rgba(244,196,106,.13)";
    ctx.stroke();
  }

  const visual=state.axisVisualOffset??state.axisOffset;
  const misaligned=Math.abs(mod(visual,state.sectors))>.001;
  ctx.rotate(visual/state.sectors*Math.PI*2);
  ctx.beginPath();ctx.moveTo(-g.radius*.98,0);ctx.lineTo(g.radius*.98,0);
  ctx.moveTo(0,-g.radius*.98);ctx.lineTo(0,g.radius*.98);
  ctx.strokeStyle=misaligned?`rgba(255,78,94,${.65+.25*Math.sin(performance.now()/180)})`:"rgba(235,214,158,.25)";
  ctx.lineWidth=misaligned?3:1.5;ctx.setLineDash([5,8]);ctx.stroke();
  if(state.axisSecondary){
    ctx.rotate(state.axisSecondary/state.sectors*Math.PI*2);
    ctx.beginPath();ctx.moveTo(-g.radius*.92,0);ctx.lineTo(g.radius*.92,0);
    ctx.strokeStyle="rgba(239,113,136,.22)";ctx.stroke();
  }
  if(state.axisTertiary){
    ctx.rotate(state.axisTertiary/state.sectors*Math.PI*2);
    ctx.beginPath();ctx.moveTo(-g.radius*.86,0);ctx.lineTo(g.radius*.86,0);
    ctx.strokeStyle="rgba(169,139,232,.18)";ctx.stroke();
  }
  ctx.restore();
}

function drawMenuShimmer(g) {
  const t=performance.now()/6500;
  ctx.save();
  ctx.globalCompositeOperation="screen";
  ctx.translate(g.cx,g.cy);
  ctx.rotate(t*.08);
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6+t*.12;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle)*g.radius*.12,Math.sin(angle)*g.radius*.12);
    ctx.lineTo(Math.cos(angle+0.18)*g.radius*.82,Math.sin(angle+0.18)*g.radius*.82);
    ctx.lineTo(Math.cos(angle+0.32)*g.radius*.82,Math.sin(angle+0.32)*g.radius*.82);
    ctx.closePath();
    ctx.fillStyle=`hsla(${210+i*18+Math.sin(t)*25},70%,62%,${0.025+0.018*Math.sin(t+i)})`;
    ctx.fill();
  }
  ctx.restore();
}

function drawVictory(g) {
  if(!victoryStart)victoryStart=performance.now();
  const elapsed=performance.now()-victoryStart;
  if(victoryParticles.length===0){
    for(let i=0;i<80;i++){
      const angle=Math.random()*Math.PI*2;
      const speed=1+Math.random()*3;
      victoryParticles.push({angle,speed,phase:Math.random()*Math.PI*2,color:Object.values(COLORS)[i%4].hex});
    }
  }
  ctx.save();
  ctx.translate(g.cx,g.cy);
  victoryParticles.forEach((p,i)=>{
    const t=elapsed/900;
    const r=(p.speed*28*t)% (g.radius*.95);
    const angle=p.angle+t*(i%2?.8:-.8);
    ctx.beginPath();ctx.arc(Math.cos(angle)*r,Math.sin(angle)*r,2+Math.sin(p.phase+t)*1.5,0,Math.PI*2);
    ctx.fillStyle=p.color;ctx.globalAlpha=Math.max(0,1-t/3);ctx.fill();
  });
  ctx.globalAlpha=Math.min(1,elapsed/700);
  ctx.beginPath();ctx.arc(0,0,g.radius*(.18+(.08*Math.sin(elapsed/180))),0,Math.PI*2);
  ctx.strokeStyle="#fff1af";ctx.lineWidth=3;ctx.shadowColor="#f4ca70";ctx.shadowBlur=30;ctx.stroke();
  ctx.restore();
}

function drawRelays(g) {
  state.relays.forEach((relay,index)=>{
    const r=railRadius(g,relay.rail);
    const p=polar(g.cx,g.cy,r,relay.angle);
    const col=COLORS[relay.charge].hex;
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.beginPath();
    ctx.arc(0,0,relay===state.relays[0]?13:11,0,Math.PI*2);
    ctx.fillStyle=relay.synced?"rgba(108,215,185,.3)":relay.masterActive?"rgba(246,202,112,.25)":`rgba(20,25,45,.95)`;
    ctx.fill();
    ctx.strokeStyle=relay.synced?"#83e3c8":relay.masterActive?"#fff1a6":"#f1c66f";ctx.lineWidth=relay.synced?3:2;ctx.stroke();
    ctx.beginPath();
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      const x=Math.cos(a)*6,y=Math.sin(a)*6;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.closePath();ctx.strokeStyle=col;ctx.globalAlpha=.7;ctx.stroke();
    ctx.restore();

    ctx.fillStyle=relay.synced?"#83e3c8":"#8d99bb";
    ctx.font="9px monospace";ctx.textAlign="center";
    ctx.fillText(relay.synced?"✓":`T${relay.angle+1} · B${relay.beat===beat?"*":relay.beat}`,p.x,p.y+25);
  });
  if(masterRelayActive&&state.masterRelay){
    const relay=state.masterRelay,r=railRadius(g,relay.rail),p=polar(g.cx,g.cy,r,relay.angle);
    ctx.save();ctx.translate(p.x,p.y);
    ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);
    ctx.fillStyle=relay.synced?"rgba(108,215,185,.35)": "rgba(246,202,112,.2)";
    ctx.fill();ctx.strokeStyle=relay.synced?"#83e3c8":"#fff1a6";ctx.lineWidth=3;ctx.stroke();
    ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fillStyle="#f6ca70";ctx.fill();
    ctx.restore();
  }
  drawRelayEffects(g);
}

function drawRelayEffects(g) {
  const now=performance.now();
  relayEffects=relayEffects.filter(effect=>now-effect.start<900);
  relayEffects.forEach(effect=>{
    const relay=effect.relayId==="master"?state.masterRelay:state.relays.find(r=>r.id===effect.relayId);
    if(!relay)return;
    const r=railRadius(g,relay.rail),p=polar(g.cx,g.cy,r,relay.angle);
    const age=(now-effect.start)/900;
    ctx.save();ctx.translate(p.x,p.y);
    ctx.beginPath();ctx.arc(0,0,18+age*55,0,Math.PI*2);
    ctx.strokeStyle=`rgba(255,233,158,${1-age})`;ctx.lineWidth=5*(1-age);ctx.stroke();
    for(let i=0;i<18;i++){
      const angle=i/18*Math.PI*2,dist=12+age*65;
      ctx.beginPath();ctx.arc(Math.cos(angle)*dist,Math.sin(angle)*dist,2*(1-age)+1,0,Math.PI*2);
      ctx.fillStyle=i%2?"#fff1a6":"#76ddd7";ctx.fill();
    }
    ctx.restore();
  });
}

function drawShards(g) {
  state.shards.forEach(shard=>{
    const r=railRadius(g,shard.rail);
    const a=effectiveAngle(shard);
    const p=polar(g.cx,g.cy,r,a);
    const col=COLORS[shard.charge];
    ctx.save();
    ctx.translate(p.x,p.y);
    if(selectedId===shard.id){
      ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);
      ctx.strokeStyle="#fff2c4";ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.stroke();
    }
    ctx.shadowColor=col.glow;ctx.shadowBlur=18;
    ctx.beginPath();
    for(let i=0;i<6;i++){
      const angle=i*Math.PI/3+Math.PI/6;
      const radius=shard.split?10:12;
      const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.closePath();ctx.fillStyle=col.hex;ctx.fill();
    ctx.shadowBlur=0;ctx.strokeStyle="rgba(255,255,255,.8)";ctx.lineWidth=1;ctx.stroke();
    ctx.restore();
  });
}

function drawBeatCenter(g) {
  ctx.save();
  ctx.translate(g.cx,g.cy);
  const interval=state.beatInterval||1400;
  const progress=((beatAccumulator%interval)/interval);
  const windowStart=.72,windowEnd=.94;
  ctx.beginPath();ctx.arc(0,0,g.radius*.18,-Math.PI/2,-Math.PI/2+Math.PI*2);
  ctx.strokeStyle="#384766";ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,g.radius*.18,-Math.PI/2+windowStart*Math.PI*2,-Math.PI/2+windowEnd*Math.PI*2);
  ctx.strokeStyle="#77e2be";ctx.lineWidth=7;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,g.radius*.18,-Math.PI/2,-Math.PI/2+progress*Math.PI*2);
  ctx.strokeStyle=penaltyUntil>performance.now()?"#ff4057":"#f1ce83";ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,g.radius*.18,0,Math.PI*2);
  ctx.fillStyle=penaltyUntil>performance.now()?"rgba(90,12,28,.92)":"#11172b";ctx.fill();ctx.strokeStyle="#7181aa";ctx.stroke();
  ctx.fillStyle="#f1ce83";ctx.font="bold 18px Georgia";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(String(beat),0,1);
  const remaining=Math.max(0,(interval-beatAccumulator)/1000);
  ctx.fillStyle="#9da9cb";ctx.font="9px monospace";
  ctx.fillText(`${remaining.toFixed(1)}s`,0,g.radius*.14);
  ctx.restore();
}

function updateUI() {
  if (!state) return;
  if($("scoreValue"))$("scoreValue").textContent=score;
  if($("movesRemaining"))$("movesRemaining").textContent=state.adjustmentMoves===null?"Unlimited":state.adjustmentMoves;
  if($("levelProgress"))$("levelProgress").textContent=`${levelIndex+1} / ${LEVELS.length}`;
  if($("levelProgressBar"))$("levelProgressBar").style.width=`${((levelIndex+1)/LEVELS.length)*100}%`;
  const synced=state.relays.filter(r=>r.synced).length;
  $("relayCount").textContent=`${synced} / ${state.relays.length}`;
  $("relayProgress").style.width=`${synced/state.relays.length*100}%`;
  $("levelName").textContent=state.name;
  const axesAligned=state.axisOffset===0&&(state.axisSecondary||0)===0&&(state.axisTertiary||0)===0;
  const moves=state.adjustmentMoves!==null?` · ${state.adjustmentMoves} moves`:"";
  const angle=Math.round((state.axisVisualOffset??state.axisOffset)/state.sectors*360);
  $("axisStatus").textContent=(axesAligned?"Aligned":"Misaligned")+` · ${angle}°`+moves;
  $("axisStatus").className=axesAligned?"aligned":"";
  $("beatDots").innerHTML="";
  for(let i=0;i<4;i++){
    const dot=document.createElement("i");dot.className="beat-dot"+(i===beat?" active":"");
    $("beatDots").appendChild(dot);
  }
  $("relayList").innerHTML="";
  state.relays.forEach(r=>{
    const row=document.createElement("div");row.className="relay-row"+(r.synced?" synced":"");
    row.innerHTML=`<i class="relay-swatch" style="background:${COLORS[r.charge].hex};color:${COLORS[r.charge].hex}"></i>
      <div><b>${r.charge} · R${r.rail} S${r.angle+1}</b><small>stagger ${r.beat}</small></div>
      <span class="phase">${r.synced?"SYNC":"◆"}</span>`;
    $("relayList").appendChild(row);
  });
  $("legend").innerHTML=Object.entries(COLORS).map(([name,c])=>`<div class="legend-row"><i class="legend-dot" style="background:${c.hex};color:${c.hex}"></i>${name}</div>`).join("");
  const sel=state.shards.find(s=>s.id===selectedId);
  $("selectedName").textContent=sel?`${sel.charge} shard · R${sel.rail} S${effectiveAngle(sel)+1}`:"None";
  draw();
}

function canPlaceCharge(charge,rail,excludeId) {
  return !state.shards.some(s=>s.id!==excludeId && s.charge===charge && s.rail===rail);
}

function toast(message) {
  const el=$("toast");el.textContent=message;el.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1800);
}

function moveSelectedRail(delta) {
  const s=state.shards.find(x=>x.id===selectedId); if(!s)return;
  const target=s.rail+delta;
  if(target<1||target>state.rails){toast("No rail beyond the rose boundary");return;}
  if(!canPlaceCharge(s.charge,target,s.id)){toast("That rail already holds this charge");return;}
  if(!spendMove())return;
  s.rail=target;updateUI();
}

function rotateSelected(delta) {
  const s=state.shards.find(x=>x.id===selectedId); if(!s)return;
  if(!spendMove())return;
  s.angle=mod(s.angle+delta,state.sectors);updateUI();
}

function splitSelected() {
  const s=state.shards.find(x=>x.id===selectedId);if(!s)return;
  if(state.shards.filter(x=>x.origin===s.origin).length>=2){toast("This shard family has already split");return;}
  const choices=[s.rail-1,s.rail+1].filter(r=>r>=1&&r<=state.rails&&canPlaceCharge(s.charge,r,s.id));
  if(!choices.length){toast("No valid adjacent rail");return;}
  let target=choices.includes(s.rail+1)?s.rail+1:choices[0];
  const uniqueId=`${s.origin}-split-${Date.now()}`;
  const clone={...s,id:uniqueId,rail:target,angle:mod(-s.angle+2*(state.axisOffset||0),state.sectors),mirror:true,split:true};
  const proposed=[...state.shards,clone];
  const conflict=proposed.some((a,i)=>proposed.some((b,j)=>j>i&&a.charge===b.charge&&a.rail===b.rail));
  if(conflict){toast("Split rejected: charge conflict");return;}
  if(!spendMove())return;
  state.shards.push(clone);selectedId=clone.id;
  tone(480,.09);toast("Symmetry shard split");updateUI();
}

function realign() {
  if(!spendMove())return;
  state.axisTarget=0;state.axisSecondary=0;state.axisTertiary=0;tone(320,.12);toast("Symmetry axes realigning");updateUI();
}

function spendMove() {
  if(state.adjustmentMoves===null)return true;
  if(state.adjustmentMoves<=0){toast("Adjustment move budget exhausted");return false;}
  state.adjustmentMoves--;levelMoves++;
  if(state.adjustmentMoves<=0)checkGameOver("No moves left");
  return true;
}

function checkGameOver(reason) {
  if(gameState!==GAME_STATES.PLAYING)return;
  sfx("lose");
  if($("gameOverReason"))$("gameOverReason").textContent=reason;
  if($("gameOverScore"))$("gameOverScore").textContent=score;
  setGameState(GAME_STATES.GAME_OVER);
  paused=true;
}

function syncRelays() {
  let newly=0;
  state.relays.forEach(r=>{
    if(r.synced||r.beat!==beat)return;
    if(state.sequence){
      const next=state.relays.findIndex(relay=>!relay.synced);
      if(next<0||r!==state.relays[next])return;
    }
    const match=state.shards.some(s=>s.charge===r.charge&&s.rail===r.rail&&effectiveAngle(s)===r.angle);
    if(match){r.synced=true;newly++;relayEffects.push({relayId:r.id,start:performance.now()});tone(660,.14);}
  });
  if(newly) toast(`${newly} relay${newly>1?"s":""} synchronized`);
  updateUI();
  activateMasterRelay();
  if(state.relays.every(r=>r.synced)&&(!state.masterRelay||state.masterRelay.synced)) finishLevel();
}

function activateMasterRelay() {
  if(state.relays.every(r=>r.synced)&&!masterRelayActive){
    masterRelayActive=true;
    state.masterRelay={id:"master",charge:"gold",rail:2,angle:0,beat:beat,master:true,synced:false};
    toast("Master relay activated");
  }
}

function syncSelectedRelay() {
  if(!state)return;
  const interval=state.beatInterval||1400;
  const progress=((beatAccumulator%interval)/interval);
  if(progress<.72||progress>.94){
    score-=100;failedSyncs++;penaltyUntil=performance.now()+650;
    toast("Penalty — outside success window");shakeUntil=performance.now()+650;
    if($("scoreValue"))$("scoreValue").textContent=score;
    if(failedSyncs>=5){checkGameOver("Too many failed sync attempts");return;}
    draw();return;
  }
  if(masterRelayActive&&state.masterRelay&&!state.masterRelay.synced&&state.relays.every(r=>r.synced)){
    const master=state.masterRelay;
    const match=state.shards.some(s=>s.charge==="amber"&&s.rail===master.rail&&effectiveAngle(s)===master.angle);
    if(!match){failedSyncs++;score-=100;toast("Master relay target is not aligned");if(failedSyncs>=5)checkGameOver("Too many failed sync attempts");return;}
    master.synced=true;
    score+=500;
    relayEffects.push({relayId:"master",start:performance.now()});
    tone(880,.22);toast("Master relay synchronized");updateUI();finishLevel();
    return;
  }
  const relay=state.relays.find(r=>!r.synced&&r.beat===beat);
  if(!relay){failedSyncs++;score-=100;toast("No relay awaits this beat");if(failedSyncs>=5)checkGameOver("Too many failed sync attempts");return;}
  if(state.sequence){
    const first=state.relays.find(r=>!r.synced);
    if(first&&relay.id!==first.id){failedSyncs++;score-=100;toast("Complete relays in sequence");if(failedSyncs>=5)checkGameOver("Too many failed sync attempts");return;}
  }
  const match=state.shards.some(s=>s.charge===relay.charge&&s.rail===relay.rail&&effectiveAngle(s)===relay.angle);
  if(!match){failedSyncs++;score-=100;toast("Relay target is not aligned");if(failedSyncs>=5)checkGameOver("Too many failed sync attempts");return;}
  relay.synced=true;
  score+=250;
  relayEffects.push({relayId:relay.id,start:performance.now()});
  tone(660,.14);toast("Relay synchronized");updateUI();activateMasterRelay();
  if(masterRelayActive&&state.masterRelay&&state.masterRelay.synced)finishLevel();
}

function finishLevel() {
  paused=true;
  sfx(levelIndex===LEVELS.length-1?"win":"sync");
  if(levelIndex===LEVELS.length-1){
    $("victoryScore").textContent=score;
    setGameState(GAME_STATES.VICTORY);
  }else setGameState(GAME_STATES.LEVEL_COMPLETE);
  localStorage.setItem("kaleidoContinue",String(Math.min(levelIndex+1,LEVELS.length-1)));
  if(levelIndex<LEVELS.length-1){
    const limit=state.moveLimit||state.adjustmentMoves||1;
    const used=levelMoves;
    const stars=score>=500&&used<=limit*.5?3:score>=250?2:1;
    $("completeScore").textContent=score;
    $("completeMoves").textContent=used;
    $("completeStars").textContent=["","★ ☆ ☆","★ ★ ☆","★ ★ ★"][stars];
  }
  if(levelIndex===LEVELS.length-1){
    victoryActive=true;
    victoryStart=0;
    victoryParticles=[];
  }
  setTimeout(()=>{
    $("resultOverlay").classList.remove("hidden");
    const last=levelIndex===LEVELS.length-1;
    $("resultKicker").textContent=last?"ALL WINDOWS COMPLETE":"CHRONOGRAPH COMPLETE";
    $("resultTitle").textContent=last?"Master harmony restored":"Window synchronized";
    $("resultText").textContent=last?"Every rose window now turns in perfect time.":"The lattice holds. Advance to the next symmetry.";
    $("nextBtn").textContent=last?"Play again":"Next lattice";
  },500);
}

function tick(now,delta) {
  const dt=delta;
  if(state){
    const target=state.axisTarget??state.axisOffset;
    let difference=target-(state.axisVisualOffset??state.axisOffset);
    if(difference>state.sectors/2)difference-=state.sectors;
    if(difference<-state.sectors/2)difference+=state.sectors;
    if(Math.abs(difference)<.02){
      state.axisVisualOffset=target;
      state.axisOffset=target;
    }else{
      const step=difference*(1-Math.pow(.001,dt/300));
      state.axisVisualOffset=(state.axisVisualOffset??state.axisOffset)+step;
      state.axisOffset=(state.axisOffset+step)%state.sectors;
    }
  }
  if(gameState===GAME_STATES.PLAYING&&!paused){
    beatAccumulator+=dt;
    if(beatAccumulator>=state.beatInterval){
      beatAccumulator-=state.beatInterval;
      beat=(beat+1)%4;
      if(state.rotatingAxis){
        state.axisTarget=mod((state.axisTarget??state.axisOffset)+1,state.sectors);
        state.axisOffset=state.axisTarget;
      }
      if(state.rapidlyShifting){
        state.axisTarget=mod((state.axisTarget??state.axisOffset)+1,state.sectors);
        state.axisOffset=state.axisTarget;
        state.axisSecondary=mod(state.axisSecondary-1,state.sectors);
        state.axisTertiary=mod(state.axisTertiary+2,state.sectors);
      }
      validateGameplayConflicts();
      syncRelays();updateUI();
    }
  }
  draw();
}

function validateGameplayConflicts() {
  for(let i=0;i<state.shards.length;i++){
    for(let j=i+1;j<state.shards.length;j++){
      const a=state.shards[i],b=state.shards[j];
      if(a.charge===b.charge&&a.rail===b.rail){warnConflict(`rail-${a.rail}`,a.id,b.id);return false;}
    }
  }
  return true;
}

function tone(freq,duration) {
  if(!sound)return;
  try{
    const ac=tone.ac||(tone.ac=new (window.AudioContext||window.webkitAudioContext)());
    const osc=ac.createOscillator(),gain=ac.createGain();
    osc.frequency.value=freq;osc.type="sine";gain.gain.setValueAtTime(.035,ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,ac.currentTime+duration);
    osc.connect(gain).connect(ac.destination);osc.start();osc.stop(ac.currentTime+duration);
  }catch{}
}

canvas.addEventListener("click",e=>{
  const rect=canvas.getBoundingClientRect(),g=boardGeometry();
  const x=(e.clientX-rect.left)*g.w/rect.width;
  const y=(e.clientY-rect.top)*g.h/rect.height;
  let testHit=null,testDistance=24*24;
  TEST_NODES.forEach(node=>{
    if(!node.displayPoint)return;
    const d=(node.displayPoint.x-x)**2+(node.displayPoint.y-y)**2;
    if(d<testDistance){testDistance=d;testHit=node;}
  });
  if(testHit){selectedTestNodeId=testHit.id;draw();tone(220,.05);return;}
  let closest=null,best=24*24;
  state.shards.forEach(s=>{
    const p=polar(g.cx,g.cy,railRadius(g,s.rail),effectiveAngle(s));
    const d=(p.x-x)**2+(p.y-y)**2;
    if(d<best){best=d;closest=s;}
  });
  if(closest){selectedId=closest.id;updateUI();tone(220,.05);}
});

$("rotateLeft").onclick=()=>rotateSelected(-1);
$("rotateRight").onclick=()=>rotateSelected(1);
$("railOut").onclick=()=>moveSelectedRail(-1);
$("railIn").onclick=()=>moveSelectedRail(1);
$("splitBtn").onclick=splitSelected;
$("realignBtn").onclick=realign;
$("syncBtn").onclick=syncSelectedRelay;
$("restartBtn").onclick=()=>resetLevel();
$("resetBtn").onclick=resetLevel;
$("pauseBtn").onclick=()=>{
  paused=!paused;$("pauseBtn").textContent=paused?"Resume chronograph":"Pause chronograph";
};
$("soundBtn").onclick=()=>{$("soundBtn").textContent=sound?"♪":"×";sound=!sound;};
$("helpBtn").onclick=()=> $("helpDialog").showModal();
$("closeHelp").onclick=()=> $("helpDialog").close();
$("nextBtn").onclick=()=>{
  if(levelIndex===LEVELS.length-1)levelIndex=0;else levelIndex++;
  resetLevel();
  setGameState(GAME_STATES.PLAYING);
};

window.addEventListener("keydown",e=>{
  if(e.key.toLowerCase()==="p"||e.key==="Escape"){
    e.preventDefault();
    if(gameState===GAME_STATES.PLAYING)setGameState(GAME_STATES.PAUSED);
    else if(gameState===GAME_STATES.PAUSED)setGameState(GAME_STATES.PLAYING);
    return;
  }
  if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","r","s","Tab"].includes(e.key))e.preventDefault();
  if(e.key==="ArrowLeft")moveTestNodeRailSlot(0,-1);
  if(e.key==="ArrowRight")moveTestNodeRailSlot(0,1);
  if(e.key==="ArrowUp")moveTestNodeRailSlot(-1,0);
  if(e.key==="ArrowDown")moveTestNodeRailSlot(1,0);
  if(e.key==="Tab"){
    const index=TEST_NODES.findIndex(n=>n.id===selectedTestNodeId);
    selectedTestNodeId=TEST_NODES[(index+(e.shiftKey?-1:1)+TEST_NODES.length)%TEST_NODES.length].id;
    draw();
  }
  if(e.key.toLowerCase()==="r")realign();
  if(e.key.toLowerCase()==="s")splitSelected();
});

window.addEventListener("resize",resizeCanvas);
resetLevel();
resizeCanvas();
buildLevelSelect();
$("playBtn").onclick=()=>startLevel(0);
$("continueBtn").onclick=()=>{
  const saved=Number(localStorage.getItem("kaleidoContinue")||"0");
  startLevel(Math.min(saved,LEVELS.length-1));
};
$("levelSelectBtn").onclick=()=>setGameState(GAME_STATES.LEVEL_SELECT);
$("levelSelectBack").onclick=()=>setGameState(GAME_STATES.MENU);
$("resumeBtn").onclick=()=>setGameState(GAME_STATES.PLAYING);
$("pauseMenuBtn").onclick=()=>setGameState(GAME_STATES.MENU);
$("victoryRestartBtn").onclick=()=>startLevel(0);
$("victoryMenuBtn").onclick=()=>setGameState(GAME_STATES.MENU);
$("nextLevelBtn").onclick=()=>{
  if(levelIndex<LEVELS.length-1)startLevel(levelIndex+1);
};
$("completeRestartBtn").onclick=()=>startLevel(levelIndex);
$("completeMenuBtn").onclick=()=>setGameState(GAME_STATES.MENU);
$("gameOverRestartBtn").onclick=()=>startLevel(levelIndex);
$("gameOverMenuBtn").onclick=()=>setGameState(GAME_STATES.MENU);
$("pauseBtn").onclick=()=>{
  if(gameState===GAME_STATES.PLAYING)setGameState(GAME_STATES.PAUSED);
};
window.KC_ENGINE.start(tick);
