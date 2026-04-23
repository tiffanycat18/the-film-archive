/* =====================================================================
   THE FILM ARCHIVE — script.js
   Edit only STRIP_PHOTOS below. Engine is below the divider.
===================================================================== */
const STRIP_PHOTOS = {
  0: [
    "strip-0/1.jpg","strip-0/2.jpg","strip-0/3.jpg","strip-0/4.jpg","strip-0/5.jpg",
    "strip-0/6.jpg","strip-0/7.jpg","strip-0/8.jpg","strip-0/9.jpg","strip-0/10.jpg",
    "strip-0/11.jpg","strip-0/12.jpg","strip-0/13.jpg","strip-0/14.jpg","strip-0/15.jpg",
    "strip-0/16.jpg","strip-0/17.jpg","strip-0/18.jpg","strip-0/19.jpg","strip-0/20.jpg",
    "strip-0/21.jpg","strip-0/22.jpg","strip-0/23.jpg","strip-0/24.jpg","strip-0/25.jpg",
    "strip-0/26.jpg","strip-0/27.jpg","strip-0/28.jpg","strip-0/29.jpg","strip-0/30.jpg"
  ],
  1: [
    "strip-1/1.jpg","strip-1/2.jpg","strip-1/3.jpg","strip-1/4.jpg","strip-1/5.jpg",
    "strip-1/6.jpg","strip-1/7.jpg","strip-1/8.jpg","strip-1/9.jpg","strip-1/10.jpg",
    "strip-1/11.jpg","strip-1/12.jpg","strip-1/13.jpg","strip-1/14.jpg","strip-1/15.jpg",
    "strip-1/16.jpg","strip-1/17.jpg","strip-1/18.jpg","strip-1/19.jpg","strip-1/20.jpg",
    "strip-1/21.jpg","strip-1/22.jpg","strip-1/23.jpg","strip-1/24.jpg","strip-1/25.jpg",
    "strip-1/26.jpg","strip-1/27.jpg","strip-1/28.jpg","strip-1/29.jpg","strip-1/30.jpg"
  ],
  2: [
    "strip-2/1.jpg","strip-2/2.jpg","strip-2/3.jpg","strip-2/4.jpg","strip-2/5.jpg",
    "strip-2/6.jpg","strip-2/7.jpg","strip-2/8.jpg","strip-2/9.jpg","strip-2/10.jpg",
    "strip-2/11.jpg","strip-2/12.jpg","strip-2/13.jpg","strip-2/14.jpg","strip-2/15.jpg",
    "strip-2/16.jpg","strip-2/17.jpg","strip-2/18.jpg","strip-2/19.jpg","strip-2/20.jpg",
    "strip-2/21.jpg","strip-2/22.jpg","strip-2/23.jpg","strip-2/24.jpg","strip-2/25.jpg",
    "strip-2/26.jpg","strip-2/27.jpg","strip-2/28.jpg","strip-2/29.jpg","strip-2/30.jpg"
  ],
  3: [
    "strip-3/1.jpg","strip-3/2.jpg","strip-3/3.jpg","strip-3/4.jpg","strip-3/5.jpg",
    "strip-3/6.jpg","strip-3/7.jpg","strip-3/8.jpg","strip-3/9.jpg","strip-3/10.jpg",
    "strip-3/11.jpg","strip-3/12.jpg","strip-3/13.jpg","strip-3/14.jpg","strip-3/15.jpg",
    "strip-3/16.jpg","strip-3/17.jpg","strip-3/18.jpg","strip-3/19.jpg","strip-3/20.jpg",
    "strip-3/21.jpg","strip-3/22.jpg","strip-3/23.jpg","strip-3/24.jpg","strip-3/25.jpg",
    "strip-3/26.jpg","strip-3/27.jpg","strip-3/28.jpg","strip-3/29.jpg","strip-3/30.jpg"
  ],
  4: [
    "strip-4/1.jpg","strip-4/2.jpg","strip-4/3.jpg","strip-4/4.jpg","strip-4/5.jpg",
    "strip-4/6.jpg","strip-4/7.jpg","strip-4/8.jpg","strip-4/9.jpg","strip-4/10.jpg",
    "strip-4/11.jpg","strip-4/12.jpg","strip-4/13.jpg","strip-4/14.jpg","strip-4/15.jpg",
    "strip-4/16.jpg","strip-4/17.jpg","strip-4/18.jpg","strip-4/19.jpg","strip-4/20.jpg",
    "strip-4/21.jpg","strip-4/22.jpg","strip-4/23.jpg","strip-4/24.jpg","strip-4/25.jpg",
    "strip-4/26.jpg","strip-4/27.jpg","strip-4/28.jpg","strip-4/29.jpg","strip-4/30.jpg"
  ],
  5: [
    "strip-5/1.jpg","strip-5/2.jpg","strip-5/3.jpg","strip-5/4.jpg","strip-5/5.jpg",
    "strip-5/6.jpg","strip-5/7.jpg","strip-5/8.jpg","strip-5/9.jpg","strip-5/10.jpg",
    "strip-5/11.jpg","strip-5/12.jpg","strip-5/13.jpg","strip-5/14.jpg","strip-5/15.jpg",
    "strip-5/16.jpg","strip-5/17.jpg","strip-5/18.jpg","strip-5/19.jpg","strip-5/20.jpg",
    "strip-5/21.jpg","strip-5/22.jpg","strip-5/23.jpg","strip-5/24.jpg","strip-5/25.jpg",
    "strip-5/26.jpg","strip-5/27.jpg","strip-5/28.jpg","strip-5/29.jpg","strip-5/30.jpg"
  ],
  6: [
    "strip-6/1.jpg","strip-6/2.jpg","strip-6/3.jpg","strip-6/4.jpg","strip-6/5.jpg",
    "strip-6/6.jpg","strip-6/7.jpg","strip-6/8.jpg","strip-6/9.jpg","strip-6/10.jpg",
    "strip-6/11.jpg","strip-6/12.jpg","strip-6/13.jpg","strip-6/14.jpg","strip-6/15.jpg",
    "strip-6/16.jpg","strip-6/17.jpg","strip-6/18.jpg","strip-6/19.jpg","strip-6/20.jpg",
    "strip-6/21.jpg","strip-6/22.jpg","strip-6/23.jpg","strip-6/24.jpg","strip-6/25.jpg",
    "strip-6/26.jpg","strip-6/27.jpg","strip-6/28.jpg","strip-6/29.jpg","strip-6/30.jpg"
  ],
};

