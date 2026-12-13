const $=s=>document.querySelector(s),AR=1.25,o=[0,0,0],sleep=t=>new Promise(r=>setTimeout(r,t));
const lum=(r,g,b)=>.299*r+.587*g+.114*b;
const sat=(r,g,b,k)=>{const v=lum(r,g,b);o[0]=v+(r-v)*k;o[1]=v+(g-v)*k;o[2]=v+(b-v)*k};
const FX=[
{id:'normal',n:'Asli',c:'#d8d8d8,#8a8a8a'},
{id:'glow',n:'Cerah',c:'#fff3c4,#ffb6c9',fn:(r,g,b)=>{o[0]=r*1.08+18;o[1]=g*1.07+14;o[2]=b*1.05+16}},
{id:'mono',n:'B&W',c:'#eee,#222',fn:(r,g,b)=>{o[0]=o[1]=o[2]=lum(r,g,b)}},
{id:'noir',n:'Noir',c:'#888,#000',vig:1,fn:(r,g,b)=>{o[0]=o[1]=o[2]=(lum(r,g,b)-128)*1.45+118}},
{id:'sepia',n:'Sepia',c:'#e8c99b,#6b4423',fn:(r,g,b)=>{o[0]=r*.393+g*.769+b*.189;o[1]=r*.349+g*.686+b*.168;o[2]=r*.272+g*.534+b*.131}},
{id:'film',n:'Film',c:'#d9b27c,#3b5249',vig:1,fn:(r,g,b)=>{const n=Math.random()*26-13;o[0]=r*.92+28+n;o[1]=g*.88+22+n;o[2]=b*.76+34+n}},
{id:'vivid',n:'Vivid',c:'#ff5f6d,#ffc371',fn:(r,g,b)=>{sat(r,g,b,1.7);o[0]=(o[0]-128)*1.1+128;o[1]=(o[1]-128)*1.1+128;o[2]=(o[2]-128)*1.1+128}},
{id:'warm',n:'Hangat',c:'#ffd29d,#ff8a5c',fn:(r,g,b)=>{o[0]=r*1.12+8;o[1]=g*1.03;o[2]=b*.86}},
{id:'cool',n:'Dingin',c:'#b6e3ff,#4a7bd6',fn:(r,g,b)=>{o[0]=r*.88;o[1]=g*.98;o[2]=b*1.15+12}},
{id:'dream',n:'Dreamy',c:'#ffd6f0,#c9b6ff',fn:(r,g,b)=>{o[0]=r*.78+62;o[1]=g*.76+48;o[2]=b*.82+72}},
{id:'duo',n:'Neon',c:'#2b1055,#ff6ec7',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=43+212*t;o[1]=16+94*t;o[2]=85+114*t}},
{id:'comic',n:'Komik',c:'#ffe14d,#e63946',fn:(r,g,b)=>{sat(r,g,b,1.5);for(let i=0;i<3;i++)o[i]=Math.round(o[i]/64)*64}},
{id:'thermal',n:'Thermal',c:'#2a00a8,#ffe14d',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=255*Math.min(1,v/120);o[1]=255*Math.max(0,(v-100)/155);o[2]=Math.max(0,150*(1-v/110))}},
{id:'glitch',n:'Glitch',c:'#ff0040,#00e5ff',sp:'g'},
{id:'pixel',n:'Pixel',c:'#7bd,#fd7',sp:'p'},
{id:'fade',n:'Fade',c:'#e9e4dc,#9fa8a0',fn:(r,g,b)=>{sat(r,g,b,.7);o[0]=o[0]*.85+38;o[1]=o[1]*.85+38;o[2]=o[2]*.85+44}},
{id:'cross',n:'Cross',c:'#3ddc97,#ffcf56',fn:(r,g,b)=>{o[0]=r*.9+(g>128?22:-8);o[1]=g*1.05;o[2]=b*.8+(r<128?36:0)}},
{id:'sun',n:'Sunburn',c:'#ff9a3c,#c1121f',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=v*1.25+30;o[1]=v*.85+10;o[2]=v*.55}},
{id:'sakura',n:'Sakura',c:'#ffd1e1,#ff8fb5',fn:(r,g,b)=>{o[0]=r*.9+40;o[1]=g*.8+26;o[2]=b*.86+42}},
{id:'teal',n:'Teal-Orange',c:'#0e7c86,#ff9a3c',fn:(r,g,b)=>{const t=lum(r,g,b)/255-.5;o[0]=r+t*46;o[1]=g+(.5-Math.abs(t))*14;o[2]=b-t*46}},
{id:'matte',n:'Matte',c:'#cfc7bd,#6f6a64',fn:(r,g,b)=>{o[0]=r*.8+34;o[1]=g*.8+32;o[2]=b*.8+36}},
{id:'golden',n:'Golden Hour',c:'#ffe29a,#ff9b3d',fn:(r,g,b)=>{o[0]=r*1.15+14;o[1]=g*1.05+6;o[2]=b*.78}},
{id:'moon',n:'Malam',c:'#1b2a5a,#7fa6ff',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=v*.65;o[1]=v*.82;o[2]=v*1.1+22}},
{id:'retro',n:'Retro 70s',c:'#e9b872,#a8543a',vig:1,fn:(r,g,b)=>{sat(r,g,b,.75);o[0]=o[0]*.98+28;o[1]=o[1]*.9+16;o[2]=o[2]*.7+10}},
{id:'cyber',n:'Cyber',c:'#00e5ff,#ff2bd6',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=r*.55+t*130;o[1]=g*.5+(1-t)*46;o[2]=b*.8+(1-t)*80+50}},
{id:'solar',n:'Solarize',c:'#f5d76e,#2c3e50',fn:(r,g,b)=>{o[0]=r>128?255-r:r;o[1]=g>128?255-g:g;o[2]=b>128?255-b:b;o[0]*=1.6;o[1]*=1.6;o[2]*=1.6}},
{id:'duo2',n:'Duo Senja',c:'#1a2a6c,#fdbb2d',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=26+(253-26)*t;o[1]=42+(187-42)*t;o[2]=108+(45-108)*t}},
{id:'duo3',n:'Duo Mint',c:'#0f2027,#7ef9c0',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=15+(126-15)*t;o[1]=32+(249-32)*t;o[2]=39+(192-39)*t}},
{id:'cyano',n:'Cyanotype',c:'#0b3d6b,#bfe3ff',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=8+t*170;o[1]=45+t*170;o[2]=90+t*160}},
{id:'bleach',n:'Bleach',c:'#aeb4b8,#4a4f52',fn:(r,g,b)=>{sat(r,g,b,.4);o[0]=(o[0]-128)*1.3+128;o[1]=(o[1]-128)*1.3+128;o[2]=(o[2]-128)*1.3+128}},
{id:'hdr',n:'HDR',c:'#ffb347,#2e86de',fn:(r,g,b)=>{sat(r,g,b,1.4);for(let i=0;i<3;i++)o[i]=255*Math.pow(Math.max(0,o[i])/255,.82)*1.05}},
{id:'lomo',n:'Lomo',c:'#d4a373,#264653',vig:1,fn:(r,g,b)=>{sat(r,g,b,1.35);o[0]=(o[0]-128)*1.25+132;o[1]=(o[1]-128)*1.25+124;o[2]=(o[2]-128)*1.25+110}},
{id:'pastel',n:'Pastel',c:'#ffdde1,#c3e8ff',fn:(r,g,b)=>{sat(r,g,b,.65);o[0]=o[0]*.8+52;o[1]=o[1]*.8+52;o[2]=o[2]*.8+58}},
{id:'sketch',n:'Sketsa',c:'#fff,#555',sp:'sk'},
{id:'emboss',n:'Emboss',c:'#bbb,#666',sp:'em'},
{id:'halftone',n:'Halftone',c:'#fff,#e63946',sp:'ht'},
{id:'mirror',n:'Cermin',c:'#9bd,#fd9',sp:'mi'},
{id:'quad',n:'Pop Art 4x',c:'#ff595e,#1982c4',sp:'qd'},
{id:'hero',n:'Komik Hero',c:'#e63946,#1d3fbb',sp:'hr'},
{id:'anime',n:'Anime',c:'#ffb3d9,#7fd6ff',sp:'an'},
{id:'arcade',n:'Arcade 8-bit',c:'#ff5252,#4fc3f7',sp:'ar'},
{id:'cosmic',n:'Kosmik',c:'#5b2a86,#ff4fd8',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=r*.55+v*.5+32;o[1]=g*.38+v*.2;o[2]=b*.8+v*.6+62}},
{id:'radio',n:'Radioaktif',c:'#1b5e20,#b6ff3b',fn:(r,g,b)=>{o[0]=r*.5;o[1]=g*1.1+30;o[2]=b*.45}},
{id:'armor',n:'Baja Merah-Emas',c:'#7a0f14,#ffd24a',fn:(r,g,b)=>{const t=lum(r,g,b)/255;o[0]=60+195*t;o[1]=8+190*t*t;o[2]=10+50*t*t*t}},
{id:'frost',n:'Es Beku',c:'#d8f6ff,#2a8bd6',fn:(r,g,b)=>{o[0]=r*.7+30;o[1]=g*.9+40;o[2]=b*1.1+72}},
{id:'spy',n:'Mata-Mata',c:'#33423d,#0f1a17',vig:1,fn:(r,g,b)=>{sat(r,g,b,.5);o[0]=o[0]*.78-6;o[1]=o[1]*.92;o[2]=o[2]*.86}},
{id:'code',n:'Kode Hijau',c:'#001a05,#00ff66',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=0;o[1]=v*1.2+10;o[2]=v*.35}},
{id:'waste',n:'Gurun Apokalips',c:'#d98f4a,#5a3519',vig:1,fn:(r,g,b)=>{sat(r,g,b,.6);o[0]=o[0]*1.15+26;o[1]=o[1]*.95+10;o[2]=o[2]*.58}},
{id:'vapor',n:'Vaporwave',c:'#ff71ce,#01cdfe',fn:(r,g,b)=>{o[0]=r*.8+70;o[1]=g*.55+30;o[2]=b*.9+92}},
{id:'horror',n:'Horor',c:'#2a3b2d,#050805',vig:1,fn:(r,g,b)=>{sat(r,g,b,.3);o[0]=(o[0]*.7-128)*1.2+110;o[1]=(o[1]*.85-128)*1.2+116;o[2]=(o[2]*.7-128)*1.2+108}},
{id:'western',n:'Western',c:'#d9a066,#4a2c12',vig:1,fn:(r,g,b)=>{const n=Math.random()*20-10,v=lum(r,g,b);o[0]=(v*1.1+34-128)*1.15+128+n;o[1]=(v*.88+18-128)*1.15+128+n;o[2]=(v*.6+4-128)*1.15+128+n}},
{id:'scifi',n:'Sci-Fi',c:'#06283d,#4df3ff',fn:(r,g,b)=>{const v=lum(r,g,b);o[0]=v*.4;o[1]=v*.95+20;o[2]=v*1.1+34}},
{id:'xray',n:'Sinar-X',c:'#0a2540,#9fd8ff',fn:(r,g,b)=>{const v=255-lum(r,g,b);o[0]=v*.6;o[1]=v*.9+10;o[2]=v*1.1+34}},
{id:'fantasy',n:'Fantasi Magis',c:'#b8e986,#f9d66b',fn:(r,g,b)=>{sat(r,g,b,1.25);o[0]=o[0]*.9+26;o[1]=o[1]*1.05+22;o[2]=o[2]*.85+26}},
{id:'nv',n:'Night Vision',c:'#0b3d0b,#5cff5c',vig:1,fn:(r,g,b)=>{const v=lum(r,g,b)*1.4+Math.random()*34-17;o[0]=v*.15;o[1]=v;o[2]=v*.2}},
{id:'neg',n:'Negatif',c:'#222,#eee',fn:(r,g,b)=>{o[0]=255-r;o[1]=255-g;o[2]=255-b}}];
function applyFx(cv,id){if(id=='normal')return;if(inten>=1)return applyFx0(cv,id);const t=document.createElement('canvas');t.width=cv.width;t.height=cv.height;t.getContext('2d').drawImage(cv,0,0);applyFx0(t,id);const c=cv.getContext('2d');c.globalAlpha=inten;c.drawImage(t,0,0);c.globalAlpha=1}
const FXM=Object.fromEntries(FX.map(f=>[f.id,f]));
function applyFx0(cv,id){const f=FXM[id],c=cv.getContext('2d'),w=cv.width,h=cv.height;if(!f||id=='normal')return;
 if(f.sp=='p'){const k=Math.max(6,Math.round(w/64)),t=document.createElement('canvas');t.width=Math.ceil(w/k);t.height=Math.ceil(h/k);t.getContext('2d').drawImage(cv,0,0,t.width,t.height);c.imageSmoothingEnabled=false;c.drawImage(t,0,0,t.width,t.height,0,0,w,h);c.imageSmoothingEnabled=true;return}
 if(SPX[f.sp])return SPX[f.sp](cv,c,w,h);const im=c.getImageData(0,0,w,h),d=im.data;
 if(f.sp=='g'){const s=new Uint8ClampedArray(d),sh=Math.round(w*.025);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;d[i]=s[(y*w+Math.min(w-1,x+sh))*4];d[i+2]=s[(y*w+Math.max(0,x-sh))*4+2];if(y%3==0){d[i]*=.82;d[i+1]*=.82;d[i+2]*=.82}}}
 else for(let i=0;i<d.length;i+=4){f.fn(d[i],d[i+1],d[i+2]);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}
 c.putImageData(im,0,0);
 if(f.vig){const g=c.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,h*.85);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,w,h)}}
