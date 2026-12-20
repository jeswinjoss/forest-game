/* Forest Realm audio: calm forest ambience + gentle generative music, all synthesised (no audio files).
   Also holds the player settings (volume, quality) shared by every other script. */
const SKEY='forestRealmSet';
const SET=Object.assign({music:.5,amb:.6,sfx:.7,q:'auto',fps:0,mute:0,seen:''},(()=>{try{return JSON.parse(localStorage.getItem(SKEY))||{}}catch(e){return{}}})());
function saveSet(){try{localStorage.setItem(SKEY,JSON.stringify(SET))}catch(e){}}
const AU=(function(){
let ctx,master,mus,amb,sfx,rev,started=false,day=1,muted=!!SET.mute;
const R=(a,b)=>a+Math.random()*(b-a),m2f=m=>440*Math.pow(2,(m-69)/12);
const G=(v,to)=>{const n=ctx.createGain();n.gain.value=v;if(to)n.connect(to);return n};
function noise(sec){const n=(ctx.sampleRate*sec)|0,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
function impulse(sec){const n=(ctx.sampleRate*sec)|0,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function loopNoise(){const s=ctx.createBufferSource();s.buffer=noise(4);s.loop=true;s.start();return s}
function lfo(freq,depth,param){const o=ctx.createOscillator(),g=G(depth,param);o.frequency.value=freq;o.connect(g);o.start()}
function pan(){return ctx.createStereoPanner?ctx.createStereoPanner():null}
/* one soft tone with an envelope. Routed to a bus, with an optional reverb send */
function tone(f,t,a,d,peak,type,bus,wet,det){const o=ctx.createOscillator(),e=ctx.createGain();o.type=type||'sine';o.frequency.value=f;if(det)o.detune.value=det;
e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(peak,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(e);e.connect(bus);if(wet){const w=G(wet,rev);e.connect(w)}o.start(t);o.stop(t+a+d+.1);return e}
/* ---- ambience ---- */
function bed(){
const w=ctx.createBiquadFilter();w.type='lowpass';w.frequency.value=420;w.Q.value=.6;const wg=G(.11,amb);loopNoise().connect(w);w.connect(wg);lfo(.055,.05,wg.gain);lfo(.04,160,w.frequency);
const b1=ctx.createBiquadFilter();b1.type='highpass';b1.frequency.value=900;const b2=ctx.createBiquadFilter();b2.type='lowpass';b2.frequency.value=3200;const bg=G(.016,amb);loopNoise().connect(b1);b1.connect(b2);b2.connect(bg);lfo(.35,.006,bg.gain)}
function bird(){if(!started)return;if(ctx.state=='running'&&!muted&&day>.45){let t=ctx.currentTime+.05;const n=1+(Math.random()*4|0),base=R(2300,4300),p=pan(),out=G(1,amb);if(p){p.pan.value=R(-.8,.8);out.disconnect();out.connect(p);p.connect(amb)}
for(let i=0;i<n;i++){const o=ctx.createOscillator(),e=ctx.createGain(),f=base*R(.9,1.12);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*R(1.25,1.6),t+.07);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.05,t+.015);e.gain.exponentialRampToValueAtTime(.0001,t+.1);o.connect(e);e.connect(out);o.start(t);o.stop(t+.12);t+=R(.1,.19)}}
setTimeout(bird,R(2600,8500))}
function night(){if(!started)return;if(ctx.state=='running'&&!muted&&day<.4){let t=ctx.currentTime+.05;const p=pan(),out=G(1,amb);if(p){p.pan.value=R(-.7,.7);out.disconnect();out.connect(p);p.connect(amb)}
for(let k=0;k<3;k++){for(let i=0;i<5;i++){const o=ctx.createOscillator(),e=ctx.createGain();o.frequency.value=4300+k*40;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.012,t+.004);e.gain.linearRampToValueAtTime(0,t+.02);o.connect(e);e.connect(out);o.start(t);o.stop(t+.03);t+=.045}t+=.12}
if(Math.random()<.18){const s=ctx.currentTime+1;tone(392,s,.12,.5,.05,'sine',amb,.5);tone(330,s+.7,.12,.9,.05,'sine',amb,.5)}}
setTimeout(night,R(1800,4500))}
/* ---- music: slow chords + sparse pentatonic melody ---- */
const CH=[[48,52,55,59,64],[45,52,55,60,64],[41,48,52,57,60],[43,50,55,59,62]],PEN=[67,69,72,74,76,79,81,84];let ci=0,mi=3;
function pad(){if(!started)return;if(ctx.state=='running'&&!muted){const t=ctx.currentTime+.1,c=CH[ci++%CH.length];c.forEach((m,i)=>{const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(mus);const w=G(.34,rev);lp.connect(w);
tone(m2f(m),t,4,7,.02,'sine',lp,0,i%2?6:-6);tone(m2f(m)*2,t,5,6,.006,'triangle',lp,0,-4)})}
setTimeout(pad,11500)}
function melody(){if(!started)return;if(ctx.state=='running'&&!muted){mi=Math.max(0,Math.min(PEN.length-1,mi+((Math.random()*5|0)-2)));const t=ctx.currentTime+.05,f=m2f(PEN[mi]-(day<.4?12:0)),v=day<.4?.04:.055;
tone(f,t,.015,3.6,v,'sine',mus,.8);tone(f*2,t,.01,1.4,v*.25,'triangle',mus,.6);if(Math.random()<.3){tone(m2f(PEN[Math.max(0,mi-1)])*(day<.4?.5:1),t+.55,.015,3,v*.8,'sine',mus,.8)}}
setTimeout(melody,R(2600,6500))}
function start(){if(started){if(ctx&&ctx.state=='suspended')ctx.resume();return}
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{ctx=new AC()}catch(e){return}started=true;
const cmp=ctx.createDynamicsCompressor();master=G(muted?0:1,cmp);cmp.connect(ctx.destination);
rev=ctx.createConvolver();rev.buffer=impulse(3.2);const rg=G(.55,master);rev.connect(rg);
mus=G(SET.music*.9,master);amb=G(SET.amb,master);sfx=G(SET.sfx,master);const ar=G(.22,rev);amb.connect(ar);const mr=G(.3,rev);mus.connect(mr);
bed();setTimeout(bird,1500);setTimeout(night,3000);setTimeout(pad,300);setTimeout(melody,4500);
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend();else if(!muted)ctx.resume()});
if(ctx.state=='suspended')ctx.resume()}
function setVol(){if(!ctx)return;const t=ctx.currentTime;mus.gain.setTargetAtTime(SET.music*.9,t,.1);amb.gain.setTargetAtTime(SET.amb,t,.1);sfx.gain.setTargetAtTime(SET.sfx,t,.1)}
function setMuted(m){muted=!!m;if(!ctx)return;master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.12);if(!muted&&ctx.state=='suspended')ctx.resume()}
function blip(f,d,ty){if(!started||muted||ctx.state!='running')return;d=Math.max(.06,d||.12);tone(f,ctx.currentTime,.006,d,.1,ty||'sine',sfx,.2)}
return{start,setVol,setMuted,blip,setDay:v=>{day=v},get on(){return started}}})();
