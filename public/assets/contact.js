/* vizmock  © 2026 Kazuki Suzawa. All rights reserved. */
/* お問い合わせ: Formspree へ送信する */
{
const fm=document.getElementById('cf'),bt=document.getElementById('cfb'),st=document.getElementById('cfs'),id=fm.dataset.id.trim();
// ?site=kikakousa のように来たら、どのサイトについてかを選んでおく
{const m={kikakousa:0,arasa:1,machining:2}[new URLSearchParams(location.search).get('site')];if(m!=null)document.getElementById('cf-site').selectedIndex=m}
if(!id){document.getElementById('cfoff').hidden=false;bt.disabled=true}
const chk=[['cf-mail','cf-mail-e',el=>!el.value.trim()?'メールアドレスを入力してください。':el.validity.typeMismatch?'メールアドレスの形を確かめてください（例：name@example.com）。':''],['cf-msg','cf-msg-e',el=>!el.value.trim()?'内容を入力してください。':'']];
const valid=()=>{let first=null;for(const[i,e,fn]of chk){const el=document.getElementById(i),m=fn(el);document.getElementById(e).textContent=m;el.setAttribute('aria-invalid',m?'true':'false');if(m&&!first)first=el}if(first)first.focus();return!first};
for(const[i]of chk)document.getElementById(i).addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')=='true')valid()});
fm.addEventListener('submit',async e=>{e.preventDefault();if(!id||bt.disabled)return;if(!valid())return;
const d=new FormData(fm);if(d.get('_gotcha'))return;d.append('_subject','【vizmock】'+d.get('サイト')+'：'+d.get('種類'));
bt.disabled=true;bt.textContent='送信しています…';st.className='cfs';st.textContent='';
try{const r=await fetch('https://formspree.io/f/'+encodeURIComponent(id),{method:'POST',body:d,headers:{Accept:'application/json'}});
if(!r.ok)throw new Error(r.status);fm.reset();st.className='cfs ok';st.textContent='送信しました。お問い合わせありがとうございます。'}
catch(err){st.className='cfs ng';st.textContent='送信できませんでした。時間をおいて、もう一度お試しください。'}
finally{bt.disabled=false;bt.textContent='送信する'}});
}