function drawCrop(c,s,w,h,m){const sw=s.videoWidth||s.naturalWidth,sh=s.videoHeight||s.naturalHeight;let cw=sw,ch=sw/AR;if(ch>sh){ch=sh;cw=sh*AR}
 c.save();if(m){c.translate(w,0);c.scale(-1,1)}c.drawImage(s,(sw-cw)/2,(sh-ch)/2,cw,ch,0,0,w,h);c.restore()}

const LAY={strip:{n:'Strip 4',g:[1,4]},strip3:{n:'Strip 3',g:[1,3]},grid:{n:'Grid 2×2',g:[2,2]},single:{n:'Polaroid',g:[1,1]},duo:{n:'Duo',g:[2,1]},grid6:{n:'Grid 6',g:[2,3]}};
const TH={
classic:{n:'Klasik',bg:['#ffffff','#ece8f1'],ink:'#222',deco:''},
noir:{n:'Noir',bg:['#1b1922','#09080c'],ink:'#f5f1e8',deco:'✦★'},
rose:{n:'Rose',bg:['#ffd9e8','#ffaccb'],ink:'#8a1d52',deco:'💗🎀✨🌸'},
film:{n:'Film',bg:['#2b2118','#15100b'],ink:'#f2dfba',deco:'',film:1},
y2k:{n:'Y2K',bg:['#c0a8ff','#6fe3ff'],ink:'#23104d',deco:'⭐💿🦋✨'},
sunset:{n:'Sunset',bg:['#ffd08a','#ff7aa8'],ink:'#5a1230',deco:'🌅🌴☀️🌺'},
mint:{n:'Mint',bg:['#defbec','#a8e8d0'],ink:'#145a44',deco:'🍃🍀🫧🌿'},
kraft:{n:'Kraft',bg:['#e6d2b0','#cdb48a'],ink:'#4a3319',deco:'☕📎✉️'},
lilac:{n:'Lilac',bg:['#efe3ff','#cdb7ff'],ink:'#43237a',deco:'💜🔮🌙✨'},
bold:{n:'Bold',bg:['#ffe14d','#ff9f1c'],ink:'#111',deco:'⚡💥★'},
ocean:{n:'Ocean',bg:['#a8e6ff','#3d8bfd'],ink:'#06284d',deco:'🌊🐚🐠⚓',pat:'stripes'},
galaxy:{n:'Galaxy',bg:['#1b0f3a','#3b1a6e'],ink:'#f3e9ff',deco:'✨🪐🌙⭐',pat:'stars'},
candy:{n:'Candy',bg:['#ffe0f0','#c8f1ff'],ink:'#c2185b',deco:'🍭🍬🧁🍩',pat:'dots'},
forest:{n:'Forest',bg:['#cfe8c4','#6aa84f'],ink:'#1b4d1b',deco:'🌲🍄🦋🍃'},
coffee:{n:'Coffee',bg:['#e9d8c4','#a47551'],ink:'#3b2314',deco:'☕🥐🍪'},
neon:{n:'Neon',bg:['#0d0221','#1a0b3d'],ink:'#39ff14',deco:'⚡💚💜🔆',pat:'grid'},
retro80:{n:'Retro 80s',bg:['#ff6ec7','#7c3aed'],ink:'#fff6d6',deco:'🕹️📼🎞️🌴',pat:'grid'},
summer:{n:'Summer',bg:['#fff3b0','#ffb347'],ink:'#a63d00',deco:'🍉🕶️🏖️🍍',pat:'stripes'},
winter:{n:'Winter',bg:['#e8f4ff','#b9d7ff'],ink:'#1c4e80',deco:'❄️⛄🧣✨',pat:'stars'},
autumn:{n:'Autumn',bg:['#ffd9a0','#d9692b'],ink:'#5b2300',deco:'🍂🍁🎃'},
love:{n:'Love',bg:['#ff9aa2','#ff5e78'],ink:'#ffffff',deco:'❤️💘💌🌹',pat:'dots'},
gold:{n:'Gold',bg:['#fff1b8','#d4a017'],ink:'#4a3500',deco:'⭐👑✨'},
bw:{n:'Monokrom',bg:['#ffffff','#bdbdbd'],ink:'#000000',deco:'',pat:'checks'},
cloud:{n:'Cloud',bg:['#e6f0ff','#ffffff'],ink:'#445577',deco:'☁️🌈💫'},
party:{n:'Party',bg:['#ffd6ff','#bde0fe'],ink:'#6a0572',deco:'🎉🎈🎂🥳',pat:'stripes'},
sakura:{n:'Sakura',bg:['#ffe5ec','#ffb3c6'],ink:'#9d174d',deco:'🌸🌸🎀🍡'},
news:{n:'Koran',bg:['#f1ede4','#d8d2c2'],ink:'#222222',deco:'',pat:'stripes'},
comic:{n:'Komik',bg:['#fff200','#ff4b4b'],ink:'#111111',deco:'💥💭⚡',pat:'dots'},
cinema:{n:'Cinema',bg:['#0b0b0b','#1c1c1c'],ink:'#ffd54f',deco:'',film:1},
paper:{n:'Kertas Tua',bg:['#f4ead5','#e2d2b3'],ink:'#5a4632',deco:'✉️📮🕰️'},
hero:{n:'Superhero',bg:['#e63946','#1d3fbb'],ink:'#ffffff',deco:'🦸💥⭐⚡',pat:'dots'},
scifi:{n:'Sci-Fi',bg:['#061a2b','#0b3a5c'],ink:'#4df3ff',deco:'🚀👾🤖🛸',pat:'grid'},
wild:{n:'Western',bg:['#e3c08d','#b07a45'],ink:'#3a1f0a',deco:'🤠🌵🐎⭐',pat:'stripes'},
horror:{n:'Horor',bg:['#1c1c1c','#2b0a0a'],ink:'#ff4d4d',deco:'🎃🦇👻🕸️'},
fantasy:{n:'Fantasi',bg:['#d9c2ff','#8fd3a8'],ink:'#3b1d6e',deco:'🧙🐉🏰✨',pat:'stars'},
anime:{n:'Anime',bg:['#ffd6e8','#bde0ff'],ink:'#d81b60',deco:'🌸⛩️🍜🎌',pat:'dots'},
arcade:{n:'Arcade',bg:['#16123a','#3a1c71'],ink:'#ffd54f',deco:'🎮👾🕹️🪙',pat:'checks'},
spy:{n:'Mata-Mata',bg:['#2b2f33','#0f1214'],ink:'#c9d1d6',deco:'🕶️🔍🗝️',pat:'grid'},
cosmos:{n:'Kosmik',bg:['#2a0e61','#9b2fae'],ink:'#fff0ff',deco:'🌌🪐☄️⭐',pat:'stars'},
noirdet:{n:'Detektif Noir',bg:['#d9d4c7','#8a8577'],ink:'#111111',deco:'🕵️🔍🎩',pat:'stripes'},
vapor:{n:'Vaporwave',bg:['#ff71ce','#01cdfe'],ink:'#2b0a4a',deco:'🌴🗿💿🌆',pat:'grid'},
desert:{n:'Gurun',bg:['#f2c27b','#b5651d'],ink:'#3d1c02',deco:'🏜️🌵🦂☀️'},
pirate:{n:'Bajak Laut',bg:['#f1e0b0','#c79a5b'],ink:'#2b1608',deco:'🏴‍☠️⚓🦜🗺️'},
racing:{n:'Balap',bg:['#ffffff','#d9d9d9'],ink:'#c40000',deco:'🏎️🏁🔥',pat:'checks'},
jungle:{n:'Rimba',bg:['#b6e388','#2e7d32'],ink:'#0b3d0b',deco:'🦁🌴🐒🦜'},
sports:{n:'Olahraga',bg:['#bde0ff','#4a90e2'],ink:'#0b2e5c',deco:'⚽🏆🥇🏀',pat:'stripes'},
custom:{n:'Custom',bg:['#ffd9e8','#ffaccb'],ink:'#222222',deco:'✨'}};
const FONTS={serif:'italic 700 46px Georgia,serif',script:'italic 400 54px "Brush Script MT","Segoe Script",cursive',mono:'700 40px "Courier New",monospace',bold:'900 48px Impact,"Arial Black",sans-serif',sans:'700 44px system-ui,sans-serif'};
let fmt='auto',cellAR=1.25,scl=1,adj={b:0,c:0,s:0,g:0,v:0,sm:0},ovImg=null,retakeIdx=-1,lang='id',shotFx=[],selP=-1,scope=false,faces=[],acc='none',ui=true,rects=[],gifBlob=null,stickers=[],sel=-1,inten=1,edit=false,stream,facing='user',mirror=true,fx='normal',lay='strip',timer=3,theme='classic',busy=false,shots=[],cache={};
const live=$('#live'),lc=live.getContext('2d'),vid=$('#vid');

