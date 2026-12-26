{
const $=i=>document.getElementById(i),R=document.documentElement,UPD='2026-12-26';
const IC={h:'<path d="M12 7.500C9.500 5.500 6.500 5.200 3.500 6v12c3-.8 6-.5 8.500 1.500 2.500-2 5.500-2.300 8.500-1.500V6c-3-.8-6-.5-8.500 1.500zM12 7.500v12"/>',o:'<path d="M9 11.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400zM3 19.500c0-3.600 2.600-5.300 6-5.300s6 1.700 6 5.300M16 11.300a2.800 2.800 0 1 0-1-5.400M17.300 14.300c2.300.4 3.700 2 3.700 5.200"/>',n:'<ellipse cx="12" cy="12" rx="9.500" ry="3.800"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r=".9"/>',t:'<path d="M7 7h10v10H7zM10 7V3.500M14 7V3.500M10 20.500V17M14 20.500V17M7 10H3.500M7 14H3.500M20.500 10H17M20.500 14H17"/>',m:'<path d="M2.500 12.500h4.500l2.500-6.500 4 12.500 2.700-6h5.300"/>',x:'<path d="M7.500 8.500l3 6.500M9.300 6.500h5.400M16.500 8.500l-3 6.500"/><circle cx="6.500" cy="6.500" r="2.800"/><circle cx="17.500" cy="6.500" r="2.800"/><circle cx="12" cy="17.500" r="2.800"/>'};
const PK='<path d="M2 40L16 13l5 7 3-4 14 24z" fill="#1b5e9b"/><path d="M16 13L9.500 25.500l4-2 2.500 4 3.500-4.500 2.500 2-1-5z" fill="#fff"/><path d="M16 13V1" stroke="#10243e" stroke-width="2" fill="none"/><path d="M17 1l11 4-11 4z" fill="#d63f2c"/>',PO='<path class="ho" d="M2 40L16 13l5 7 3-4 14 24z" fill="#fff" stroke="#1b5e9b" stroke-width="2" stroke-dasharray="4 3" stroke-linejoin="round"/>',STAR='<path d="M15 9.500C12.500 6.500 7.500 6.200 4.900 9.300 2 12.800 3 19 6.200 23.300c2.300 3.200 5.200 4.700 8.800 2.700 3.600 2 6.500.5 8.800-2.700C27 19 28 12.800 25.100 9.300 22.500 6.200 17.500 6.500 15 9.500z" fill="#d21f33" stroke="#fff" stroke-width="1.600"/><path d="M15 9.800c0-2.500-.5-4.300-2-6" fill="none" stroke="#5a3a22" stroke-width="2" stroke-linecap="round"/><path d="M15.800 6.300C16.300 3 19 1.200 22.800 1.500c0 3.500-3 5.500-7 4.800z" fill="#3e8e41" stroke="none"/><path d="M7.200 14.500c.2-2 1.300-3.200 3-3.600" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.700" stroke-linecap="round"/>';
let L='kk',mon,fT='',S={};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const now=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Almaty'});
const pd=d=>{const[y,m,x]=d.split('-').map(Number);return Date.UTC(y,m-1,x)/864e5},iso=n=>new Date(n*864e5).toISOString().slice(0,10);
const N=pd(now),end=e=>e.e||e.s,t=()=>T[L],P=d=>d.split('-').map(Number);
const cap=s=>s[0].toUpperCase()+s.slice(1),MN=()=>L=='kk'?T.kk.mo:T.ru.mn,wd=d=>t().wl[(new Date(pd(d)*864e5).getUTCDay()+6)%7];
const dm=(s,e)=>{const a=P(s),b=P(e||s),m=t().mo;return a[1]==b[1]?[a[2]==b[2]?a[2]:a[2]+'-'+b[2],m[a[1]-1]]:[a[2]+' '+m[a[1]-1]+' – '+b[2],m[b[1]-1]]};
const fd=(s,e)=>{const x=dm(s,e).join(' '),y=s.slice(0,4);return L=='kk'?y+' ж. '+x:x+' '+y+' г.'};
const till=(d,y=1)=>{const a=P(d);return L=='kk'?`${y?a[0]+' ж. ':''}${a[2]} ${t().mg[a[1]-1]} дейін`:`до ${y?fd(d):dm(d).join(' ')}`};
const left=n=>{if(!n)return t().today;if(n==1)return t().tmr;if(L=='kk')return n+' күн қалды';const a=n%10,b=n%100;return a==1&&b!=11?`остался ${n} день`:a>1&&a<5&&(b<12||b>14)?`осталось ${n} дня`:`осталось ${n} дней`};
const sh=e=>e[L].sh||e[L].t,src=e=>L=='kk'&&e.uk||e.u,ext='target="_blank" rel="noopener"';
const gcal=(e,dead)=>{const c=s=>s.replace(/-/g,''),q=new URLSearchParams({action:'TEMPLATE',text:(dead?t().k1+': ':'')+sh(e).replace(/\u2060/g,''),details:src(e),ctz:'Asia/Almaty'});
 if(!dead&&e.tm&&!e.e){const h=String(+e.tm.slice(0,2)+2).padStart(2,0);q.set('dates',c(e.s)+'T'+e.tm.replace(':','')+'00/'+c(e.s)+'T'+h+e.tm.slice(3)+'00')}
 else{const a=dead?e.dl:e.s,b=dead?e.dl:end(e);q.set('dates',c(a)+'/'+c(iso(pd(b)+1)))}
 if(!dead)q.set('location',e[L].p);return 'https://calendar.google.com/calendar/render?'+q};
const near=()=>{const a=EV.filter(e=>e.dl&&pd(e.dl)>=N).sort((x,y)=>x.dl<y.dl?-1:1).slice(0,4);
 $('near').innerHTML=a.map(e=>{const n=pd(e.dl)-N,d=P(e.dl);return`<li class="lf${n<10?' hot':''}"><div class="sh"><span class="m">${cap(MN()[d[1]-1])}</span><b>${d[2]}</b><span class="w">${wd(e.dl)}</span></div><span class="q">${cap(left(n))}</span><a href="#${e.id}">${esc(sh(e))}</a><p class="o">${esc(e[L].o)}</p></li>`}).join('')||`<li>${t().none}</li>`};
const chart=()=>{const y0=+now.slice(0,4),m0=+now.slice(5,7)-1,n=7,last=iso(Date.UTC(y0,m0+n,0)/864e5);
 const a=EV.filter(e=>pd(end(e))>=N&&e.ty!='s'&&e.s<=last).sort((x,y)=>(x.dl||x.s)<(y.dl||y.s)?-1:1);
 const nx=d=>{let y=+d.slice(0,4);while(pd(y+d.slice(4))<N)y++;return y+d.slice(4)},w=AW.map(x=>({...x,S:nx(x.s)})).filter(x=>x.S<=last).sort((x,y)=>x.S<y.S?-1:1);
 const pos=d=>{const p=P(d),i=(p[0]-y0)*12+p[1]-1-m0,k=new Date(Date.UTC(p[0],p[1],0)).getUTCDate();return Math.max(0,(i+(p[2]-.5)/k)/n*100)},p0=pos(now)/100;
 $('ch').style.setProperty('--p',p0*100+'%');$('ch').innerHTML=`<div class="st" aria-hidden="true">${'<i></i>'.repeat(n)}</div><div class="mo" aria-hidden="true"><div>${[...Array(n)].map((_,i)=>`<span data-s="${MN()[(m0+i)%12].slice(0,3)}">${MN()[(m0+i)%12]}</span>`).join('')}</div></div><div class="st" aria-hidden="true"><div class="now" style="left:${p0*100}%"><span>${t().td}</span></div></div>`+
 a.map(e=>{const op=e.dl&&pd(e.dl)>=N;return`<div class="r"><div class="n"><a href="#${e.id}">${esc(sh(e))}</a><small>${e.dl?(op?`<span class="c1">${till(e.dl,0)}</span>`:t().cl)+', ':''}<span class="c2">${fd(e.s,e.e)}</span></small></div><div class="tr" aria-hidden="true">${op?`<div class="ln" style="left:${pos(e.dl)}%;width:${pos(e.s)-pos(e.dl)}%"></div>`:''}<svg class="pk" viewBox="0 0 42 42" style="left:${pos(e.s)}%">${PK}</svg>${op?`<svg class="sr" viewBox="0 0 30 30" style="left:${pos(e.dl)}%">${STAR}</svg>`:''}</div></div>`}).join('')+
 `<p class="gh">${t().pG}</p>`+w.map(x=>`<div class="r a"><div class="n">${esc(x[L][2]||x[L][0])}</div><div class="tr" aria-hidden="true"><svg class="pk" viewBox="0 0 42 42" style="left:${pos(x.S)}%">${PO}</svg></div></div>`).join('')};
const cal=()=>{const[y,m]=mon,f=Date.UTC(y,m,1)/864e5,k=new Date(Date.UTC(y,m+1,0)).getUTCDate(),o=(new Date(f*864e5).getUTCDay()+6)%7,ttl=cap(MN()[m]);let h=`<caption class="vh">${ttl} ${y}</caption><thead><tr>${t().wd.map(d=>`<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>`,ms=[];
 for(let i=-o;i<k;i+=7){h+='<tr>';for(let j=i;j<i+7;j++){if(j<0||j>=k){h+='<td></td>';continue}
  const d=iso(f+j),D=EV.filter(e=>e.dl==d),E=EV.filter(e=>e.s<=d&&end(e)>=d),c=(D.length?'D ':'')+(E.length?'E ':'')+(d==now?'T':''),x=[...D,...E];
  h+=`<td>${x.length?`<a class="${c}" href="#${x[0].id}" aria-label="${esc(fd(d)+': '+[...D.map(e=>t().cD+', '+sh(e)),...E.map(sh)].join('; '))}">${j+1}</a>`:`<span class="${c}">${j+1}</span>`}</td>`}h+='</tr>'}
 $('grid').innerHTML=h+'</tbody>';$('mt').innerHTML=`${ttl} <span>${y}</span>`;const q=iso(f).slice(0,7);
 EV.forEach(e=>{if(e.dl&&e.dl.slice(0,7)==q)ms.push([e.dl,1,e]);if(e.s.slice(0,7)==q)ms.push([e.s,0,e])});
 $('ml').innerHTML=ms.sort((a,b)=>a[0]+a[1]+(a[2].tm||'')<b[0]+b[1]+(b[2].tm||'')?-1:1).map(([d,z,e])=>`<li><span class="${z?'q':''}">${z?dm(d).join(' ')+', '+t().cD:dm(e.s,e.e).join(' ')+(e.tm?', '+e.tm:'')}</span><a href="#${e.id}">${esc(sh(e))}</a></li>`).join('')||`<li>${t().cN}</li>`};
const RG='<svg class="rg" viewBox="0 0 230 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 92l24-20 17 11 38-46 21 25 16-13 36 40 25-34 20 21 33-38v92H0z"/><path opacity=".55" d="M0 60l30 18 34-40 30 34 44-52 40 50 24-22 28 26v56H0z"/></svg>';
const card=e=>{const x=e[L],op=e.dl&&pd(e.dl)>=N,D=dm(e.s,e.e),dd=[[t().k2,esc(x.p)],...(e.lg.length?[[t().k4,cap(e.lg.map(l=>t().lg[l]).join(', '))]]:[]),[t().k5,x.f||t().nofee]];if(x.a)dd.push([t().k6,esc(x.a)]);
 return`<article class="ec ${e.di}" id="${e.id}" tabindex="-1"><div class="ar"><div class="dt">${D[0]}<small>${D[1]} ${e.s.slice(0,4)}${e.tm?', '+e.tm:''}</small></div>${RG}<svg class="hx" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2l19 11v22L24 46 5 35V13z"/><g transform="translate(12 12)">${IC[e.di]}</g></svg></div><div class="bd"><div class="mt"><b>${t().di[e.di]}</b><span>${t().ty[e.ty]}</span><span>${t().fm[e.fm]}</span>${e.dl?`<span class="pl${op?' op':''}">${op?t().pt+till(e.dl,0):cap(t().cl)}</span>`:''}</div><h3>${esc(x.t)}</h3><p>${esc(x.o)}</p>${x.d?`<p>${esc(x.d)}</p>`:''}<dl>${dd.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${x.n?`<p class="nt">${esc(x.n)}</p>`:''}<div class="ac"><a class="bt" href="${esc(src(e))}" ${ext}>${t().srb}<span class="vh">: ${esc(sh(e))}</span></a><a href="${esc(gcal(e))}" ${ext}>${t().g1}</a>${op?`<a href="${esc(gcal(e,1))}" ${ext}>${t().g2}</a>`:''}</div></div></article>`};
const list=say=>{const live=EV.filter(e=>pd(end(e))>=N).sort((a,b)=>a.s+(a.tm||'')<b.s+(b.tm||'')?-1:1),old=EV.filter(e=>pd(end(e))<N),d=$('f-dir').value,o=$('f-open').checked;
 $('ty').innerHTML=['','c','s','k','r','l'].map(k=>`<button data-ty="${k}" aria-pressed="${fT==k}">${k?t().tp[k]:t().all}<b>${live.filter(e=>!k||e.ty==k).length}</b></button>`).join('');
 const a=live.filter(e=>(!fT||e.ty==fT)&&(!d||e.di==d)&&(!o||e.dl&&pd(e.dl)>=N));
 $('list').innerHTML=(a.map(card).join('')||`<p>${t().nf}</p>`)+(old.length?`<details><summary>${t().past} ${old.length}</summary>${old.map(card).join('')}</details>`:'');
 if(say)$('say').textContent=t().found+a.length};
const wait=()=>{const g=new Map;[...AW].sort((a,b)=>a.s.slice(5)<b.s.slice(5)?-1:1).forEach(x=>{const k=x.s.slice(5,7);g.has(k)||g.set(k,[]);g.get(k).push(x)});
 $('aw').innerHTML=[...g].map(([m,v])=>`<div class="gm"><h3>${cap(MN()[m-1])}</h3><ul>${v.map(x=>`<li><b>${esc(x[L][0])}</b><p>${esc(x[L][1])}</p><p>${t().w1}${fd(x.s,x.e)}</p>${x.dl?`<p>${t().w2}${till(x.dl,0)}</p>`:''}<p>${t().k5}: ${x.f?x.f[L]:t().nofee[0].toLowerCase()+t().nofee.slice(1)}</p><a href="${esc(src(x))}" ${ext}>${t().src}<span class="vh">: ${esc(x[L][0])}</span></a></li>`).join('')}</ul></div>`).join('')};
const draw=()=>{R.lang=L;document.title=t().name;document.querySelectorAll('[data-t]').forEach(x=>x.textContent=t()[x.dataset.t]+(x.dataset.t=='f2'?fd(UPD):''));
 document.querySelectorAll('[data-a]').forEach(x=>x.setAttribute('aria-label',t()[x.dataset.a]));['kk','ru'].forEach(l=>$('l-'+l).setAttribute('aria-pressed',l==L));$('h1').innerHTML=t().h1;
 const v=$('f-dir').value;$('f-dir').innerHTML=`<option value="">${t().dirAll}</option>`+Object.entries(t().di).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');$('f-dir').value=v;
 $('rules').innerHTML=t().rules.map(r=>`<li>${r}</li>`).join('');$('src').innerHTML=SR.map(s=>`<li><a href="${esc(s[0])}" ${ext}>${esc(s[L=='kk'?1:2])}</a></li>`).join('');near();chart();cal();list();wait()};
const save=()=>{try{localStorage.setItem('agk',JSON.stringify({L,S}))}catch{}};
const look=()=>{R.style.setProperty('--fs',S.fs||1);R.toggleAttribute('data-big',S.fs>1);for(const k of['cs','sp','gr'])S[k]?R.setAttribute('data-'+k,S[k]):R.removeAttribute('data-'+k);
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',(S[b.dataset.set]||(b.dataset.set=='fs'?'1':''))==b.dataset.v))};
try{const o=JSON.parse(localStorage.getItem('agk'));if(o){L=o.L=='ru'?'ru':'kk';S=o.S||{}}}catch{}
mon=[+now.slice(0,4),+now.slice(5,7)-1];look();draw();
const go=()=>{const i=location.hash.slice(1),x=$(i);if(x?.classList.contains('ec')){x.closest('details')?.setAttribute('open','');x.focus({preventScroll:true});x.scrollIntoView()}};
addEventListener('hashchange',go);go();
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('a[href^="#"]')&&!$(b.hash.slice(1))){fT='';$('f-dir').value='';$('f-open').checked=false;list()}
 if(b.id=='l-kk'||b.id=='l-ru'){L=b.id.slice(2);draw();save()}
 else if(b.id=='eye'){const o=$('ap').hidden;$('ap').hidden=!o;b.setAttribute('aria-expanded',o);if(o)$('ap').scrollIntoView({block:'nearest'})}
 else if(b.dataset.set){S[b.dataset.set]=b.dataset.v;look();save()}
 else if(b.id=='a-reset'){S={};look();save()}
 else if(b.id=='mp'||b.id=='mn'){const d=new Date(Date.UTC(mon[0],mon[1]+(b.id=='mn'?1:-1),1));mon=[d.getUTCFullYear(),d.getUTCMonth()];cal()}
 else if(b.dataset.ty!=null){fT=b.dataset.ty;list(1);document.querySelector(`[data-ty="${fT}"]`).focus()}});
$('f-dir').onchange=$('f-open').onchange=()=>list(1);
}
