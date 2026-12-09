/* MaxChess Game Review — free, local-first review using Stockfish in the browser. */
(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const STORE='maxchess_game_reviews_v1';
 const WORKER_BASE='https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/';
 let worker=null,workerReady=false,workerBusy=false,activeJob=null,queue=[],cancelled=false;
 let currentReview=null,selectedPly=0,reviewGames=[];
 const glyph={wp:'♙',wn:'♘',wb:'♗',wr:'♖',wq:'♕',wk:'♔',bp:'♟',bn:'♞',bb:'♝',br:'♜',bq:'♛',bk:'♚'};
 const safe=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function loadSaved(){try{const a=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(a)?a:[]}catch(_){return[]}}
 function saveSaved(){try{localStorage.setItem(STORE,JSON.stringify(reviewGames.slice(0,100)));return true}catch(_){status('Could not save reviews on this device. Free some browser storage and try again.');return false}}
 function status(msg){const el=$('gameReviewStatus');if(el)el.textContent=msg}
 function ensureWorker(){
  if(worker)return true;
  try{
   const code='self.Module={locateFile:function(p){return "'+WORKER_BASE+'"+p}};importScripts("'+WORKER_BASE+'stockfish-19-lite-single.js");';
   const url=URL.createObjectURL(new Blob([code],{type:'application/javascript'}));
   worker=new Worker(url);
   worker.onmessage=e=>onEngineLine(String(e.data||''));
   worker.onerror=()=>{workerReady=false;status('Stockfish could not start in this browser. You can still replay and save PGNs.');};
   worker.postMessage('uci');
   return true;
  }catch(e){status('This browser could not start the free Stockfish engine.');return false}
 }
 function onEngineLine(line){
  if(line==='uciok'){worker.postMessage('isready');return}
  if(line==='readyok'){workerReady=true;runNext();return}
  if(!activeJob)return;
  if(line.startsWith('info ')&&line.includes(' score ')){
   const m=line.match(/\bscore (cp|mate) (-?\d+)/);
   if(m){const raw=Number(m[2]),turn=activeJob.turn;activeJob.scoreWhite=(m[1]==='mate'?(raw>0?1000:-1000):raw/100)*(turn==='w'?1:-1);activeJob.depth=Number((line.match(/\bdepth (\d+)/)||[])[1]||0);}
  }
  if(line.startsWith('bestmove ')){
   const uci=line.split(/\s+/)[1];
   const result={scoreWhite:activeJob.scoreWhite??0,depth:activeJob.depth||0,bestUci:uci&&uci!=='(none)'?uci:''};
   const done=activeJob.done;activeJob=null;workerBusy=false;done(result);runNext();
  }
 }
 function evaluate(fen,turn){
  return new Promise((resolve,reject)=>{
   if(!ensureWorker()){reject(new Error('Stockfish unavailable'));return}
   queue.push({fen,turn,done:resolve});
   if(!workerReady){return}
   runNext();
  });
 }
 function runNext(){
  if(!workerReady||workerBusy||!queue.length)return;
  activeJob=queue.shift();workerBusy=true;
  worker.postMessage('position fen '+activeJob.fen);
  worker.postMessage('go depth '+(Number($('gameReviewDepth')?.value)||10));
 }
 function cancelQueue(){cancelled=true;queue=[];if(worker&&workerBusy){worker.postMessage('stop')} }
 function getResult(chess){
  if(chess.in_checkmate())return chess.turn()==='w'?'0-1':'1-0';
  if(chess.in_draw())return '1/2-1/2';
  return '*';
 }
 function parseGame(pgn){
  if(!window.Chess)throw new Error('The chess rules library has not loaded. Refresh and try again.');
  const initialFen=(pgn.match(/\[FEN\s+"([^"]+)"\]/i)||[])[1];
  const start=new Chess(initialFen||undefined);
  if(typeof start.load_pgn!=='function'||!start.load_pgn(pgn,{sloppy:true}))throw new Error('That PGN could not be read. Check the move notation and try again.');
  const moves=start.history({verbose:true});
  if(!moves.length)throw new Error('This PGN does not contain any moves yet.');
  return {moves,initialFen:initialFen||new Chess().fen(),result:getResult(start),headers:start.header?start.header():{}};
 }
 function makeReview(pgn,source){
  const parsed=parseGame(pgn);
  const opening=parsed.headers.Opening||(pgn.match(/\[Opening\s+"([^"]+)"\]/i)||[])[1]||'Opening not tagged';
  return {
   id:typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():'review-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),
   date:new Date().toISOString(),
   source:source||'MaxChess game',
   pgn:String(pgn),
   opening,
   moves:parsed.moves,
   initialFen:parsed.initialFen,
   result:parsed.result,
   headers:parsed.headers,
   analysis:[],
   complete:false
  };
 }
 function drawBoard(fen){
  const host=$('gameReviewBoard');if(!host||!window.Chess)return;
  const c=new Chess(fen);let html='<div class="gr-board" role="grid" aria-label="Game review chessboard">';
  const b=c.board();
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=b[r][f],sq='abcdefgh'[f]+(8-r),light=(r+f)%2===0;html+='<div class="gr-square '+(light?'light':'dark')+'" role="gridcell" aria-label="'+sq+(p?', '+(p.color==='w'?'white ':'black ')+p.type:' empty')+'">'+(p?glyph[p.color+p.type]:'')+'</div>'}
  host.innerHTML=html+'</div>';
 }
 function moveList(){
  const host=$('gameReviewMoveList');if(!host||!currentReview)return;
  let html='';
  currentReview.moves.forEach((m,i)=>{
   const a=currentReview.analysis[i],label=a?.label||'Not analyzed';
   html+='<button type="button" class="gr-move '+(i===selectedPly?'selected':'')+'" data-review-ply="'+i+'"><span>'+(Math.floor(i/2)+1)+(m.color==='w'?'.':'…')+'</span><b>'+safe(m.san)+'</b><small>'+safe(label)+'</small></button>';
  });
  host.innerHTML=html||'<p class="muted">No moves found.</p>';
  host.querySelectorAll('[data-review-ply]').forEach(b=>b.addEventListener('click',()=>{selectedPly=Number(b.dataset.reviewPly);showSelected()}));
 }
 function explain(a,m){
  if(a.label==='Missed win')return 'You had a strong winning position, but this move let much of that advantage disappear. Look for forcing moves that keep the win.';
  if(a.label==='Blunder')return 'This move gave away a large amount of evaluation. Compare the suggested move and look for the opponent’s strongest reply.';
  if(a.label==='Mistake')return 'This move noticeably worsened the position. Check what your opponent could do immediately afterward.';
  if(a.label==='Inaccuracy')return 'This move was playable, but a stronger continuation was available. Look for a move that improves your pieces or creates a threat.';
  if(a.label==='Good')return 'A sound move. Compare it with the engine suggestion to see whether there was an even more precise option.';
  if(a.label==='Excellent'||a.label==='Best')return 'Strong choice. It closely matches the engine’s preferred continuation.';
  return 'Compare the position before and after this move. Look for checks, captures, threats, and loose pieces.';
 }
 function showSelected(){
  if(!currentReview)return;
  const a=currentReview.analysis[selectedPly],m=currentReview.moves[selectedPly];
  const c=new Chess(currentReview.initialFen);
  for(let i=0;i<=selectedPly;i++){const x=currentReview.moves[i];try{c.move({from:x.from,to:x.to,promotion:'q'})}catch(_){}}
  drawBoard(c.fen());
  const detail=$('gameReviewMoveDetail');
  if(detail){
   if(!m){detail.textContent='Select a move to see its review.';return}
   detail.innerHTML='<b>Move '+(Math.floor(selectedPly/2)+1)+(m.color==='w'?' White':' Black')+': '+safe(m.san)+'</b>'+
    (a?'<p><strong>'+safe(a.label)+'</strong> · Evaluation loss: '+(a.lossCp/100).toFixed(2)+' pawns</p><p>Best move: <b>'+safe(a.bestSan||'Not available')+'</b></p><p>'+safe(explain(a,m))+'</p>':'<p>This move has not been analyzed yet.</p>');
  }
  const practice=$('gameReviewPractice');
  if(practice){
   const a2=currentReview.analysis[selectedPly],eligible=a2&&a2.bestFen&&a2.bestSan&&a2.label!=='Best'&&a2.label!=='Excellent';
   practice.hidden=!eligible;
   if(eligible){
    practice.innerHTML='<b>♟ Practice this position</b><p>Find the strongest move for '+(m.color==='w'?'White':'Black')+'. The answer is hidden until you solve it or ask for a hint.</p><div id="grPracticeBoard"></div><p id="grPracticeStatus" class="desc" aria-live="polite">Choose a piece, then its destination square.</p><button type="button" class="toolbtn" id="grPracticeHint">Show hint</button>';
    const root=$('grPracticeBoard'),hint=$('grPracticeHint'),msg=$('grPracticeStatus'),startFen=a2.bestFen;let pc=new Chess(startFen),from=null,solved=false;
    const paint=()=>{const b=pc.board();let h='<div class="gr-board" role="grid" aria-label="Practice chessboard">';for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=b[r][f],sq='abcdefgh'[f]+(8-r);h+='<button type="button" class="gr-square '+((r+f)%2===0?'light':'dark')+'" data-practice-square="'+sq+'" aria-label="'+sq+(p?', '+(p.color==='w'?'white ':'black ')+p.type:' empty')+'">'+(p?glyph[p.color+p.type]:'')+'</button>'}root.innerHTML=h+'</div>';root.querySelectorAll('[data-practice-square]').forEach(btn=>btn.addEventListener('click',()=>{if(solved)return;const sq=btn.dataset.practiceSquare,piece=pc.get(sq);if(from){let moved=null;try{moved=pc.move({from,to:sq,promotion:'q'})}catch(_){}if(moved){if(moved.san===a2.bestSan){solved=true;msg.textContent='Correct! '+a2.bestSan+' is the engine’s suggested move. '+explain(a2,m);hint.disabled=true}else{msg.textContent='Not quite. Look for a stronger move, then try again.';pc=new Chess(startFen)}from=null;paint();return}}if(piece&&piece.color===pc.turn()){from=sq;msg.textContent='Now choose a destination square for '+sq+'.'}else{from=null;msg.textContent='Select one of your pieces first.'}}))};
    paint();hint.addEventListener('click',()=>{msg.textContent='Hint: look for forcing moves—checks, captures, and threats. Suggested move: '+a2.bestSan;hint.disabled=true});
   }
  }
  moveList();
 }
 function renderSummary(){
  if(!currentReview)return;
  const rows=currentReview.analysis||[],counts={Best:0,Excellent:0,Good:0,Inaccuracy:0,Mistake:0,Blunder:0,'Missed win':0};
  rows.forEach(a=>{if(counts[a.label]!==undefined)counts[a.label]++});
  const total=rows.length,avg=total?rows.reduce((n,a)=>n+a.lossCp,0)/total:0;
  const score=Math.max(0,Math.round(100-avg*.22));
  currentReview.reviewScore=score;
  const el=$('gameReviewSummary');
  if(el)el.innerHTML='<div class="gr-stat"><b>'+score+'</b><small>MaxChess review score*</small></div>'+Object.keys(counts).map(k=>'<div class="gr-stat"><b>'+counts[k]+'</b><small>'+k+'</small></div>').join('')+'<p class="gr-note">*A simple MaxChess estimate based on engine evaluation changes, not an official rating or universal chess accuracy score.</p>';
  status(currentReview.complete?'Review complete · '+total+' moves analyzed.':('Analyzed '+total+' of '+currentReview.moves.length+' moves.'));
 }
 async function analyzeReview(review){
  if(!window.Chess){status('Chess library unavailable.');return}
  cancelled=false;currentReview=review;currentReview.analysis=[];currentReview.complete=false;selectedPly=0;renderSummary();moveList();
  const depth=Number($('gameReviewDepth')?.value)||10;
  if(!ensureWorker())return;
  const start=new Chess(review.initialFen);
  try{
   for(let i=0;i<review.moves.length;i++){
    if(cancelled)throw new Error('Review paused.');
    const m=review.moves[i],before=start.fen(),turn=start.turn();
    status('Analyzing move '+(i+1)+' of '+review.moves.length+' · Stockfish depth '+depth+'…');
    const pre=await evaluate(before,turn);
    if(cancelled)throw new Error('Review paused.');
    const bestChess=new Chess(before);let bestSan='';
    if(pre.bestUci){try{const bm=bestChess.move({from:pre.bestUci.slice(0,2),to:pre.bestUci.slice(2,4),promotion:pre.bestUci[4]||'q'});bestSan=bm?.san||''}catch(_){}}
    const played=start.move({from:m.from,to:m.to,promotion:'q'});
    if(!played)throw new Error('Could not replay move '+(i+1)+'.');
    const after=await evaluate(start.fen(),start.turn());
    const loss=Math.max(0,Math.round((turn==='w'?pre.scoreWhite-after.scoreWhite:after.scoreWhite-pre.scoreWhite)*100));
    let label=loss<=20?'Best':loss<=50?'Excellent':loss<=100?'Good':loss<=200?'Inaccuracy':loss<=400?'Mistake':'Blunder';
    const moverAdvantage=turn==='w'?pre.scoreWhite:-pre.scoreWhite;
    const afterMoverAdvantage=turn==='w'?after.scoreWhite:-after.scoreWhite;
    if(moverAdvantage>=2.0&&afterMoverAdvantage<=1.0)label='Missed win';
    if(bestSan&&bestSan===m.san&&loss<=20)label='Best';
    review.analysis.push({label,lossCp:loss,bestSan,bestFen:before,depth:Math.min(pre.depth||depth,after.depth||depth)});
    saveSaved();selectedPly=i;renderSummary();moveList();showSelected();
   }
   review.complete=true;review.analyzedAt=new Date().toISOString();saveSaved();renderHistory();renderSummary();renderStats();status('Game Review complete. Your review is saved on this device.');
  }catch(e){status(e.message==='Review paused.'?'Review paused. You can resume it by tapping Analyze again.':'Review stopped: '+e.message);saveSaved();renderHistory()}
 }
 function renderStats(){
  const host=$('gameReviewStats');if(!host)return;
  const done=reviewGames.filter(g=>g.complete&&Array.isArray(g.analysis)&&g.analysis.length);
  if(!done.length){host.innerHTML='<p class="muted">Complete a review to start your improvement statistics.</p>';return}
  const all=done.flatMap(g=>g.analysis),avgLoss=all.reduce((n,a)=>n+(a.lossCp||0),0)/all.length;
  const score=Math.max(0,Math.round(100-avgLoss*.22));
  const counts={Inaccuracy:0,Mistake:0,Blunder:0,'Missed win':0};all.forEach(a=>{if(counts[a.label]!==undefined)counts[a.label]++});
  const common=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];
  const recent=done.slice(0,10),recentScores=recent.map(g=>g.reviewScore??Math.max(0,Math.round(100-g.analysis.reduce((n,a)=>n+(a.lossCp||0),0)/g.analysis.length*.22)));
  const trend=recentScores.length>1?recentScores[0]-recentScores[recentScores.length-1]:0;
  host.innerHTML='<div class="gr-summary"><div class="gr-stat"><b>'+done.length+'</b><small>Games reviewed</small></div><div class="gr-stat"><b>'+score+'</b><small>Overall review score*</small></div><div class="gr-stat"><b>'+counts.Mistake+'</b><small>Mistakes</small></div><div class="gr-stat"><b>'+counts.Blunder+'</b><small>Blunders</small></div><div class="gr-stat"><b>'+(trend>0?'+':'')+trend+'</b><small>Recent score change</small></div></div><p class="desc">Most frequent review area: '+safe(common&&common[1]?common[0]:'No major errors yet')+'. Recent trend compares your newest review with the oldest of your last 10 reviewed games. *MaxChess estimate, not a chess rating.</p>';
  const openings={};done.forEach(g=>{const k=g.opening||'Opening not tagged';if(k==='Opening not tagged')return;(openings[k]??=[]).push(g.reviewScore??0)});
  const list=Object.entries(openings).sort((a,b)=>b[1].length-a[1].length).slice(0,5);
  if(list.length)host.innerHTML+='<h4>Opening performance (from PGN tags)</h4>'+list.map(([k,v])=>'<p class="desc">'+safe(k)+' · '+v.length+' game(s) · average review score '+Math.round(v.reduce((a,b)=>a+b,0)/v.length)+'</p>').join('');
  renderMistakeMuseum(done);
 }
 function renderMistakeMuseum(done){
  const host=$('gameReviewMistakeMuseum');if(!host)return;
  const entries=[];
  done.forEach(g=>(g.analysis||[]).forEach((a,i)=>{
   if(!a||!['Inaccuracy','Mistake','Blunder','Missed win'].includes(a.label))return;
   const m=g.moves?.[i];if(!m)return;
   entries.push({game:g,ply:i,move:m.san,label:a.label,loss:Number(a.lossCp)||0,best:a.bestSan||''});
  }));
  entries.sort((a,b)=>b.loss-a.loss);
  if(!entries.length){host.innerHTML='<p class="muted">Your reviewed games will appear here once Stockfish finds an inaccuracy, mistake, blunder or missed win.</p>';return}
  host.innerHTML=entries.slice(0,8).map((x,i)=>'<div class="gr-history-row"><div><b>'+safe(x.label)+' · '+safe(x.move)+'</b><small>'+safe(x.game.source||'MaxChess game')+' · Move '+(Math.floor(x.ply/2)+1)+(x.ply%2?'…':'')+' · '+(x.loss/100).toFixed(2)+' pawn(s) evaluation change'+(x.best?' · Suggested: '+safe(x.best):'')+'</small></div><button type="button" class="toolbtn" data-museum-review="'+safe(x.game.id)+'" data-museum-ply="'+x.ply+'">Revisit</button></div>').join('');
  host.querySelectorAll('[data-museum-review]').forEach(b=>b.addEventListener('click',()=>{
   const g=reviewGames.find(x=>x.id===b.dataset.museumReview);if(!g)return;
   currentReview=g;selectedPly=Number(b.dataset.museumPly)||0;renderSummary();moveList();showSelected();
   status('Mistake Museum position loaded. Compare your move with the engine suggestion and try the practice board.');
   $('gameReviewPanel')?.scrollIntoView({behavior:'smooth',block:'start'});
  }));
 }
 function renderHistory(){
  renderStats();
  const host=$('gameReviewHistory');if(!host)return;
  if(!reviewGames.length){host.innerHTML='<p class="muted">Your saved reviews will appear here. Finished games on this device are added automatically.</p>';return}
  host.innerHTML=reviewGames.map(g=>'<div class="gr-history-row"><div><b>'+safe(g.source||'MaxChess game')+'</b><small>'+new Date(g.date).toLocaleString()+' · '+g.moves.length+' moves · '+(g.complete?'Reviewed':'Not reviewed')+'</small></div><button type="button" class="toolbtn" data-open-review="'+safe(g.id)+'">Open</button><button type="button" class="toolbtn" data-delete-review="'+safe(g.id)+'" aria-label="Delete review">Delete</button></div>').join('');
  host.querySelectorAll('[data-open-review]').forEach(b=>b.addEventListener('click',()=>{const g=reviewGames.find(x=>x.id===b.dataset.openReview);if(g){currentReview=g;selectedPly=0;renderSummary();moveList();showSelected();status('Saved review loaded. Tap Analyze to run or rerun the engine review.')}}));
  host.querySelectorAll('[data-delete-review]').forEach(b=>b.addEventListener('click',()=>{reviewGames=reviewGames.filter(x=>x.id!==b.dataset.deleteReview);saveSaved();renderHistory()}));
 }
 function addPgn(pgn,source){
  const g=makeReview(pgn,source);
  const exists=reviewGames.find(x=>x.pgn===g.pgn);
  if(exists){currentReview=exists;selectedPly=0;renderSummary();moveList();showSelected();status('This game is already in your review history.');return exists}
  reviewGames.unshift(g);reviewGames=reviewGames.slice(0,100);saveSaved();renderStats();currentReview=g;selectedPly=0;renderHistory();renderSummary();moveList();showSelected();return g;
 }
 function init(){
  if(!$('gameReviewPanel')||!window.Chess)return;
  reviewGames=loadSaved();renderHistory();renderStats();
  $('gameReviewImport').addEventListener('click',()=>{
   try{const pgn=$('gameReviewPGN').value.trim();if(!pgn)throw new Error('Paste a PGN first.');addPgn(pgn,'Imported PGN');status('PGN loaded. Tap Analyze this game to begin.')}
   catch(e){status(e.message)}
  });
  $('gameReviewAnalyze').addEventListener('click',()=>{if(!currentReview){status('Load a PGN or finish a game first.');return}analyzeReview(currentReview)});
  $('gameReviewPause').addEventListener('click',()=>{cancelQueue();status('Stopping analysis…')});
  $('gameReviewNew').addEventListener('click',()=>{currentReview=null;$('gameReviewPGN').value='';$('gameReviewMoveList').innerHTML='';$('gameReviewMoveDetail').textContent='Load a game to begin.';$('gameReviewBoard').innerHTML='';$('gameReviewSummary').innerHTML='';status('Paste a PGN or finish a MaxChess game to begin.')});
  $('gameReviewPGN').addEventListener('input',()=>{});
  window.addEventListener('maxchess:game-finished',e=>{
   const pgn=e.detail?.pgn;if(!pgn)return;
   try{const g=addPgn(pgn,'Finished MaxChess game');status('Your finished game was saved. Tap Analyze this game for a full review.')}catch(err){console.warn('Game Review auto-save:',err)}
  });
  // Also import games saved in the existing Victory Gallery.
  window.addEventListener('maxchess:gallery-updated',()=>{
   try{const a=JSON.parse(localStorage.getItem('maxchess_victory_gallery_v1')||'[]');a.forEach(x=>{if(x.pgn&&!reviewGames.some(g=>g.pgn===x.pgn)){const g=makeReview(x.pgn,'Victory Gallery');reviewGames.unshift(g)}});reviewGames=reviewGames.slice(0,100);saveSaved();renderHistory()}catch(_){}
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();