function chips(el,obj,get,set,swatch){const e=$(el);e.textContent='';for(const [k,v] of Object.entries(obj)){const b=document.createElement('button'),i=document.createElement('i');b.className='chip';b.dataset.k=k;i.style.background=swatch(v);b.append(i,v.n);e.append(b)}
 e.onclick=ev=>{const b=ev.target.closest('.chip');if(b)set(b.dataset.k)};e.sync=()=>e.querySelectorAll('.chip').forEach(b=>{const on=b.dataset.k==get();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
const fxo=Object.fromEntries(FX.map(f=>[f.id,f]));
const grad=c=>`linear-gradient(135deg,${c.split(',').join(',')})`;
function curFx(){return scope&&selP>=0?(shotFx[selP]||fx):fx}
function setFx(k){if(scope&&selP>=0)shotFx[selP]=k;else{fx=k;if(!scope)shotFx=[]}$('#fxc').sync();$('#fxr').sync();if(!$('#res').hidden)compose()}
function setTh(k){theme=k;$('#thc').sync();compose()}
chips('#fxc',fxo,curFx,setFx,v=>grad(v.c));chips('#fxr',fxo,curFx,setFx,v=>grad(v.c));
chips('#thc',TH,()=>theme,setTh,v=>`linear-gradient(135deg,${v.bg[0]},${v.bg[1]})`);
$('#lay').innerHTML=Object.entries(LAY).map(([k,v])=>`<button class="pill" data-k="${k}">${v.n}</button>`).join('');
$('#tmr').innerHTML=[0,3,5,10].map(t=>`<button class="pill" data-t="${t}">${t?t+' dtk':'Instan'}</button>`).join('');
function syncPills(){document.querySelectorAll('#lay .pill').forEach(b=>b.classList.toggle('on',b.dataset.k==lay));document.querySelectorAll('#tmr .pill').forEach(b=>b.classList.toggle('on',b.dataset.t==timer))}
$('#lay').onclick=e=>{const b=e.target.closest('.pill');if(b){lay=b.dataset.k;syncPills()}};
$('#tmr').onclick=e=>{const b=e.target.closest('.pill');if(b){timer=+b.dataset.t;syncPills()}};
$('#tm').onclick=()=>{timer=timer==3?5:timer==5?10:timer==10?0:3;syncPills();toast('Timer: '+(timer?timer+' detik':'instan'))};
$('#mir').onclick=()=>{mirror=!mirror;toast(mirror?'Mode cermin aktif':'Mode cermin mati')};
$('#flip').onclick=()=>{facing=facing=='user'?'environment':'user';startCam()};
function toast(t){const e=$('#toast');e.textContent=(lang=='en'&&EN[t])||t;e.style.opacity=1;clearTimeout(e.t);e.t=setTimeout(()=>e.style.opacity=0,2600)}

async function startCam(){try{stream&&stream.getTracks().forEach(t=>t.stop());stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:960}},audio:false});vid.srcObject=stream;await vid.play();mirror=facing=='user';$('#err').hidden=true}catch(e){$('#err').hidden=false}}
let last=0;function frame(t){if(!$('#cam').hidden&&vid.videoWidth&&t-last>36){last=t;drawCrop(lc,vid,live.width,live.height,mirror);overlay(lc,live.width,live.height,mirror);applyFx(live,fx);adjust(live)}requestAnimationFrame(frame)}