/* =====================================================================
   ENGINE — virtual scroller
   
   Only VISIBLE_COUNT frame DOM nodes exist per strip at any time.
   As the strip scrolls, we reposition nodes with absolute left values
   and swap their img.src to whichever logical frame they represent.
   Zero extra image requests. Zero layout thrash.
===================================================================== */

const FRAME_W     = 150;
const SPF         = 38;
const VISIBLE_COUNT = 14; // frames in DOM per strip (screen width ~1920 / 150 + 2 buffer each side)

const FSTOPS   = ['f/1.4','f/1.8','f/2','f/2.8','f/4','f/5.6'];
const SHUTTERS = ['1/30','1/60','1/125','1/250','1/500','1/1000'];
const ISOS     = ['100','200','400','800','1600'];

function seededRand(seed) {
  let s = seed | 0;
  return n => { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return Math.abs(s) % n; };
}
function getMeta(si, fi) {
  const r = seededRand(si * 1009 + fi * 997 + 31);
  const d = new Date(1690000000000 - r(1000000000));
  return {
    fstop:   FSTOPS[r(FSTOPS.length)],
    shutter: SHUTTERS[r(SHUTTERS.length)],
    iso:     ISOS[r(ISOS.length)],
    date:    d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'2-digit'})
  };
}

const S      = [];
let lockedSi = -1;

function setLock(si) { S.forEach(st=>st.el.classList.remove('locked')); lockedSi=si; if(si>=0)S[si].el.classList.add('locked'); }
function clearLock() { setLock(-1); }

/* ── SELECTION ── */
function selectFrame(si, fi) {
  // clear across all strips
  S.forEach(st => { st.selFrame=-1; refreshNodes(S.indexOf(st)); });
  S[si].selFrame = fi;
  refreshNodes(si);
  setLock(si);
}
function deselect() {
  S.forEach((st,i) => { st.selFrame=-1; refreshNodes(i); });
  clearLock();
}

