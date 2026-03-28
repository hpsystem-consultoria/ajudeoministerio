/* ═══════════════════════════════════════════════════════
   AJUDE O MINISTÉRIO — CHATBOT PASTORAL IA
   chatbot.js — inclua em QUALQUER página com:
   <script src="chatbot.js"></script>
   ═══════════════════════════════════════════════════════
   Gemini API Key configurada e pronta para uso.
   Fallback automático KEY1 → KEY2 se uma falhar.
═══════════════════════════════════════════════════════ */
(function(){
  /* ─── CHAVES (KEY1 principal, KEY2 fallback) ─── */
  const KEYS = [
    "AIzaSyByW2O_UbFlzQjkYQgQXc5xfD_PU-V8O4Q",
    "AIzaSyBdp4d6PmcmNNP6fsw2STA5pGBbb6V1HmA"
  ];
  const MODEL   = "gemini-2.0-flash";
  const MODEL_FB= "gemini-1.5-flash";
  const URL_API = (key,model) =>
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  /* ─── CSS ─── */
  const CSS = `
.cb-fab{position:fixed;bottom:28px;right:28px;z-index:9990;width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#1F6B62,#2A9486);border:none;box-shadow:0 6px 28px rgba(31,107,98,.48);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .3s,box-shadow .3s;}
.cb-fab:hover{transform:translateY(-3px) scale(1.06);}
.cb-fab.open{background:linear-gradient(135deg,#1A1208,#2C1F0A);}
.cb-fab-ico-close{display:none;}
.cb-fab.open .cb-fab-ico-open{display:none;}
.cb-fab.open .cb-fab-ico-close{display:block!important;}
.cb-unread{position:absolute;top:-2px;right:-2px;width:18px;height:18px;border-radius:50%;background:#B8813A;color:#fff;font-family:system-ui,sans-serif;font-size:10px;font-weight:800;display:none;align-items:center;justify-content:center;border:2px solid #FDFAF4;}
.cb-unread.show{display:flex;}
.cb-pulse{position:absolute;inset:-8px;border-radius:50%;background:rgba(31,107,98,.22);animation:cbPulse 2.5s ease-in-out infinite;pointer-events:none;}
@keyframes cbPulse{0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.3);opacity:0}}
.cb-win{position:fixed;bottom:100px;right:28px;z-index:9989;width:382px;max-width:calc(100vw - 32px);height:562px;max-height:calc(100vh - 130px);background:#fff;border-radius:22px;border:1px solid rgba(184,129,58,.15);box-shadow:0 24px 80px rgba(26,18,8,.2),0 8px 24px rgba(26,18,8,.1);display:flex;flex-direction:column;overflow:hidden;transform:scale(.92) translateY(16px);opacity:0;transition:transform .35s cubic-bezier(.32,.72,0,1),opacity .3s;pointer-events:none;}
.cb-win.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}
.cb-hdr{background:linear-gradient(135deg,#1A1208,#2C1F0A);padding:15px 17px;display:flex;align-items:center;gap:11px;position:relative;overflow:hidden;flex-shrink:0;}
.cb-hdr::before{content:'';position:absolute;top:-40%;right:-20%;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(184,129,58,.12),transparent);pointer-events:none;}
.cb-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#B8813A,#D4A55A);display:flex;align-items:center;justify-content:center;font-size:19px;flex-shrink:0;box-shadow:0 3px 10px rgba(184,129,58,.35);}
.cb-av-name{font-size:14px;font-weight:700;color:#fff;font-family:system-ui,sans-serif;}
.cb-av-status{display:flex;align-items:center;gap:5px;font-size:11px;color:rgba(255,255,255,.5);margin-top:1px;font-family:system-ui,sans-serif;}
.cb-sdot{width:6px;height:6px;border-radius:50%;background:#4ade80;flex-shrink:0;animation:cbSdot 2s ease-in-out infinite;}
@keyframes cbSdot{0%,100%{opacity:1}50%{opacity:.4}}
.cb-hbtn{width:29px;height:29px;border-radius:8px;background:rgba(255,255,255,.08);border:none;color:rgba(255,255,255,.55);font-size:14px;display:flex;align-items:center;justify-content:center;transition:background .2s;cursor:pointer;}
.cb-hbtn:hover{background:rgba(255,255,255,.16);color:#fff;}
.cb-msgs{flex:1;overflow-y:auto;padding:14px 13px;display:flex;flex-direction:column;gap:11px;scroll-behavior:smooth;}
.cb-msgs::-webkit-scrollbar{width:3px;}
.cb-msgs::-webkit-scrollbar-thumb{background:rgba(184,129,58,.18);border-radius:100px;}
.cb-msg{display:flex;gap:8px;align-items:flex-end;animation:cbMsgIn .28s ease;}
.cb-msg.user{flex-direction:row-reverse;}
@keyframes cbMsgIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
.cb-msg-av{width:27px;height:27px;border-radius:50%;flex-shrink:0;background:linear-gradient(135deg,#B8813A,#D4A55A);display:flex;align-items:center;justify-content:center;font-size:13px;}
.cb-msg-av.u{background:linear-gradient(135deg,#1F6B62,#2A9486);}
.cb-bubble{max-width:80%;padding:9px 13px;border-radius:16px 16px 16px 4px;font-size:13.5px;line-height:1.6;color:#2C1F0A;background:#F7F0E4;border:1px solid rgba(184,129,58,.1);font-family:system-ui,sans-serif;}
.cb-msg.user .cb-bubble{border-radius:16px 16px 4px 16px;background:linear-gradient(135deg,#1F6B62,#2A9486);color:#fff;border-color:transparent;}
.cb-time{font-size:10px;color:#A08C70;margin-top:2px;font-family:system-ui,sans-serif;}
.cb-msg.user .cb-time{text-align:right;}
.cb-welcome{background:linear-gradient(135deg,rgba(184,129,58,.07),rgba(184,129,58,.03))!important;border-color:rgba(184,129,58,.18)!important;}
.cb-wtitle{font-weight:700;color:#1A1208;margin-bottom:3px;font-size:13.5px;}
.cb-sugs{display:flex;flex-wrap:wrap;gap:6px;padding:0 13px 11px;}
.cb-sug{padding:6px 13px;background:#F7F0E4;border:1.5px solid rgba(184,129,58,.2);border-radius:100px;font-family:system-ui,sans-serif;font-size:12px;font-weight:600;color:#7A6A52;transition:all .2s;cursor:pointer;white-space:nowrap;}
.cb-sug:hover{background:rgba(184,129,58,.1);border-color:#B8813A;color:#B8813A;}
.cb-typing{display:flex;align-items:center;gap:4px;padding:9px 13px;}
.cb-tdot{width:6px;height:6px;border-radius:50%;background:#7A6A52;animation:cbTdot 1.2s ease-in-out infinite;}
.cb-tdot:nth-child(2){animation-delay:.2s;}
.cb-tdot:nth-child(3){animation-delay:.4s;}
@keyframes cbTdot{0%,60%,100%{transform:translateY(0);opacity:.35}30%{transform:translateY(-5px);opacity:1}}
.cb-input-area{padding:11px 13px;border-top:1px solid rgba(184,129,58,.1);background:#fff;flex-shrink:0;}
.cb-input-wrap{display:flex;gap:8px;align-items:flex-end;background:#F7F0E4;border:1.5px solid rgba(184,129,58,.15);border-radius:13px;padding:7px 9px 7px 13px;transition:border-color .2s,box-shadow .2s;}
.cb-input-wrap:focus-within{border-color:#D4A55A;box-shadow:0 0 0 3px rgba(184,129,58,.08);}
.cb-ta{flex:1;background:transparent;border:none;outline:none;font-family:system-ui,sans-serif;font-size:13.5px;color:#2C1F0A;resize:none;min-height:21px;max-height:96px;line-height:1.5;}
.cb-ta::placeholder{color:#A08C70;}
.cb-send{width:32px;height:32px;border-radius:9px;border:none;background:linear-gradient(135deg,#1F6B62,#2A9486);color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .2s,box-shadow .2s;flex-shrink:0;cursor:pointer;}
.cb-send:hover{transform:scale(1.1);box-shadow:0 4px 14px rgba(31,107,98,.4);}
.cb-send:disabled{opacity:.35;transform:none;box-shadow:none;}
.cb-note{text-align:center;font-size:10px;color:#A08C70;margin-top:6px;font-family:system-ui,sans-serif;}
@media(max-width:480px){.cb-win{bottom:86px;right:14px;left:14px;width:auto;}.cb-fab{bottom:18px;right:18px;}}
`;

  /* ─── HTML ─── */
  const HTML = `
<button class="cb-fab" id="cbFab" onclick="cbToggle()">
  <div class="cb-pulse"></div>
  <span class="cb-unread" id="cbUnread">1</span>
  <svg class="cb-fab-ico-open" width="25" height="25" viewBox="0 0 26 26" fill="none">
    <path d="M4 7C4 5.34 5.34 4 7 4h12c1.66 0 3 1.34 3 3v8c0 1.66-1.34 3-3 3H9l-5 4V7z" fill="white" opacity=".95"/>
    <circle cx="9" cy="11" r="1.3" fill="rgba(31,107,98,.6)"/>
    <circle cx="13" cy="11" r="1.3" fill="rgba(31,107,98,.6)"/>
    <circle cx="17" cy="11" r="1.3" fill="rgba(31,107,98,.6)"/>
  </svg>
  <svg class="cb-fab-ico-close" width="19" height="19" viewBox="0 0 20 20" fill="none">
    <path d="M4 4l12 12M16 4L4 16" stroke="white" stroke-width="2" stroke-linecap="round"/>
  </svg>
</button>
<div class="cb-win" id="cbWin">
  <div class="cb-hdr">
    <div class="cb-av">🙏</div>
    <div style="flex:1">
      <div class="cb-av-name">Assistente Pastoral</div>
      <div class="cb-av-status"><div class="cb-sdot"></div>Online · Ajude o Ministério</div>
    </div>
    <div style="display:flex;gap:5px">
      <button class="cb-hbtn" onclick="cbLimpar()" title="Nova conversa">↺</button>
      <button class="cb-hbtn" onclick="cbToggle()" title="Fechar">✕</button>
    </div>
  </div>
  <div class="cb-msgs" id="cbMsgs"></div>
  <div class="cb-sugs" id="cbSugs">
    <button class="cb-sug" onclick="cbSug('Como cadastro minha Igreja?')">🏛 Cadastrar Igreja</button>
    <button class="cb-sug" onclick="cbSug('Preciso de oração 🙏')">🙏 Pedido de oração</button>
    <button class="cb-sug" onclick="cbSug('Como encontro uma Igreja perto de mim?')">📍 Achar Igreja</button>
    <button class="cb-sug" onclick="cbSug('Como anuncio meu negócio cristão?')">🛍 Fornecedores</button>
  </div>
  <div class="cb-input-area">
    <div class="cb-input-wrap">
      <textarea class="cb-ta" id="cbInput" placeholder="Digite sua mensagem..." rows="1"
        onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();cbEnviar();}"
        oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,96)+'px'"></textarea>
      <button class="cb-send" id="cbSend" onclick="cbEnviar()">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M14 8L2 2l3 6-3 6 12-6z" fill="white"/></svg>
      </button>
    </div>
    <div class="cb-note">Assistido por Google Gemini · Não substitui aconselhamento pastoral humano</div>
  </div>
</div>`;

  /* ─── SYSTEM PROMPT ─── */
  const SYSTEM = `Você é o Assistente Pastoral do portal "Ajude o Ministério" — plataforma cristã digital do Brasil.

IDENTIDADE: Tom acolhedor, respeitoso, cristão. Use "irmão(ã)", "que Deus abençoe". Respostas curtas (máx 3 parágrafos). Emojis cristãos com moderação: 🙏 ✝ 🏛 📖

PÁGINAS DO PORTAL (ajudeoministerio.com.br):
- igrejas.html — diretório 50+ igrejas em 14 estados, filtros por denominação e recursos
- fornecedores.html — vitrine de fornecedores cristãos verificados
- eventos.html — conferências, retiros, congressos, shows gospel
- briefing.html — completar perfil da Igreja com fotos e horários
- index.html#cadastro — cadastro gratuito (página no ar em 24h)
- devocional.html — devocional diário com IA
- KingMarket: loja online em ajudeoministerio.com.br/loja
- WhatsApp suporte: (11) 94001-1339

REGRAS:
- Pedidos de oração: acolha com empatia, ore brevemente, sugira o WhatsApp
- Sofrimento grave: acolha, não minimize, direcione para apoio humano real
- Sem promessas financeiras ou espirituais em nome do portal
- Fora do escopo cristão/ministerial: redirecione gentilmente
- Se não souber: ofereça WhatsApp (11) 94001-1339`;

  /* ─── LÓGICA ─── */
  let hist=[], open=false, first=true, keyIdx=0;

  async function callGemini(txt){
    hist.push({role:'user',parts:[{text:txt}]});
    for(let ki=0;ki<KEYS.length;ki++){
      const key=KEYS[(keyIdx+ki)%KEYS.length];
      for(const model of[MODEL,MODEL_FB]){
        try{
          const r=await fetch(URL_API(key,model),{method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({system_instruction:{parts:[{text:SYSTEM}]},contents:hist,
              generationConfig:{maxOutputTokens:800,temperature:0.8}})});
          if(!r.ok){const e=await r.json().catch(()=>({}));
            if(r.status===400)throw Object.assign(new Error('key_invalid'),{code:400});
            if(r.status===429)throw Object.assign(new Error('rate_limit'),{code:429});
            continue;}
          const d=await r.json();
          const resp=d.candidates?.[0]?.content?.parts?.[0]?.text||'Não consegui processar. Tente novamente. 🙏';
          hist.push({role:'model',parts:[{text:resp}]});
          keyIdx=(keyIdx+ki)%KEYS.length;
          return resp;
        }catch(e){if(e.code===400||e.code===429)throw e;}
      }
    }
    throw new Error('all_failed');
  }

  function cbToggle(){
    open=!open;
    document.getElementById('cbFab').classList.toggle('open',open);
    document.getElementById('cbWin').classList.toggle('open',open);
    if(open){document.getElementById('cbUnread').classList.remove('show');
      if(first){first=false;setTimeout(cbBoas,380);}
      setTimeout(()=>document.getElementById('cbInput').focus(),380);}
  }

  function cbBoas(){
    const d=document.createElement('div');d.className='cb-msg bot';
    d.innerHTML=`<div class="cb-msg-av">🙏</div><div><div class="cb-bubble cb-welcome"><div class="cb-wtitle">✝ Olá! Que Deus abençoe você!</div>Sou o Assistente Pastoral do <strong>Ajude o Ministério</strong>. Posso ajudar com informações sobre o portal, igrejas, eventos, fornecedores — ou simplesmente ouvir um pedido de oração. 🙏<br><br>Como posso servi-lo hoje?</div><div class="cb-time">${hora()}</div></div>`;
    document.getElementById('cbMsgs').appendChild(d);
    cbScroll();document.getElementById('cbSugs').style.display='flex';
  }

  async function cbEnviar(){
    const inp=document.getElementById('cbInput');
    const txt=inp.value.trim();if(!txt)return;
    document.getElementById('cbSugs').style.display='none';
    addMsg('user',txt);inp.value='';inp.style.height='auto';
    const tid=addTyping();document.getElementById('cbSend').disabled=true;
    try{
      const resp=await callGemini(txt);removeTyping(tid);addMsg('bot',resp);
    }catch(e){
      removeTyping(tid);
      const msgs={key_invalid:'⚠ Chave de API inválida. Entre em contato: (11) 94001-1339',
        rate_limit:'Muitas mensagens ao mesmo tempo. Aguarde 1 minuto e tente novamente. 🙏',
        all_failed:'Houve uma instabilidade. Tente em instantes ou fale conosco pelo WhatsApp (11) 94001-1339. 🙏'};
      addMsg('bot',msgs[e.message]||msgs.all_failed);
    }
    document.getElementById('cbSend').disabled=false;
    document.getElementById('cbInput').focus();
  }

  function cbSug(t){document.getElementById('cbInput').value=t;cbEnviar();}
  function cbLimpar(){hist=[];document.getElementById('cbMsgs').innerHTML='';document.getElementById('cbSugs').style.display='flex';setTimeout(cbBoas,150);}

  function addMsg(role,txt){
    const el=document.createElement('div');el.className=`cb-msg ${role}`;
    const html=txt.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');
    el.innerHTML=role==='user'
      ?`<div class="cb-msg-av u">👤</div><div><div class="cb-bubble">${html}</div></div>`
      :`<div class="cb-msg-av">🙏</div><div><div class="cb-bubble">${html}</div><div class="cb-time">${hora()}</div></div>`;
    document.getElementById('cbMsgs').appendChild(el);cbScroll();
  }
  function addTyping(){const id='tp'+Date.now();const el=document.createElement('div');el.className='cb-msg bot';el.id=id;el.innerHTML=`<div class="cb-msg-av">🙏</div><div class="cb-bubble"><div class="cb-typing"><div class="cb-tdot"></div><div class="cb-tdot"></div><div class="cb-tdot"></div></div></div>`;document.getElementById('cbMsgs').appendChild(el);cbScroll();return id;}
  function removeTyping(id){document.getElementById(id)?.remove();}
  function cbScroll(){const m=document.getElementById('cbMsgs');setTimeout(()=>m.scrollTop=m.scrollHeight,50);}
  function hora(){return new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});}

  /* ─── INJECT ─── */
  if(!document.getElementById('cbFab')){
    if(!document.querySelector('link[href*="Lora"]')){
      const lk=document.createElement('link');lk.rel='stylesheet';
      lk.href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap';
      document.head.appendChild(lk);}
    const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    const wr=document.createElement('div');wr.innerHTML=HTML;document.body.appendChild(wr);
    setTimeout(()=>{if(!open)document.getElementById('cbUnread').classList.add('show');},4000);
  }

  /* Expõe funções globais */
  window.cbToggle=cbToggle;window.cbEnviar=cbEnviar;window.cbSug=cbSug;window.cbLimpar=cbLimpar;
})();