function grab(s,m){const k=document.createElement('canvas'),c=k.getContext('2d');k.width=800;k.height=640;drawCrop(c,s,800,640,m);if(s===vid)overlay(c,800,640,m);return k}
async function countdown(n){const cd=$('#cd');for(let k=n;k>0;k--){cd.innerHTML='<b>'+k+'</b>';beep(k==1?880:440);await sleep(1000)}cd.innerHTML=''}
async function shoot(files){if(busy)return;busy=true;$('#shut').disabled=true;const rt=retakeIdx;if(rt<0){shots=[];cache={}}const [cl,rw]=LAY[lay].g,n=rt>=0?1:cl*rw,pr=$('#prog');pr.hidden=false;
 for(let i=0;i<n;i++){pr.textContent=`Foto ${i+1} dari ${n} · `+POSE[Math.random()*POSE.length|0];
  if(files&&files.length){put(await loadFile(files[i%files.length]),rt)}
  else{if(timer)await countdown(timer);const f=$('#fl');f.style.transition='none';f.style.opacity=1;put(grab(vid,mirror),rt);navigator.vibrate&&navigator.vibrate(30);beep(1200,.12);await sleep(40);f.style.transition='opacity .45s';f.style.opacity=0;await sleep(timer?800:500)}}
 pr.hidden=true;busy=false;retakeIdx=-1;$('#shut').disabled=false;$('#cam').hidden=true;$('#res').hidden=false;$('#fxr').sync();$('#thc').sync();compose();kioskReset();scrollTo(0,0)}
$('#shut').onclick=()=>{if(!vid.videoWidth)return toast('Kamera belum siap. Gunakan tombol unggah.');shoot()};
$('#up').onchange=e=>{const f=[...e.target.files].filter(okFile).slice(0,12);e.target.value='';if(f.length)shoot(f);else toast('Gunakan gambar JPG/PNG/WebP/GIF maks 15 MB')};
$('#again').onclick=()=>{shotFx=[];setScope(false);stickers=[];sel=-1;setEdit(false);$('#res').hidden=true;$('#cam').hidden=false;syncPills()};

function compose(){if(theme=='custom'){TH.custom.bg=[$('#c1').value,$('#c2').value];TH.custom.ink=$('#c3').value}const [cols,rows]=LAY[lay].g,T=TH[theme],cw=cols==1?520:380,ch=Math.round(cw/cellAR),pad=T.film?66:46,gap=26,foot=(lay=='single'?190:150)+(T.fx&&T.fx.includes('cards')?90:0),hh=T.title?150:0;
 const W=pad*2+cols*cw+(cols-1)*gap,H=pad+hh+rows*ch+(rows-1)*gap+foot,cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=W;cv.height=H;
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,T.bg[0]);g.addColorStop(1,T.bg[1]);c.fillStyle=g;c.fillRect(0,0,W,H);if(T.pat)pat(c,W,H,T.pat,T.ink);if(T.fx||T.title)bgfx(c,W,H,T,hh,foot);
 if(T.film){c.fillStyle='#efe3c8';for(let y=16;y<H-20;y+=46){c.beginPath();c.roundRect(20,y,22,28,6);c.roundRect(W-42,y,22,28,6);c.fill()}}
 const ps=shots.map((s,i)=>proc(i));
 const st=seg(T.deco||''),rad=T.film?6:16;
 ps.forEach((p,i)=>{const x=pad+(i%cols)*(cw+gap),y=pad+hh+Math.floor(i/cols)*(ch+gap);rects[i]=[x,y,cw,ch];
  c.save();tl(c,T,i,x,y,cw,ch);c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=18;c.shadowOffsetY=6;const bd=T.bd||0;c.fillStyle=bd?(T.fr||'#fff'):'#000';c.beginPath();c.roundRect(x-bd,y-bd,cw+2*bd,ch+2*bd,rad+bd/2);c.fill();c.restore();
  c.save();tl(c,T,i,x,y,cw,ch);c.beginPath();c.roundRect(x,y,cw,ch,rad);c.clip();{const pw=p.width,ph=p.height;let sw=pw,sh=pw/cellAR;if(sh>ph){sh=ph;sw=ph*cellAR}c.drawImage(p,(pw-sw)/2,(ph-sh)/2,sw,sh,x,y,cw,ch)};c.restore();
  if(st.length){c.font='44px serif';c.textAlign='center';c.save();c.translate(x+cw-10,y+8);c.rotate(.3);c.fillText(st[i%st.length],0,0);c.restore();c.save();c.translate(x+16,y+ch-2);c.rotate(-.3);c.fillText(st[(i+2)%st.length],0,0);c.restore()}});
 if(T.fx)fgfx(c,W,H,T,hh,foot,ps.length);const cap=$('#cap').value.replace(/[\u0000-\u001f]/g,'').trim().slice(0,26),dt=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
 c.fillStyle=T.band?(T.fi||'#fff'):T.ink;c.textAlign='center';c.font=FONTS[$('#fnt').value]||FONTS.serif;c.fillText(cap,W/2+(T.fx&&T.fx.includes('cards')?90:0),H-foot+70);
 c.globalAlpha=.75;c.font='600 21px system-ui,sans-serif';try{c.letterSpacing='3px'}catch(e){}if($('#dt').checked)c.fillText(dt.toUpperCase(),W/2+(T.fx&&T.fx.includes('cards')?90:0),H-foot+110);c.globalAlpha=1;
 if(st.length){c.font='28px serif';for(let k=0;k<5;k++)c.fillText(st[k%st.length],W*(k+.5)/5,H-18)}
 finish(cv,W,H,T)}
$('#cap').oninput=()=>compose();
$('#save').onclick=async()=>{ui=false;compose();const b=await new Promise(r=>$('#out').toBlob(r,'image/png')),f=new File([b],'photobooth.png',{type:'image/png'});ui=true;compose();hsave(b);
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){}}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='photobooth.png';a.click();toast('Jika tidak terunduh, buka halaman langsung di browser')};
$('#fxc').sync();syncPills();startCam();requestAnimationFrame(frame);

/* ===== Tambahan: stiker, keamanan, suara, PWA ===== */
const OK=['image/jpeg','image/png','image/webp','image/gif'],okFile=f=>OK.includes(f.type)&&f.size<=15e6;
async function loadFile(f){const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();if(im.naturalWidth*im.naturalHeight>5e7)throw 0;return grab(im,false)}
 catch(e){toast('Gambar tidak valid atau terlalu besar');const k=document.createElement('canvas');k.width=800;k.height=640;return k}finally{URL.revokeObjectURL(u)}}
let ac;function beep(f,d=.08){try{ac=ac||new AudioContext();const os=ac.createOscillator(),g=ac.createGain();os.frequency.value=f;g.gain.value=.05;os.connect(g);g.connect(ac.destination);os.start();os.stop(ac.currentTime+d)}catch(e){}}
function stopCam(){stream&&stream.getTracks().forEach(t=>t.stop());stream=null}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCam();else if(!$('#cam').hidden)startCam()});addEventListener('pagehide',stopCam);
const STK=['😀','😍','😎','🥳','😜','🤩','💖','✨','⭐','🌈','🔥','🎀','🎉','👑','🐱','🐶','🦄','🍓','🌸','💫','🎈','🎵','🕶️'];
STK.forEach(e=>{const b=document.createElement('button');b.className='pill';b.textContent=e;b.onclick=()=>{if(stickers.length>=30)return toast('Maksimal 30 stiker');stickers.push({e,x:.5,y:.4,s:90});sel=stickers.length-1;setEdit(true)};$('#stk').append(b)});
function setEdit(v){edit=v;$('#out').classList.toggle('ed',v);$('#edt').textContent=v?'✋ Edit: aktif':'✋ Edit: mati';if(!$('#res').hidden)compose()}
$('#edt').onclick=()=>setEdit(!edit);
$('#sp').onclick=()=>{if(sel>=0){stickers[sel].s=Math.min(260,stickers[sel].s*1.2);compose()}};
$('#sm').onclick=()=>{if(sel>=0){stickers[sel].s=Math.max(30,stickers[sel].s*.83);compose()}};
$('#sd').onclick=()=>{if(sel>=0){stickers.splice(sel,1);sel=-1;compose()}};
let drag=-1;const oc=$('#out');
oc.onpointerdown=e=>{if(!edit){const r=oc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*oc.width,y=(e.clientY-r.top)/r.height*oc.height,i=rects.findIndex(q=>x>=q[0]&&x<=q[0]+q[2]&&y>=q[1]&&y<=q[1]+q[3]);if(i>=0){selP=i;$('#fxr').sync();compose()}return}const r=oc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*oc.width,y=(e.clientY-r.top)/r.height*oc.height;drag=-1;
 for(let i=stickers.length-1;i>=0;i--){const k=stickers[i];if(Math.abs(x-k.x*oc.width)<k.s*scl*.6&&Math.abs(y-k.y*oc.height)<k.s*scl*.6){drag=i;break}}
 sel=drag;if(drag>=0)oc.setPointerCapture(e.pointerId);compose()};