/* ── VIRTUAL NODE UPDATE ──
   Each strip has VISIBLE_COUNT absolutely-positioned frame nodes.
   firstNodeIdx  = which logical frame slot the first node currently shows.
   We figure out which logical frames should be visible given offsetPx,
   then assign each node to the right frame — repositioning and re-src-ing
   only nodes that changed. O(VISIBLE_COUNT) per scroll event, not O(total frames).
*/
function refreshNodes(si) {
  const st     = S[si];
  const photos = STRIP_PHOTOS[si] || [];
  const n      = photos.length || 1;

  // which logical frame index is at the left edge of the viewport?
  const leftFrame = Math.floor(st.offsetPx / FRAME_W);

  for (let slot = 0; slot < VISIBLE_COUNT; slot++) {
    const node     = st.nodes[slot];
    const logicalF = leftFrame + slot;              // which frame index in infinite stream
    const frameIdx = ((logicalF % n) + n) % n;     // wrap into [0..n-1]
    const leftPx   = logicalF * FRAME_W;            // absolute position in infinite belt

    // reposition
    node.style.left = leftPx + 'px';

    // re-src only if changed
    if (node._frameIdx !== frameIdx) {
      node._frameIdx = frameIdx;
      const img = node.querySelector('img');
      if (img && photos.length > 0) img.src = photos[frameIdx];
      const numEl = node.querySelector('.f-num');
      if (numEl) numEl.textContent = String(frameIdx + 1).padStart(2,'0');
      const m = getMeta(si, frameIdx);
      const exifSpans = node.querySelectorAll('.f-exif span');
      if (exifSpans.length >= 7) {
        exifSpans[0].textContent = m.fstop;
        exifSpans[2].textContent = m.shutter;
        exifSpans[4].textContent = 'ISO'+m.iso;
        exifSpans[6].textContent = m.date;
      }
      // selection highlight
      node.classList.toggle('sel', st.selFrame === frameIdx);
    } else {
      // selection state may still have changed even if frame didn't
      node.classList.toggle('sel', st.selFrame === frameIdx);
    }
  }

  // move the container so absolute children sit correctly
  st.beltInner.style.transform   = `translateX(0px)`; // container stays at 0
  st.sprTopInner.style.transform = `translateX(-${st.offsetPx}px)`;
  st.sprBotInner.style.transform = `translateX(-${st.offsetPx}px)`;
  // shift the whole node pool by -offsetPx so frame at leftFrame appears at x=0
  st.nodePool.style.transform = `translateX(-${st.offsetPx}px)`;
}

/* ── ADVANCE ── */
function advance(si, delta) {
  const st = S[si];
  st.acc += delta;
  const steps = Math.trunc(st.acc / SPF);
  if (!steps) return;
  st.acc -= steps * SPF;
  st.offsetPx += steps * FRAME_W;
  // keep offsetPx positive and bounded — wrap at n*FRAME_W
  const n    = (STRIP_PHOTOS[si] || []).length || 1;
  const loop = n * FRAME_W;
  st.offsetPx = ((st.offsetPx % loop) + loop) % loop;
  refreshNodes(si);
}
function advanceAll(delta) { for(let i=0;i<S.length;i++) advance(i,delta); }

/* ── BUILD SPROCKET ROW ── */
function buildSprInner(count) {
  const inner = document.createElement('div'); inner.className='spr-inner';
  const lp = document.createElement('div'); lp.className='spr-pad'; inner.appendChild(lp);
  for (let i=0;i<count;i++) {
    const h=document.createElement('div'); h.className='spr-hole'; inner.appendChild(h);
    const g=document.createElement('div'); g.className='spr-gap';
    g.style.width=(FRAME_W-13-18)+'px'; inner.appendChild(g);
  }
  const rp=document.createElement('div'); rp.className='spr-pad'; inner.appendChild(rp);
  return inner;
}

