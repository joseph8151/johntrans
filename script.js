document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.sec h2,.rows li,.why>div,.steps li,.rimg,.stats-in div,details,.form').forEach(el=>{el.classList.add('rv');io.observe(el)});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.getElementById('menu').classList.remove('open')));
// 상담 요청 폼: Formspree로 전송
const form=document.getElementById('form'),done=document.getElementById('done');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=form.querySelector('button');btn.disabled=true;btn.textContent='전송 중...';
  try{
    const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!r.ok)throw 0;
    done.textContent='요청이 접수되었습니다. 곧 연락드리겠습니다.';form.reset();
  }catch(_){
    done.textContent='전송에 실패했습니다. 010-3235-6229 로 전화 또는 문자 부탁드립니다.';
  }
  done.hidden=false;btn.disabled=false;btn.textContent='상담 요청하기';
});

const nav=document.querySelector('.nav');
addEventListener('scroll',()=>nav.classList.toggle('slim',scrollY>40),{passive:true});