oc.onpointermove=e=>{if(drag<0)return;const r=oc.getBoundingClientRect(),k=stickers[drag];k.x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));k.y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));compose()};
oc.onpointerup=oc.onpointercancel=()=>{drag=-1};
document.querySelectorAll('.int').forEach(s=>s.oninput=()=>{inten=s.value/100;document.querySelectorAll('.int').forEach(x=>x.value=s.value);cache={};if(!$('#res').hidden)compose()});
['c1','c2','c3'].forEach(i=>$('#'+i).oninput=()=>setTh('custom'));$('#fnt').onchange=$('#dt').onchange=compose;
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ===== v3: efek per foto, efek wajah, GIF ===== */
function proc(i){const f=shotFx[i]||fx,key=i+'|'+f+'|'+inten;return cache[key]||(cache[key]=(()=>{const s=shots[i],k=document.createElement('canvas');k.width=s.width;k.height=s.height;k.getContext('2d').drawImage(s,0,0);applyFx(k,f);adjust(k);return k})())}
function setScope(v){scope=v;if(v&&selP<0)selP=0;$('#scp').textContent=v?'Efek: foto terpilih (ketuk foto)':'Efek: semua foto';$('#fxr').sync();if(!$('#res').hidden)compose()}
$('#scp').onclick=()=>setScope(!scope);
const ACC={glass:['🕶️',.40,1],crown:['👑',-.12,.85],hat:['🎩',-.2,1.05],bow:['🎀',0,.55]};
function overlay(c,w,h,m){if(acc=='none'||!faces.length||!vid.videoWidth)return;const sw=vid.videoWidth,sh=vid.videoHeight;let cw=sw,ch=sw/AR;if(ch>sh){ch=sh;cw=sh*AR}
 const sx=(sw-cw)/2,sy=(sh-ch)/2,k=w/cw,[e,yf,sz]=ACC[acc];c.save();c.textAlign='center';c.textBaseline='middle';
 for(const b of faces){if(acc=='glass'&&b.eyes){const E=b.eyes,d=Math.hypot(E[1].x-E[0].x,E[1].y-E[0].y)*k,an=Math.atan2(E[1].y-E[0].y,E[1].x-E[0].x);let x=((E[0].x+E[1].x)/2-sx)*k;if(m)x=w-x;c.save();c.translate(x,((E[0].y+E[1].y)/2-sy)*k);c.rotate(m?-an:an);c.font=Math.round(d*2.5)+'px serif';c.fillText(e,0,0);c.restore();continue}let x=(b.x+b.width*(acc=='bow'?.85:.5)-sx)*k;if(m)x=w-x;c.font=Math.round(b.width*sz*k)+'px serif';c.fillText(e,x,(b.y+b.height*yf-sy)*k)}c.restore()}
let fd=null;try{if('FaceDetector' in window)fd=new FaceDetector({fastMode:true,maxDetectedFaces:3})}catch(e){}
let fa=null,faP=null,det=false;
function loadFA(){return faP||(faP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/face-api.js';s.onload=async()=>{try{await faceapi.nets.tinyFaceDetector.loadFromUri('vendor/models');await faceapi.nets.faceLandmark68TinyNet.loadFromUri('vendor/models');fa=faceapi;ok()}catch(e){faP=null;no(e)}};s.onerror=()=>{faP=null;no()};document.head.append(s)}))}
const av=p=>({x:p.reduce((s,q)=>s+q.x,0)/p.length,y:p.reduce((s,q)=>s+q.y,0)/p.length});
setInterval(async()=>{if(acc=='none'||!vid.videoWidth||$('#cam').hidden||det)return;det=true;try{
 if(fa){const r=await fa.detectAllFaces(vid,new fa.TinyFaceDetectorOptions({inputSize:224,scoreThreshold:.45})).withFaceLandmarks(true);
  faces=r.map(x=>{const b=x.detection.box,L=x.landmarks,a=av(L.getLeftEye()),c=av(L.getRightEye());return{x:b.x,y:b.y,width:b.width,height:b.height,eyes:a.x<c.x?[a,c]:[c,a]}})}
 else if(fd)faces=(await fd.detect(vid)).map(x=>x.boundingBox)}catch(e){}det=false},150);
const POSE=['Senyum lebar!','Pose lucu!','Mode serius 😎','Peace ✌️','Tertawa!','Gaya model!','Kejutan! 😮','Tos bareng!'];
Object.entries({none:'Tanpa',glass:'🕶️',crown:'👑',hat:'🎩',bow:'🎀'}).forEach(([k,t])=>{const b=document.createElement('button');b.className='pill'+(k=='none'?' on':'');b.textContent=t;b.dataset.k=k;
 b.onclick=async()=>{if(k!='none'&&!fa&&!fd){toast('Memuat model wajah…');try{await loadFA()}catch(e){return toast('Model wajah tidak ditemukan. Gunakan versi GitHub (folder vendor/)')}}acc=k;faces=[];document.querySelectorAll('#acc .pill').forEach(x=>x.classList.toggle('on',x.dataset.k==k))};$('#acc').append(b)});
function lzw(ix){const out=[],d=new Map();let bits=0,nb=0,cs=9,nx=258;const em=c=>{bits|=c<<nb;nb+=cs;while(nb>=8){out.push(bits&255);bits>>>=8;nb-=8}};
 em(256);let cur=ix[0];for(let i=1;i<ix.length;i++){const k=ix[i],key=cur<<8|k,v=d.get(key);if(v!==undefined)cur=v;else{em(cur);if(nx<4096){d.set(key,nx++);if(nx>(1<<cs))cs++}else{em(256);d.clear();nx=258;cs=9}cur=k}}
 em(cur);em(257);if(nb>0)out.push(bits&255);return out}
function makeGif(fr,w,h,dl){const o=[],s=n=>o.push(n&255,n>>8&255);o.push(71,73,70,56,57,97);s(w);s(h);o.push(0xF7,0,0);
 for(let i=0;i<256;i++)o.push(i<216?(i/36|0)*51:0,i<216?((i/6|0)%6)*51:0,i<216?(i%6)*51:0);
 o.push(0x21,0xFF,11,...[...'NETSCAPE2.0'].map(c=>c.charCodeAt(0)),3,1,0,0,0);const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],q=v=>Math.min(5,Math.max(0,Math.round(v/51)));
 for(const d of fr){o.push(0x21,0xF9,4,0);s(dl);o.push(0,0,0x2C);s(0);s(0);s(w);s(h);o.push(0,8);const ix=new Uint8Array(w*h);
  for(let y=0,p=0;y<h;y++)for(let x=0;x<w;x++,p++){const t=(B[(y&3)*4+(x&3)]-7.5)*3,z=p*4;ix[p]=q(d[z]+t)*36+q(d[z+1]+t)*6+q(d[z+2]+t)}
  const L=lzw(ix);for(let i=0;i<L.length;i+=255){const ch=L.slice(i,i+255);o.push(ch.length,...ch)}o.push(0)}
 o.push(0x3B);return new Uint8Array(o)}
$('#gifb').onclick=async()=>{const n=shots.length,W=400,H=320,idx=[...Array(n).keys()],order=n>2?idx.concat(idx.slice(1,-1).reverse()):idx,fr=[];toast('Membuat GIF…');await sleep(40);
 const t=document.createElement('canvas');t.width=W;t.height=H;const c=t.getContext('2d');for(const i of order){c.drawImage(proc(i),0,0,W,H);fr.push(c.getImageData(0,0,W,H).data)}
 gifBlob=new Blob([makeGif(fr,W,H,45)],{type:'image/gif'});const g=$('#gp');if(g.dataset.u)URL.revokeObjectURL(g.dataset.u);g.dataset.u=URL.createObjectURL(gifBlob);g.src=g.dataset.u;g.hidden=false;$('#gsv').hidden=false;toast('GIF siap')};
$('#gsv').onclick=async()=>{if(!gifBlob)return;const f=new File([gifBlob],'photobooth.gif',{type:'image/gif'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){}}
 const a=document.createElement('a');a.href=URL.createObjectURL(gifBlob);a.download='photobooth.gif';a.click();toast('Jika tidak terunduh, tahan lama GIF lalu pilih Simpan')};

/* ===== v4 ===== */
const put=(s,rt)=>{if(rt>=0){shots[rt]=s;cache={}}else shots.push(s)};
const FMT={auto:null,story:[1080,1920],sq:[1080,1080],p26:[600,1800],p46:[1200,1800]};
function finish(sc,W,H,T){const f=FMT[fmt],o2=$('#out'),c=o2.getContext('2d');let Wt=W,Ht=H,s=1,ox=0,oy=0;if(f){Wt=f[0];Ht=f[1];s=Math.min(Wt/W,Ht/H);ox=(Wt-W*s)/2;oy=(Ht-H*s)/2}
 o2.width=Wt;o2.height=Ht;scl=s;const g=c.createLinearGradient(0,0,Wt,Ht);g.addColorStop(0,T.bg[0]);g.addColorStop(1,T.bg[1]);c.fillStyle=g;c.fillRect(0,0,Wt,Ht);c.drawImage(sc,ox,oy,W*s,H*s);
 rects=rects.map(r=>[r[0]*s+ox,r[1]*s+oy,r[2]*s,r[3]*s]);if(ovImg)c.drawImage(ovImg,0,0,Wt,Ht);
 c.textAlign='center';c.textBaseline='middle';stickers.forEach((k,i)=>{const z=k.s*s;c.font=z+'px serif';c.fillText(k.e,k.x*Wt,k.y*Ht);if(i==sel&&ui){c.strokeStyle='#ff3d86';c.lineWidth=3;c.setLineDash([8,6]);c.strokeRect(k.x*Wt-z*.6,k.y*Ht-z*.6,z*1.2,z*1.2);c.setLineDash([])}});c.textBaseline='alphabetic';
 if(ui&&selP>=0&&rects[selP]){const r=rects[selP];c.strokeStyle='#ff3d86';c.lineWidth=6;c.strokeRect(r[0]-3,r[1]-3,r[2]+6,r[3]+6)}}
function adjust(cv){const a=adj;if(!(a.b||a.c||a.s||a.g||a.v||a.sm))return;const c=cv.getContext('2d'),w=cv.width,h=cv.height;
 if(a.sm){const t=document.createElement('canvas');t.width=Math.ceil(w/6);t.height=Math.ceil(h/6);t.getContext('2d').drawImage(cv,0,0,t.width,t.height);c.globalAlpha=a.sm/100*.65;c.drawImage(t,0,0,w,h);c.globalAlpha=1}
 if(a.b||a.c||a.s||a.g){const im=c.getImageData(0,0,w,h),d=im.data,f=1+a.c/100,k=1+a.s/100,bb=a.b*1.28,gn=a.g*.5;
  for(let i=0;i<d.length;i+=4){let r=d[i],g=d[i+1],b=d[i+2];const v=lum(r,g,b),n=gn?(Math.random()-.5)*gn:0;d[i]=(v+(r-v)*k-128)*f+128+bb+n;d[i+1]=(v+(g-v)*k-128)*f+128+bb+n;d[i+2]=(v+(b-v)*k-128)*f+128+bb+n}c.putImageData(im,0,0)}
 if(a.v){const g=c.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,h*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a.v/100*.85+')');c.fillStyle=g;c.fillRect(0,0,w,h)}}