/* ── BUILD ONE STRIP ── */
function buildStrip(si, stripH) {
  const photos     = STRIP_PHOTOS[si] || [];
  const frameCount = photos.length || 30;
  // sprocket count: enough to always fill screen (screen/FRAME_W + buffer)
  const sprCount   = Math.ceil(window.innerWidth / FRAME_W) + 4;

  const row = document.createElement('div');
  row.className='strip'; row.style.height=stripH+'px'; row.dataset.si=si;

  // sprocket top
  const sprTop=document.createElement('div'); sprTop.className='sprockets';
  const sprTopInner=buildSprInner(sprCount); sprTop.appendChild(sprTopInner); row.appendChild(sprTop);

  // belt — contains only the node pool (VISIBLE_COUNT nodes)
  const belt=document.createElement('div'); belt.className='frames-track';
  const beltInner=document.createElement('div'); beltInner.className='belt-inner';
  beltInner.style.cssText='position:relative;width:100%;height:100%;';

  // node pool — absolutely positioned container that slides
  const nodePool=document.createElement('div');
  nodePool.style.cssText='position:absolute;top:0;left:0;height:100%;will-change:transform;';

  const nodes = [];
  for (let slot=0; slot<VISIBLE_COUNT; slot++) {
    const cell=document.createElement('div');
    cell.className='frame-cell';
    cell.style.cssText=`position:absolute;top:0;left:0;width:${FRAME_W}px;height:100%;`;
    cell._frameIdx=-1;

    const meta=document.createElement('div'); meta.className='f-meta';
    meta.innerHTML=
      `<span class="f-num">01</span>`+
      `<div class="f-exif">`+
        `<span></span><span style="color:#181818">·</span>`+
        `<span></span><span style="color:#181818">·</span>`+
        `<span></span><span style="color:#181818">·</span>`+
        `<span class="gold"></span>`+
      `</div>`;

    const imgWrap=document.createElement('div'); imgWrap.className='f-img';
    if (photos.length>0) {
      const img=document.createElement('img');
      img.alt=''; img.draggable=false;
      img.style.cssText='width:100%;height:100%;object-fit:cover;display:block;';
      imgWrap.appendChild(img);
    } else {
      imgWrap.style.background='#0c0c0c';
    }

    cell.appendChild(meta); cell.appendChild(imgWrap);
    cell.addEventListener('click', e=>{
      e.stopPropagation();
      selectFrame(si, cell._frameIdx);
    });
    nodePool.appendChild(cell);
    nodes.push(cell);
  }

  beltInner.appendChild(nodePool);
  belt.appendChild(beltInner); row.appendChild(belt);

  // sprocket bottom
  const sprBot=document.createElement('div'); sprBot.className='sprockets';
  const sprBotInner=buildSprInner(sprCount); sprBot.appendChild(sprBotInner); row.appendChild(sprBot);

  return { el:row, beltInner, nodePool, sprTopInner, sprBotInner, nodes, frameCount };
}

/* ── EVENTS ── */
document.getElementById('stage').addEventListener('click', e=>{
  if (!e.target.closest('.frame-cell')) deselect();
});

window.addEventListener('wheel', e=>{
  e.preventDefault();
  lockedSi>=0 ? advance(lockedSi,e.deltaY) : advanceAll(e.deltaY);
},{passive:false});

let dragLastY=0, dragSolo=-2;
window.addEventListener('mousedown',e=>{
  if(e.button)return;
  dragLastY=e.clientY;
  const s=e.target.closest('.strip');
  dragSolo=s?parseInt(s.dataset.si,10):-1;
  e.preventDefault();
});
window.addEventListener('mousemove',e=>{
  if(!(e.buttons&1)||dragSolo===-2)return;
  const dy=(dragLastY-e.clientY)*1.6; dragLastY=e.clientY;
  if(!dy)return;
  dragSolo>=0?advance(dragSolo,dy):advanceAll(dy);
});
window.addEventListener('mouseup',()=>{dragSolo=-2;});

let tLastY=0,tSolo=-2;
window.addEventListener('touchstart',e=>{
  tLastY=e.touches[0].clientY;
  const s=e.target.closest('.strip');
  tSolo=s?parseInt(s.dataset.si,10):-1;
},{passive:true});
window.addEventListener('touchmove',e=>{
  e.preventDefault();
  if(tSolo===-2)return;
  const dy=(tLastY-e.touches[0].clientY)*1.6; tLastY=e.touches[0].clientY;
  if(!dy)return;
  tSolo>=0?advance(tSolo,dy):advanceAll(dy);
},{passive:false});
window.addEventListener('touchend',()=>{tSolo=-2;});

/* ── INIT ── */
function init() {
  document.getElementById('stage').innerHTML='';
  S.length=0; lockedSi=-1;

  const numStrips = Object.keys(STRIP_PHOTOS).length || 1;
  const GAP       = 1;
  const stripH    = Math.floor((window.innerHeight-(numStrips-1)*GAP)/numStrips);

  for (let i=0;i<numStrips;i++) {
    const {el,beltInner,nodePool,sprTopInner,sprBotInner,nodes,frameCount} = buildStrip(i,stripH);
    S.push({el,beltInner,nodePool,sprTopInner,sprBotInner,nodes,frameCount,
            offsetPx: i * FRAME_W * 2,  // stagger strips
            acc:0, selFrame:-1});
    document.getElementById('stage').appendChild(el);
    refreshNodes(i); // populate initial frame content
  }
}

window.addEventListener('resize',init);
init();