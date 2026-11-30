document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.getElementById('menu').classList.remove('open')));
// 상담 요청 폼: 현재는 접수 안내만 표시합니다. 실제 수신은 서버/이메일 서비스 연결이 필요합니다.
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('done').hidden=false;
  e.target.reset();
});