const AD=[['b','Terang',-50,50],['c','Kontras',-50,50],['s','Saturasi',-100,100],['g','Grain',0,100],['v','Vignette',0,100],['sm','Haluskan kulit',0,100]];
document.querySelectorAll('.adjbox').forEach(bx=>{AD.forEach(([k,t,mn,mx])=>{const l=document.createElement('label'),i=document.createElement('input');l.className='mut';l.textContent=t;i.type='range';i.min=mn;i.max=mx;i.value=0;i.dataset.k=k;i.className='ai';
 i.oninput=()=>{adj[k]=+i.value;document.querySelectorAll('.ai').forEach(x=>{if(x.dataset.k==k)x.value=i.value});cache={};if(!$('#res').hidden)compose()};l.append(i);bx.append(l)})});
function pills(el,items,get,set){const e=$(el),sy=()=>e.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x.dataset.k==get()));items.forEach(([k,t])=>{const b=document.createElement('button');b.className='pill';b.dataset.k=k;b.textContent=t;b.onclick=()=>{set(k);sy()};e.append(b)});sy()}
pills('#fmtc',[['auto','Auto'],['story','Story 9:16'],['sq','Kotak 1:1'],['p26','Cetak 2×6'],['p46','Cetak 4×6']],()=>fmt,k=>{fmt=k;compose()});
pills('#arc',[['1.25','5:4'],['1','1:1'],['0.8','4:5']],()=>String(cellAR),k=>{cellAR=+k;compose()});
$('#rtk').onclick=()=>{if(selP<0)return toast('Ketuk foto yang ingin diulang');retakeIdx=selP;$('#res').hidden=true;$('#cam').hidden=false;if(!stream)startCam();toast('Mengulang foto '+(selP+1))};
$('#prt').onclick=()=>{ui=false;compose();window.print();ui=true;compose()};
$('#ovl').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!['image/png','image/webp'].includes(f.type)||f.size>5e6)return toast('Frame harus PNG/WebP maks 5 MB');
 const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();if(im.naturalWidth*im.naturalHeight>25e6)throw 0;ovImg=im;compose()}catch(x){toast('Frame tidak valid')}finally{URL.revokeObjectURL(u)}};
$('#ovx').onclick=()=>{ovImg=null;compose()};
async function shareBlob(b,n){const f=new File([b],n,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();toast('Jika tidak terunduh, buka halaman langsung di browser')}
let vidBlob=null;$('#vsv').onclick=()=>vidBlob&&shareBlob(vidBlob,'photobooth.'+(vidBlob.type.includes('mp4')?'mp4':'webm'));
$('#vidb').onclick=async()=>{if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return toast('Rekam video tidak didukung browser ini');const n=shots.length,W=400,H=320,ix=[...Array(n).keys()],od=n>2?ix.concat(ix.slice(1,-1).reverse()):ix,t=document.createElement('canvas');t.width=W;t.height=H;
 const c=t.getContext('2d'),rec=new MediaRecorder(t.captureStream(15)),ch=[];rec.ondataavailable=e=>ch.push(e.data);const dn=new Promise(r=>rec.onstop=r);c.drawImage(proc(0),0,0,W,H);rec.start();toast('Merekam…');
 for(const i of [...od,...od]){c.drawImage(proc(i),0,0,W,H);await sleep(450)}rec.stop();await dn;vidBlob=new Blob(ch,{type:rec.mimeType||'video/webm'});const v=$('#vp');if(v.dataset.u)URL.revokeObjectURL(v.dataset.u);v.dataset.u=URL.createObjectURL(vidBlob);v.src=v.dataset.u;v.hidden=false;$('#vsv').hidden=false;toast('Video siap')};
const DB=()=>new Promise((ok,no)=>{const r=indexedDB.open('pb',1);r.onupgradeneeded=()=>r.result.createObjectStore('h',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no()}),rq=r=>new Promise(ok=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>ok([])});
async function hsave(b){try{const s=(await DB()).transaction('h','readwrite').objectStore('h');s.add({t:Date.now(),b});const k=s.getAllKeys();k.onsuccess=()=>k.result.slice(0,-20).forEach(x=>s.delete(x))}catch(e){}}
$('#hst').onclick=async()=>{try{const s=(await DB()).transaction('h').objectStore('h'),vs=await rq(s.getAll()),g=$('#hg');g.textContent='';$('#his').hidden=false;$('#cam').hidden=true;$('#res').hidden=true;
 vs.reverse().forEach(v=>{const im=new Image();im.src=URL.createObjectURL(v.b);im.alt='Hasil '+new Date(v.t).toLocaleString('id-ID');im.onload=()=>URL.revokeObjectURL(im.src);im.onclick=()=>shareBlob(v.b,'photobooth.png');g.append(im)});if(!vs.length)g.textContent='Belum ada hasil.'}catch(e){toast('Riwayat tidak tersedia')}};
$('#hbk').onclick=()=>{$('#his').hidden=true;$('#cam').hidden=false};
$('#hcl').onclick=async()=>{try{(await DB()).transaction('h','readwrite').objectStore('h').clear();$('#hg').textContent='Belum ada hasil.'}catch(e){}};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let vr=null;
$('#vc').onclick=()=>{if(!SR)return toast('Perintah suara tidak didukung browser ini');if(vr){vr.onend=null;vr.stop();vr=null;$('#vc').classList.remove('on');return}
 vr=new SR();vr.continuous=true;vr.lang='id-ID';vr.onresult=e=>{const t=[...e.results].slice(e.resultIndex).map(r=>r[0].transcript).join(' ').toLowerCase();if(/cheese|keju|ambil/.test(t)&&!busy)$('#shut').click()};vr.onend=()=>{try{vr&&vr.start()}catch(e){}};vr.start();$('#vc').classList.add('on');toast('Ucapkan "cheese". Di Chrome, audio diproses oleh server penyedia browser')};
let idle;function kioskReset(){clearTimeout(idle);if(document.body.classList.contains('kiosk')&&!$('#res').hidden)idle=setTimeout(()=>$('#again').click(),45000)}
$('#kio').onclick=async()=>{const on=document.body.classList.toggle('kiosk');try{if(on)await document.documentElement.requestFullscreen();else if(document.fullscreenElement)await document.exitFullscreen()}catch(e){}kioskReset();toast(on?'Mode kiosk aktif':'Mode kiosk mati')};
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,kioskReset));
$('.stage').onclick=()=>{if(document.body.classList.contains('kiosk')&&$('#err').hidden)$('#shut').click()};
$('#thm').onclick=()=>{const d=document.documentElement,c=d.dataset.theme,n=c=='dark'?'light':c=='light'?'':'dark';if(n)d.dataset.theme=n;else delete d.dataset.theme;try{localStorage.setItem('pbt',n)}catch(e){}};
try{const t=localStorage.getItem('pbt');if(t)document.documentElement.dataset.theme=t}catch(e){}
const EN={'Paket genre':'Genre packs','Layout':'Layout','Efek':'Effects','Intensitas efek':'Effect intensity','Penyesuaian':'Adjustments','Efek wajah (AI, dimuat saat dipakai)':'Face effects (AI, loaded on demand)','Format hasil':'Output format','Rasio foto':'Photo ratio','Tema':'Theme','Warna custom':'Custom colors','Stiker':'Stickers','Teks':'Text','Tampilkan tanggal':'Show date','↺ Ulangi':'↺ Retake all','⬇ Simpan / Bagikan':'⬇ Save / Share','🎞️ Buat GIF':'🎞️ Make GIF','⬇ Simpan GIF':'⬇ Save GIF','🎬 Rekam video':'🎬 Record video','⬇ Simpan video':'⬇ Save video','📷 Foto ulang':'📷 Retake photo','🖨️ Cetak':'🖨️ Print','✕ Frame':'✕ Frame','Efek: semua foto':'Effect: all photos','Terang':'Brightness','Kontras':'Contrast','Saturasi':'Saturation','Haluskan kulit':'Smooth skin','Kembali':'Back','Hapus semua':'Clear all','Riwayat (tersimpan di perangkatmu)':'History (stored on your device)','Instan':'Instant','Kamera tidak bisa diakses':'Camera unavailable','Mode kiosk aktif':'Kiosk mode on','Mode kiosk mati':'Kiosk mode off','GIF siap':'GIF ready','Video siap':'Video ready','Membuat GIF…':'Making GIF…','Merekam…':'Recording…','Ketuk foto yang ingin diulang':'Tap the photo to retake'};
const orig=new Map();function tr(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const s=n.nodeValue.trim();if(!s)continue;if(lang=='en'){if(EN[s]){orig.set(n,n.nodeValue);n.nodeValue=n.nodeValue.replace(s,EN[s])}}else if(orig.has(n)){n.nodeValue=orig.get(n);orig.delete(n)}}document.documentElement.lang=lang}
$('#lng').onclick=()=>{lang=lang=='id'?'en':'id';$('#lng').textContent=lang=='id'?'EN':'ID';tr()};
document.querySelectorAll('[title]').forEach(b=>b.setAttribute('aria-label',b.title));
$('#out').setAttribute('role','img');$('#out').setAttribute('aria-label','Hasil photobooth');$('#toast').setAttribute('role','status');$('#toast').setAttribute('aria-live','polite');
addEventListener('keydown',e=>{if(e.code=='Space'&&!$('#cam').hidden&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)){e.preventDefault();$('#shut').click()}});

