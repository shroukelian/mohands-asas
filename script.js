// ضع صورك هنا: { src:"img/1.jpg", cat:"bed", title:"غرفة نوم ماستر" }
// الأقسام: bed (غرف نوم) / kit (مطابخ) / liv (ريسبشن) / off (مكاتب ومحلات)
const photos=[
 {src:"imgs/1.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/2.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/3.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/4.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/5.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/6.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/7.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/8.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/9.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/10.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/11.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/12.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/13.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/14.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/15.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/16.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/17.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/18.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/19.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/20.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/21.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/22.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/23.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/24.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/25.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/26.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/27.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/28.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/29.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/30.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/31.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/32.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/33.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/34.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/35.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/36.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/37.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/38.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/39.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/40.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/41.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/42.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/43.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/44.jpeg",cat:"off",title:"سفره وكراسى"},
 {src:"imgs/45.jpeg",cat:"bed",title:"غرفة نوم ماستر"},
 {src:"imgs/46.jpeg",cat:"bed",title:"غرفة نوم ماستر"},
 {src:"imgs/47.jpeg",cat:"bed",title:"غرفة نوم ماستر"},
 {src:"imgs/48.jpeg",cat:"bed",title:"غرفة نوم ماستر"},
 {src:"imgs/50.jpeg",cat:"bed",title:"غرفة نوم ماستر"},
 {src:"imgs/51.jpeg",cat:"liv",title:"ريسبشن"},
 {src:"imgs/52.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/53.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/54.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/55.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/56.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/57.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/58.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/59.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/60.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/61.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/62.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/63.jpeg",cat:"kit",title:" ستاير "},
 {src:"imgs/64.jpeg",cat:"kit",title:" ستاير "},
];
const g=document.getElementById('g'),lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),bar=document.getElementById('bar');
const cats=["bed","kit","liv","off"];
const items=photos.slice();
while(items.length<8)items.push({empty:true,cat:cats[items.length%4]});
items.forEach((p,i)=>{
 const d=document.createElement('div');d.className='ph reveal';d.dataset.cat=p.cat;
 if(!p.empty){d.innerHTML=`<img src="${p.src}" loading="lazy" alt="${p.title||''}"><div class="cap">${p.title||''}</div>`;
  d.onclick=()=>{lbi.src=p.src;lb.classList.add('on')}}
 else{d.classList.add('empty');if(i%3==0)d.classList.add('tall');d.textContent='مكان صورتك رقم '+(i+1)}
 g.appendChild(d);
 d.addEventListener('mousemove',e=>{const r=d.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  d.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) scale(1.03)`});
 d.addEventListener('mouseleave',()=>d.style.transform='');
});
lb.onclick=()=>lb.classList.remove('on');
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('.ph').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f));
});
const words=["أثاث بتصميم يشبهك","ديكور يعكس شخصيتك","تفاصيل تصنع الفرق","راحة وجمال في كل ركن"];
let w=0,c=0,del=false;const t=document.getElementById('typed');
(function type(){const s=words[w];
 if(!del){c++;t.textContent=s.slice(0,c)+'|';if(c===s.length){del=true;return setTimeout(type,1500)}}
 else{c--;t.textContent=s.slice(0,c)+'|';if(c===0){del=false;w=(w+1)%words.length}}
 setTimeout(type,del?40:90)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 e.target.classList.add('show');
 e.target.querySelectorAll('[data-n]').forEach(b=>{if(b.done)return;b.done=1;let n=0;const m=+b.dataset.n;
  const k=setInterval(()=>{n+=Math.ceil(m/50);if(n>=m){n=m;clearInterval(k)}b.textContent=n},30)});
}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
addEventListener('scroll',()=>bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
// غيّر الرقم إلى رقم واتساب بالصيغة الدولية بدون + (مثال مصر: 201001234567)
const WA="201000000000";
document.getElementById('form').onsubmit=e=>{e.preventDefault();
 const m=`مرحباً م. محمود%0Aالاسم: ${nm.value}%0Aالهاتف: ${ph.value}%0Aالطلب: ${tp.value}%0A${encodeURIComponent(ms.value)}`;
 open(`https://wa.me/${WA}?text=${m}`,'_blank')};

 const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const closeMenu=()=>{burger.classList.remove('open');menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});