/* ===== v6: efek khusus & pola tema ===== */
const ed=m=>(cv,c,w,h)=>{const im=c.getImageData(0,0,w,h),d=im.data,s=new Uint8ClampedArray(w*h);for(let i=0;i<s.length;i++){s[i]=lum(d[i*4],d[i*4+1],d[i*4+2]);d[i*4]=d[i*4+1]=d[i*4+2]=s[i]}
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,j=i*4,v=m?128+(s[i+w+1]-s[i-w-1])*1.6:255-Math.min(255,Math.hypot(s[i+1]-s[i-1],s[i+w]-s[i-w])*3.2);d[j]=d[j+1]=d[j+2]=v}c.putImageData(im,0,0)};
const cp=(cv,w,h)=>{const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(cv,0,0);return t};
const SPX={sk:ed(0),em:ed(1),
 ht:(cv,c,w,h)=>{const d=c.getImageData(0,0,w,h).data,k=Math.max(8,Math.round(w/50));c.fillStyle='#fff';c.fillRect(0,0,w,h);for(let y=k/2;y<h;y+=k)for(let x=k/2;x<w;x+=k){const i=((y|0)*w+(x|0))*4;c.fillStyle='rgb('+d[i]+','+d[i+1]+','+d[i+2]+')';c.beginPath();c.arc(x,y,k*.62*(1-lum(d[i],d[i+1],d[i+2])/300),0,6.3);c.fill()}},
 mi:(cv,c,w,h)=>{const t=cp(cv,w,h);c.save();c.translate(w,0);c.scale(-1,1);c.drawImage(t,0,0,w/2,h,0,0,w/2,h);c.restore()},
 qd:(cv,c,w,h)=>{const t=cp(cv,w,h);for(const [x,y] of [[0,0],[1,0],[0,1],[1,1]])c.drawImage(t,x*w/2,y*h/2,w/2,h/2)}};
function seg(s){try{return[...new Intl.Segmenter().segment(s)].map(x=>x.segment)}catch(e){return Array.from(s)}}
function pat(c,W,H,t,ink){c.save();c.globalAlpha=.13;c.fillStyle=c.strokeStyle=ink;c.lineWidth=3;
 if(t=='dots')for(let r=0,y=20;y<H;y+=44,r++)for(let x=r%2?20:42;x<W;x+=44){c.beginPath();c.arc(x,y,6,0,6.3);c.fill()}
 else if(t=='stripes')for(let x=-H;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x+H,H);c.lineTo(x+H+18,H);c.lineTo(x+18,0);c.fill()}
 else if(t=='grid'){for(let x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
 else if(t=='checks')for(let r=0,y=0;y<H;y+=48,r++)for(let x=r%2?0:48;x<W;x+=96)c.fillRect(x,y,48,48);
 else if(t=='stars'){c.font='22px serif';c.textAlign='center';for(let r=0,y=30;y<H;y+=70,r++)for(let x=r%2?30:65;x<W;x+=70)c.fillText('✦',x,y)}
 c.restore()}

/* ===== v7: efek genre & paket ===== */
const cart=(lv,ed,sk,br)=>(cv,c,w,h)=>{const im=c.getImageData(0,0,w,h),d=im.data,s=new Uint8ClampedArray(w*h),q=255/(lv-1);for(let i=0;i<s.length;i++)s[i]=lum(d[i*4],d[i*4+1],d[i*4+2]);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4,v=s[i],e=x>0&&y>0&&x<w-1&&y<h-1?Math.hypot(s[i+1]-s[i-1],s[i+w]-s[i-w]):0;
  if(e>ed){d[j]=d[j+1]=d[j+2]=10}else for(let k=0;k<3;k++)d[j+k]=Math.round((v+(d[j+k]-v)*sk+br)/q)*q}c.putImageData(im,0,0)};
Object.assign(SPX,{hr:cart(4,38,1.7,0),an:cart(6,60,1.4,18),
 ar:(cv,c,w,h)=>{const k=Math.max(8,Math.round(w/48)),t=document.createElement('canvas');t.width=Math.ceil(w/k);t.height=Math.ceil(h/k);const tc=t.getContext('2d');tc.drawImage(cv,0,0,t.width,t.height);const im=tc.getImageData(0,0,t.width,t.height),d=im.data;
  for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)d[i+j]=Math.round(d[i+j]/85)*85;tc.putImageData(im,0,0);c.imageSmoothingEnabled=false;c.drawImage(t,0,0,t.width,t.height,0,0,w,h);c.imageSmoothingEnabled=true}});
const PK=[['🦸 Superhero','hero','hero'],['🚀 Sci-Fi','scifi','scifi'],['🤠 Western','western','wild'],['🎃 Horor','horror','horror'],['🧙 Fantasi','fantasy','fantasy'],['🌸 Anime','anime','anime'],['🎮 Arcade','arcade','arcade'],['🕶️ Mata-Mata','spy','spy'],['🌌 Kosmik','cosmic','cosmos'],['🕵️ Noir','noir','noirdet'],['🌆 Vaporwave','vapor','vapor'],['🏜️ Gurun','waste','desert']];
document.querySelectorAll('.pks').forEach(bx=>PK.forEach(([t,f,th])=>{const b=document.createElement('button');b.className='pill';b.textContent=t;b.onclick=()=>{setScope(false);theme=th;$('#thc').sync();setFx(f)};bx.append(b)}));

/* ===== v8: tema poster (judul, burst, kartu, pita, tape, foil) ===== */
const tl=(c,T,i,x,y,w,h)=>{if(T.tilt){c.translate(x+w/2,y+h/2);c.rotate((i%2?1:-1)*T.tilt*Math.PI/180);c.translate(-x-w/2,-y-h/2)}};
const HF='Impact,"Arial Black",sans-serif';
function burst(c,x,y,r,fill,ink,t){c.save();c.translate(x,y);c.rotate(.2);c.beginPath();for(let i=0;i<24;i++){const q=i%2?r*.66:r,an=i/24*6.283;c.lineTo(Math.cos(an)*q,Math.sin(an)*q)}c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=5;c.strokeStyle=ink;c.stroke();
 c.fillStyle=ink;c.font='900 '+Math.round(r*.36)+'px '+HF;c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,0);c.restore()}
function bgfx(c,W,H,T,hh,foot){const f=T.fx||[],a=T.ac||'#ffd54f';c.save();
 if(f.includes('speed')){c.globalAlpha=.14;c.fillStyle=T.ink;const cx=W/2,cy=H*.45;for(let k=0;k<48;k++){const an=k/48*6.283,b=.045;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an-b)*H,cy+Math.sin(an-b)*H);c.lineTo(cx+Math.cos(an+b)*H,cy+Math.sin(an+b)*H);c.fill()}}
 if(f.includes('lines')){c.globalAlpha=.2;c.fillStyle=T.ink;for(let y=hh+20,s=7;y<H-foot;y+=20,s=(s*31+7)%53)c.fillRect(22,y,W*.3+s*4,5)}
 if(f.includes('ht')){c.globalAlpha=.28;c.fillStyle=a;const L=H*.3;for(let y=0,r0=0;y<L;y+=18,r0++)for(let x=0;x<W;x+=18){const r=7*(1-y/L)*(1-x/W*.5);if(r>.8){c.beginPath();c.arc(x+(r0%2)*9,y,r,0,6.3);c.fill()}}}
 c.restore();
 if(f.includes('burst')){burst(c,36,hh+(H-hh-foot)*.5,62,a,T.ink,T.bt||'WOW!');burst(c,W-34,hh+(H-hh-foot)*.2,54,T.ac2||'#e63946',T.ink,T.bt||'WOW!')}
 if(T.title&&hh){const t=($('#ttl').value.trim()||T.title).toUpperCase(),sz=Math.min(86,W*1.5/t.length);c.save();c.translate(W/2,hh/2+22);c.rotate(-.04);c.font='900 '+Math.round(sz)+'px '+HF;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=sz*.16;c.strokeStyle=T.ink;c.fillStyle=a;c.shadowColor='rgba(0,0,0,.35)';c.shadowOffsetX=4;c.shadowOffsetY=5;c.strokeText(t,0,0);c.fillText(t,0,0);c.restore()}}
function fgfx(c,W,H,T,hh,foot,n){const f=T.fx||[],a=T.ac||'#ffd54f',a2=T.ac2||'#e63946',y0=H-foot;
 if(f.includes('band')){c.save();c.fillStyle=T.band||'#111';c.beginPath();c.moveTo(0,H);for(let i=0,x=0;x<=W+22;x+=22,i++)c.lineTo(x,y0+8-(i%2?0:12));c.lineTo(W,H);c.closePath();c.fill();c.restore()}
 if(f.includes('tape')){for(let i=0;i<n;i++){const r=rects[i];if(!r)continue;for(const [x,y] of [[r[0]+16,r[1]+4],[r[0]+r[2]-16,r[1]+r[3]-4]]){c.save();c.translate(x,y);c.rotate(-.5);c.fillStyle='rgba(255,236,160,.82)';c.fillRect(-36,-11,72,22);c.restore()}}}
 if(f.includes('cards')){[[-.2,0,a2],[.12,36,a]].forEach(([r,dx,col],k)=>{c.save();c.translate(70+dx,y0+84);c.rotate(r);c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=4;c.beginPath();c.roundRect(-52,-70,104,140,10);c.fill();c.stroke();c.fillStyle=col;c.beginPath();c.roundRect(-44,-62,88,100,6);c.fill();
  c.font='56px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(T.cardE||'⭐',0,-12);c.fillStyle='#111';c.font='900 14px '+HF;c.fillText(k?'LIMITED':'SERIES',0,56);c.restore()})}
 if(f.includes('foil')){c.save();c.globalAlpha=.4;c.translate(W*.72,H);c.rotate(-.5);const g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-30,-H*1.3,60,H*1.5);c.restore()}}
const EX={hero:['HERO SQUAD','#ffd54f','#111','speed,burst,cards,band,foil','#111','#fff','🦸','POW!',10,1.5],
scifi:['GALAXY MISSION','#4df3ff','#031521','lines,tape,cards,band,foil','#00131f','#4df3ff','🚀','WARP!',8,0],
wild:['WILD WEST','#fff3c4','#3a1f0a','lines,tape,cards,band','#3a1f0a','#f5deb3','🤠','YEE-HAW',12,2],
horror:['HORROR NIGHT','#ff4d4d','#000','lines,burst,band','#000','#ff4d4d','🎃','BOO!',8,1],
fantasy:['MAGIC REALM','#ffffff','#3b1d6e','ht,burst,tape,cards,band','#3b1d6e','#ffffff','🧙','MAGIC!',12,2],
anime:['SAKURA DAY','#ffffff','#d81b60','ht,burst,tape,cards,band','#d81b60','#ffffff','🌸','YAY!',12,2],
arcade:['PLAYER ONE','#ffd54f','#16123a','speed,burst,cards,band','#0b0820','#ffd54f','🎮','LEVEL UP',8,0],
spy:['TOP SECRET','#e8e8e8','#000','lines,tape,cards,band','#000','#c9d1d6','🕶️','',10,1],
cosmos:['COSMIC NIGHT','#ffe66d','#2a0e61','speed,burst,foil,cards,band','#2a0e61','#fff0ff','🪐','WOW!',8,0],
noirdet:['CASE FILE','#ffffff','#111','lines,tape,cards,band','#111','#d9d4c7','🕵️','',12,2],
vapor:['VAPOR DREAM','#ffffff','#2b0a4a','ht,burst,foil,cards,band','#2b0a4a','#ff71ce','🌴','AESTHETIC',8,0],
sports:['CHAMPIONS','#ffd54f','#0b2e5c','speed,burst,cards,band','#0b2e5c','#ffffff','🏆','GOAL!',10,1],
racing:['FULL THROTTLE','#c40000','#111','speed,burst,cards,band','#111','#ffffff','🏎️','VROOM!',10,0],
pirate:['TREASURE HUNT','#fff3c4','#2b1608','lines,tape,cards,band','#2b1608','#f1e0b0','🏴‍☠️','ARRR!',12,2],
party:['PARTY TIME','#ff4fa3','#6a0572','ht,burst,tape,cards,band','#6a0572','#ffffff','🎉','YAY!',12,2],
love:['LOVE STORY','#ffffff','#a1002b','ht,burst,tape,cards,band','#a1002b','#ffffff','💘','LOVE',12,2],
ocean:['SUMMER WAVES','#ffffff','#06284d','lines,tape,cards,band','#06284d','#a8e6ff','🌊','SPLASH!',12,2],
summer:['SUMMER VIBES','#ffffff','#a63d00','ht,burst,tape,cards,band','#a63d00','#fff3b0','🍉','HOT!',12,2],
neon:['NEON NIGHTS','#39ff14','#0d0221','lines,burst,band','#000','#39ff14','⚡','ZAP!',0,0],
retro80:['RETRO 80S','#fff6d6','#2b0a4a','ht,burst,cards,band,foil','#2b0a4a','#fff6d6','🕹️','RADICAL',8,0],
jungle:['WILD JUNGLE','#fff3c4','#0b3d0b','lines,tape,cards,band','#0b3d0b','#b6e388','🦁','ROAR!',12,2],
candy:['SWEET TIME','#ffffff','#c2185b','ht,burst,tape,cards,band','#c2185b','#ffffff','🍭','YUM!',12,2],
galaxy:['STAR TRIP','#ffe66d','#1b0f3a','speed,burst,foil,band','#1b0f3a','#f3e9ff','🪐','WOW!',8,0],
winter:['WINTER DAYS','#ffffff','#1c4e80','ht,tape,cards,band','#1c4e80','#e8f4ff','⛄','BRR!',12,2],
autumn:['AUTUMN MOOD','#fff3c4','#5b2300','lines,tape,cards,band','#5b2300','#ffd9a0','🍁','',12,2],
news:['DAILY NEWS','#111','#111','lines,tape','','','','',10,1.5],
cinema:['NOW SHOWING','#ffd54f','#000','lines,band','#000','#ffd54f','🎬','',0,0]};
for(const [k,v] of Object.entries(EX)){const [title,ac,ink,fx,band,fi,cardE,bt,bd,tilt]=v;Object.assign(TH[k],{title,ac,ink,fx:fx.split(','),band:band||undefined,fi,cardE,bt,bd,tilt})}
$('#ttl').oninput=()=>compose();
