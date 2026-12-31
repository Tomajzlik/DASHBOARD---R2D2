class R2D2Desktop extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._cleanup=[]}
  setConfig(config={}){
    this._cleanup.splice(0).forEach(f=>f());
    this._config={vacuum:'vacuum.r2d2',plan_id:String(config.plan_id||'r2d2_weekly_plan'),plan_name:config.plan_name||'R2D2 · týdenní plán',floorplan:config.floorplan||{}};
    if(!/^[a-zA-Z0-9_-]+$/.test(this._config.plan_id))throw Error('Neplatné ID plánu');
    this.shadowRoot.innerHTML='<div id="ha-proposal"><div class="service-status" role="status"></div><div class="bottom-nav" hidden></div></div>';
    const r=this._root=this.shadowRoot.firstChild;
    this._buildRobot(r);
    const detail=r.querySelector('#r2detail main');
    const sections=[...detail.querySelectorAll('section')];
    sections.forEach((s,i)=>{
      s.hidden=false;
      const title=document.createElement('h2');
      title.textContent=['Údržba','Nastavení','Statistiky','Plánování'][i];
      s.prepend(title);
    });
    const right=document.createElement('div');right.className='right';
    right.append(...sections.slice(0,3));detail.append(right);
    const pages=document.createElement('nav');
    pages.className='mobile-pages';
    pages.setAttribute('aria-label','R2D2');
    pages.innerHTML='<button type="button" aria-pressed="true"><ha-icon icon="mdi:map-outline"></ha-icon>Mapa</button><button type="button" aria-pressed="false"><ha-icon icon="mdi:cog-outline"></ha-icon>Nastavení</button>';
    r.dataset.page='map';
    [...pages.children].forEach((button,index)=>{
      button.onclick=()=>{
        r.dataset.page=index?'settings':'map';
        for(const item of pages.children)item.setAttribute('aria-pressed',String(item===button));
        r.scrollTop=0;
      };
    });
    r.prepend(pages);
    r.querySelectorAll('[role=tabpanel]').forEach(p=>{p.hidden=false;p.setAttribute('role','region')});
    const style=document.createElement('style');style.textContent=`
    :host{display:block;container-type:inline-size}
    *{box-sizing:border-box}button{cursor:pointer}button:disabled{cursor:default}
    #ha-proposal{--surface:var(--card-background-color,light-dark(white,#1b2430));--ink:var(--primary-text-color);--on:light-dark(#fce6b3,#594320);--onink:light-dark(#684800,#ffe0a2);display:grid;grid-template-columns:1.13fr 1fr;grid-template-rows:auto minmax(355px,1fr) auto;gap:10px 18px;padding:12px 18px;min-height:calc(100dvh - var(--header-height,56px));color:var(--ink);background:var(--primary-background-color);font:500 14px system-ui}
    #ha-proposal [hidden]{display:none!important}
    #ha-proposal #ha-r2info,#ha-proposal #r2detail,#ha-proposal #r2detail main{display:contents}
    #r2top{grid-column:1/-1;grid-row:1}
    .service-status{grid-column:1/-1;color:var(--error-color,#d63737);text-align:center}
    .service-status:empty{display:none}
    #ha-proposal #ha-robot:not([hidden]){grid-column:1;grid-row:2;padding:0;gap:8px;min-width:0}
    #ha-proposal #ha-robot main{grid-template-columns:1.35fr 1fr;gap:8px}
    #ha-proposal #ha-robot header{font-size:14px}
    #ha-proposal #ha-robot button{padding:7px;min-height:38px;font-size:14px}
    #ha-robot .rooms button{flex-wrap:wrap}
    #ha-robot aside{flex-wrap:wrap}
    #ha-robot aside button{white-space:nowrap}
    #ha-robot aside ha-icon{--mdc-icon-size:18px}
    #r2detail .right{grid-column:2;grid-row:2/4;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0}
    #r2detail main>section{grid-column:1;grid-row:3;min-width:0}
    #r2detail header{padding:0 2px}
    #r2detail .identity svg{width:36px;height:36px}
    #r2detail .identity br{display:none}
    #r2detail .identity small{margin-left:14px}
    #r2detail h2{margin:0 0 6px;font:650 17px system-ui}
    #r2detail .grid{gap:6px}
    #r2detail article,#r2detail .opts label,#r2detail .threshold{padding:7px 10px;border-radius:12px;min-height:36px;font-size:13px;gap:5px}
    #r2detail article strong{font-size:17px}
    #r2detail article b{font-size:14px}
    #r2detail .track{height:5px;margin:6px 0}
    #r2detail article button{min-height:25px;padding:4px 9px;font-size:12px}
    #r2detail .threshold{margin-top:5px}
    #r2detail input[type=range]{width:85px}
    #r2detail #r2stats{grid-template-columns:repeat(3,minmax(0,1fr))}
    #r2detail #r2stats strong{font-size:14px}
    #r2detail .plan-form fieldset{gap:5px;min-width:0}
    #r2detail .plan-form .line{gap:5px}
    #r2detail .plan-form button,#r2detail .plan-form input[type=time]{padding:6px 8px;min-height:30px;font-size:13px;white-space:nowrap}
    #r2detail .plan-form .times{float:none}
    #r2detail .plan-form [role=status]{font-size:12px;padding-top:4px}
    #r2detail .plan-form .save-plan{flex:0 0 auto}
    #r2detail .plan-form button[aria-pressed=true]{background:var(--gold);color:#322609}
    .mobile-pages{display:none}
    @container(max-width:980px){
      #ha-proposal{display:flex;flex-direction:column;padding:10px;height:calc(100dvh - var(--header-height,56px));overflow-y:auto;scrollbar-width:thin}
      #ha-proposal>*{flex-shrink:0}
      .mobile-pages{order:-3;display:flex;position:sticky;top:-10px;z-index:5;gap:8px;background:var(--primary-background-color,Canvas);padding:8px 0}
      .mobile-pages button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;flex:1;background:var(--surface);color:var(--ink);border:0;border-radius:16px;font:600 16px system-ui}
      .mobile-pages button[aria-pressed=true]{background:var(--on);color:var(--onink)}
      #ha-proposal[data-page=map] #r2detail main,#ha-proposal[data-page=settings] #ha-robot:not([hidden]){display:none}
      #r2detail main>section,#r2detail .right{flex-shrink:0}
      #ha-proposal .service-status{order:-2}
      #ha-proposal #ha-robot:not([hidden]){flex:none;height:480px}
      #r2top{order:-2}#ha-robot{order:-1}
    }`;
    style.textContent+=`
    #ha-robot .rooms button{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}
    @container(max-width:680px){
      #ha-proposal{padding:10px 10px max(16px,env(safe-area-inset-bottom));gap:8px}
      #ha-proposal #ha-robot:not([hidden]){height:auto;grid-template-rows:auto auto auto}
      #ha-proposal #ha-robot main{grid-template-columns:1fr;grid-template-rows:clamp(225px,calc(100dvh - 510px),460px) auto}
      #ha-proposal #ha-robot header{font-size:13px;gap:6px}
      #ha-robot .rooms{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto;overflow:visible}
      #ha-proposal #ha-robot .rooms button{display:grid;min-height:46px;gap:1px;justify-content:center}
      #ha-proposal #ha-robot .rooms small{display:block;font-size:11px;margin:auto}
      #ha-robot aside{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
      #ha-proposal #ha-robot aside button{white-space:normal;min-height:46px}
      #r2detail .identity{gap:6px}#r2detail .identity small{display:block;margin:0}
      #r2detail .opts{grid-template-columns:1fr}
      #r2detail #r2stats{grid-template-columns:repeat(2,minmax(0,1fr))}
      #r2detail article .line{flex-wrap:wrap;gap:4px}
      #r2detail .plan-form button,#r2detail article button{min-height:40px}
      #r2detail .right{gap:16px}
      #r2detail .plan-form .line{flex-wrap:wrap}
      #ha-proposal dialog{max-width:94%;box-sizing:border-box}
    }`;
    r.append(style);
    this._sync();
  }
  set hass(h){this._hass=h;this._sync()}
  connectedCallback(){this._sync()}
  disconnectedCallback(){this._exitRobot?.();this._closeRobotInfo?.()}
  _sync(){
    if(!this._root||!this._hass||!this.isConnected)return;
    this._root.style.colorScheme=this._hass.themes?.darkMode?'dark':'light';
    this._syncRobot();this._syncRobotInfo();
    const a=this._available('vacuum.r2d2')?.attributes;
    if(a?.selected_map_id!=null&&a.rooms?.[a.selected_map]?.length&&this._robotRooms().length&&this._planReady){
      this._planReady=false;this._loadPlan();
    }
  }
  _syncMaintenance(){this._syncRobotInfo()}
  _available(entity){const s=this._hass?.states[entity];return s&&!['unknown','unavailable'].includes(s.state)?s:null;}
  async _service(domain,service,entity,data={}){
    if(!this._available(entity)){this._status('Zařízení není dostupné: '+entity);return;}
    try{await this._hass.callService(domain,service,{entity_id:entity,...data});this._status('');}
    catch(e){this._status('Příkaz se nezdařil: '+(e.message||String(e)));this._sync();}
  }
  _status(text){const e=this._root.querySelector('.service-status');if(e)e.textContent=text;}
  _buildRobotInfo(r){
    const page=document.createElement('section');
    page.id='ha-r2info';page.setAttribute('role','tabpanel');page.setAttribute('aria-label','R2D2 – informace');page.hidden=true;
    page.innerHTML=`<div id="r2detail" lang="cs">
<style>
#r2detail{--bg:light-dark(#edf3fa,#0c1929);--panel:light-dark(#fff,#1d3046);--sub:light-dark(#48617b,#b3c9df);--ink:light-dark(#172c43,#f1f7ff);--line:light-dark(#dce5ef,#31485e);--gold:#ffda74;--red:light-dark(#bb2026,#ff6167);background:var(--bg);color:var(--ink);font:500 15px system-ui;border-radius:20px;overflow:hidden}
#r2detail *{box-sizing:border-box}
#r2detail [hidden]{display:none!important}
#r2detail button{font:inherit;color:inherit;border:0;border-radius:13px;background:var(--panel);min-height:44px;padding:8px 15px;display:flex;align-items:center;justify-content:center;gap:8px}
#r2detail button:active{opacity:.75}
#r2detail header,#r2detail nav,#r2detail footer,#r2detail label,#r2detail .line,#r2detail .clockline{display:flex;align-items:center;gap:12px;justify-content:space-between}
#r2detail header{padding:18px 22px;flex-wrap:wrap}
#r2detail .identity{display:flex;gap:13px;align-items:center;margin-right:auto}
#r2detail .identity strong{font-size:23px}
#r2detail small{font-size:13px;color:var(--sub)}
#r2detail .battery{display:flex;align-items:center;gap:6px;color:light-dark(#127350,#72e1af)}
#r2detail nav{margin:0 20px 14px;gap:8px}
#r2detail nav button{flex:1}
#r2detail button[aria-pressed=true],#r2detail .yes{background:var(--gold);color:#322609}
#r2detail main{padding:0 20px 18px;min-height:345px}
#r2detail .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#r2detail article,#r2detail .threshold{padding:16px 19px;border-radius:18px;background:var(--panel)}
#r2detail article b{font-size:17px}
#r2detail article strong{font:700 26px system-ui;font-variant-numeric:tabular-nums}
#r2detail .track{height:8px;background:var(--line);border-radius:8px;overflow:hidden;margin:13px 0}
#r2detail .track div{height:100%;border-radius:8px}
#r2detail article button{background:var(--bg);font-size:13px;min-height:36px;padding:7px 12px}
#r2detail .threshold{margin-top:12px;flex-wrap:wrap}
#r2detail input{accent-color:light-dark(#986300,#ffda74)}
#r2detail input[type=checkbox]{appearance:none;min-width:42px;width:42px;height:24px;border-radius:16px;background:var(--line);padding:3px;margin:0}
#r2detail input[type=checkbox]:checked{background:var(--gold)}
#r2detail input[type=checkbox]:before{display:block;content:'';background:light-dark(#48617b,#cad7e4);height:18px;width:18px;border-radius:50%}
#r2detail input:checked:before{transform:translateX(18px);background:#473611}
#r2detail .opts label{padding:17px;background:var(--panel);border-radius:15px;min-height:68px;flex-wrap:wrap}
#r2detail footer{flex-wrap:wrap;gap:8px;background:var(--panel);padding:9px 16px;color:var(--sub);font-size:13px;border-top:1px solid var(--line)}
#r2detail footer span{display:flex;align-items:center;gap:5px}
#r2detail footer button{background:var(--bg);color:var(--ink)}
#r2detail .clockline{padding:24px 12px;flex-wrap:wrap}
#r2detail .clockline strong{font-size:clamp(34px,5vw,58px)}
#r2detail #r2warning{color:var(--red);font-weight:850;font-size:clamp(16px,2vw,24px);text-align:center;flex:1}
#r2detail .demo{margin:16px 0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#r2detail .homebody{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#r2detail .homebody article{display:grid;align-content:center;gap:20px}
#r2detail .homebody button{min-height:66px;font-size:15px}
#r2detail dialog{background:var(--panel);color:var(--ink);border:none;border-radius:20px;width:min(380px,90%);padding:24px}
#r2detail dialog::backdrop{background:#071221ad}
#r2detail dialog .line{margin-top:22px}
@media(max-width:640px){#r2detail .grid,#r2detail .homebody{grid-template-columns:1fr}#r2detail nav button{font-size:12px;padding:6px}#r2detail nav svg{display:none}#r2detail main{padding:0 10px 12px}#r2detail nav{margin:0 10px 12px}#r2detail header{padding:12px}#r2detail .clockline{flex-direction:column}#r2detail .line{flex-wrap:wrap}}
#r2detail{height:100%;overflow:auto;border-radius:0;color-scheme:inherit}
#ha-r2info{flex:1;min-height:0;overflow:hidden}
#ha-r2info[hidden]{display:none}
#r2detail button{font-size:15px}
#r2detail header{padding:10px 20px}
#r2detail article{padding:12px 16px}
#r2detail .threshold{margin-top:9px;padding:10px 16px}
#r2detail article button{min-height:40px}
#r2detail input[type=range]{width:120px}
#ha-proposal .maintenance-alerts .robot-alert{color:#ff3939;font-size:clamp(16px,1.8vw,25px);font-weight:800;line-height:1.1}
</style>
<div id="r2top">
<header><div class="identity"><svg width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="27" cy="27" r="23"/><path d="M9 29a18 18 0 0 1 36 0M15 42h24"/><circle cx="27" cy="20" r="5"/><path d="M24 33h6"/></svg><div><strong>R2D2</strong><br><small></small></div></div><span class="battery"><ha-icon icon="mdi:battery"></ha-icon></span></header>

</div>
<main>
<section><div class="grid" id="r2parts"></div><label class="threshold">Zvýraznit údržbu pod hranicí <span><input aria-label="Hranice upozornění" type="range" min="0" max="40" step="5" value="10"> <b>10 %</b></span></label></section>
<section hidden><div class="grid opts">
<label>Hlasitost <span><input aria-label="Hlasitost" type="range" value="0"> <b>0 %</b></span></label>
<label>Dětský zámek<input type="checkbox" checked></label>
<label>Zvýšit výkon na koberci<input type="checkbox"></label>
<label>Pokračovat po dobití<input type="checkbox" checked></label>
<label>Automatické vysypávání<input type="checkbox" checked></label>
<label>Noční klid <small>22:00 – 08:00</small><input type="checkbox"></label>
<label>Vlastní pořadí místností<input type="checkbox" checked></label>
<label>Individuální nastavení místností<input type="checkbox" checked></label>
</div></section>
<section hidden><div class="grid" id="r2stats"></div></section>
<section hidden>
<style>
#r2detail .plan-form fieldset{border:none;margin:0;padding:0;display:grid;gap:12px}
#r2detail .plan-form .line{flex-wrap:wrap}
#r2detail .plan-form button{flex:1;background:var(--panel);padding:9px}
#r2detail .plan-form input[type=time]{font:600 19px system-ui;padding:7px;border-radius:10px;border:none}
#r2detail .plan-form .save-plan{flex:0 0 auto;background:var(--gold);color:#322609;padding-inline:24px}
#r2detail .plan-form [role=status]{padding-top:8px}
#r2detail nav{flex-wrap:wrap}
</style>
<form class="plan-form"><fieldset disabled>
<div class="line"><label>Automatický úklid<input type="checkbox"></label><button type="button" class="add-time">＋ Přidat čas</button></div>
<div class="line times" style="justify-content:flex-start"></div>
<b>Dny v týdnu <small>· bez výběru každý den</small></b><div class="line days"></div>
<b>Místnosti</b><div class="line zones"></div>
<div class="line"><span class="summary"></span><button class="save-plan" type="submit">Uložit plán</button></div>
</fieldset><div role="status"></div></form></section>
</main><dialog><b></b><p></p><div class="line"><button>Zrušit</button><button class="yes">Vynulovat</button></div></dialog>
</div>
`;
    r.querySelector('.bottom-nav').before(page);
    const q=s=>page.querySelector(s),all=s=>[...page.querySelectorAll(s)],dialog=q('dialog');
    const parts=[['Hlavní kartáč','main_brush','VYMĚNIT HLAVNÍ KARTÁČ'],['Boční kartáč','side_brush','VYMĚNIT BOČNÍ KARTÁČ'],['Filtr','filter','VYMĚNIT FILTR'],['Senzory','sensor_dirty','VYČISTIT SENZORY VYSAVAČE']];
    const key='r2d2-dashboard-limit',limit=q('.threshold input');
    try{const saved=localStorage.getItem(key);if(saved!==null&&Number(saved)>=0&&Number(saved)<=100)limit.value=saved}catch{}
    const val=id=>this._available(id)?.state;
    const number=v=>v!=null&&v!==''&&Number.isFinite(+v)?+v:null;
    const good=id=>this._hass?.states?.[id]&&this._hass.states[id].state!=='unavailable';
    const form=q('.plan-form'),fields=form.querySelector('fieldset'),notice=form.querySelector('[role=status]');
    const active=form.querySelector('[type=checkbox]'),times=form.querySelector('.times');
    const addTime=value=>{
      const row=document.createElement('span'),input=document.createElement('input'),remove=document.createElement('button');
      row.className='line';input.type='time';input.required=true;input.step=60;input.value=value;
      input.setAttribute('aria-label','Čas úklidu');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Odebrat čas');
      remove.onclick=()=>{if(times.children.length>1)row.remove();else notice.textContent='Ponech alespoň jeden čas nebo vypni plán.'};
      row.append(input,remove);times.append(row);
    };
    q('.add-time').onclick=()=>{addTime('');times.lastElementChild.firstElementChild.focus()};
    const planId=this._config.plan_id,url='config/automation/config/'+planId,tag=this._config.plan_name;
    const weekdays=['mon','tue','wed','thu','fri','sat','sun'];
    let snapshot,context,sequence=0,writing=false;
    const read=async()=>{
      try{return await this._hass.callApi('GET',url)}
      catch(e){if(Number(e.status_code??e.status)===404)return null;throw e}
    };
    const picked=cls=>all('.plan-form .'+cls+' button[aria-pressed=true]').map(b=>b.value);
    const summary=()=>{q('.plan-form .summary').textContent=!active.checked?'Plán vypnutý':picked('zones').length?'Vybráno místností: '+picked('zones').length:'Uklidit celý byt'};
    active.onchange=summary;
    function choices(cls,items,selected){
      const row=q('.plan-form .'+cls);row.replaceChildren();
      for(const [id,label] of items){
        const b=document.createElement('button');b.type='button';b.value=id;b.textContent=label;b.setAttribute('aria-pressed',String(selected.includes(id)));
        b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));summary()};
        row.append(b);
      }
    }
    const planContext=()=>{
      const a=this._available(this._config.vacuum)?.attributes;
      const list=a?.rooms?.[a.selected_map];
      if(!list?.length||a.selected_map_id==null)throw Error('Mapa není k dispozici.');
      return {id:String(a.selected_map_id),rooms:this._robotRooms().map(({id,name})=>[id,name])};
    };
    const readError=e=>e.status_code?'HA odmítl požadavek ('+e.status_code+'). Zkontroluj oprávnění správce.':e.message||'Plán není dostupný.';
    const loadPlan=async()=>{
      if(writing)return;
      const seq=++sequence;fields.disabled=true;notice.textContent='Načítám plán…';
      try{
        const cfg=await read();if(seq!==sequence)return;
        if(cfg&&cfg.alias!==tag)throw Error('ID již patří jiné automatizaci.');
        context=planContext();snapshot=JSON.stringify(cfg);
        const triggers=cfg?.triggers??cfg?.trigger??[],trigger=triggers[0];
        const saved=cfg?JSON.parse(cfg.description):null;
        if(cfg&&(!trigger||saved?.version!==1))throw Error('Neznámý formát plánu. Zkontroluj automatizaci v HA.');
        const ids=saved?.segments||[],changed=saved&&(saved.map!==context.id||ids.some(id=>!context.rooms.some(([n])=>n===id)));
        active.checked=!!cfg&&!changed&&trigger.enabled!==false;
        times.replaceChildren();
        if(!cfg)addTime('09:00');
        else for(const t of triggers){
          if(typeof t.at!=='string'||JSON.stringify(t.weekday)!==JSON.stringify(trigger.weekday)||t.enabled!==trigger.enabled)throw Error('Časy nemají stejné dny nebo stav. Zkontroluj plán v HA.');
          addTime(t.at.slice(0,5));
        }
        choices('days',weekdays.map((k,j)=>[k,['Po','Út','St','Čt','Pá','So','Ne'][j]]),trigger?.weekday||[]);
        choices('zones',context.rooms,changed?[]:ids);
        summary();fields.disabled=false;notice.textContent=changed?'Mapa se změnila. Vyber místnosti znovu.':'Bez výběru místností se uklidí celý byt.';
      }catch(e){if(seq===sequence)notice.textContent=readError(e)}
    };
    form.onsubmit=async e=>{
      e.preventDefault();if(writing||fields.disabled)return;
      const days=picked('days'),segments=picked('zones').map(Number);
      const starts=Array.from(times.querySelectorAll('input'),el=>el.value.slice(0,5)).sort();
      if(new Set(starts).size!==starts.length){notice.textContent='Každý čas zadej jen jednou.';return}
      if(!days.length)choices('days',weekdays.map((k,j)=>[k,['Po','Út','St','Čt','Pá','So','Ne'][j]]),weekdays);
      const vac=this._config.vacuum;
      const cfg={alias:tag,description:JSON.stringify({version:1,map:context.id,segments}),mode:'single',
        triggers:starts.map(at=>({trigger:'time',at:at+':00',weekday:days.length?days:weekdays,enabled:active.checked})),
        conditions:[{condition:'state',entity_id:vac,state:['docked','idle']},
          {condition:'template',value_template:"{{ (state_attr('"+vac+"', 'selected_map_id') | string) == '"+context.id+"' and ("+JSON.stringify(segments)+" | reject('in', ((state_attr('"+vac+"', 'rooms') or {}).get(state_attr('"+vac+"', 'selected_map'), []) | map(attribute='id') | map('int') | list)) | list | length == 0) }}"}],
        actions:[{action:segments.length?'dreame_vacuum.vacuum_clean_segment':'vacuum.start',target:{entity_id:vac},data:segments.length?{segments}:{}}]};
      writing=true;fields.disabled=true;notice.textContent='Ukládám…';
      try{
        if(JSON.stringify(await read())!==snapshot||JSON.stringify(planContext())!==JSON.stringify(context))throw Error('Plán nebo mapa se změnily. Znovu otevři Plánování.');
        await this._hass.callApi('POST',url,cfg);
        const result=await read();if(result?.alias!==tag)throw Error('Uložení plánu se nepodařilo ověřit.');
        snapshot=JSON.stringify(result);notice.textContent=active.checked?'Plán uložen v HA.':'Časové spuštění vypnuto.';
      }catch(err){notice.textContent=readError(err)}
      finally{writing=false;fields.disabled=false}
    };
    this._loadPlan=loadPlan;this._planReady=true;
    let pending='',saving=false;
    const tiles=parts.map(([name,k],i)=>{
      const tile=document.createElement('article');
      tile.innerHTML='<div class="line"><b>'+name+'</b><strong></strong></div><div class="track"><div></div></div><div class="line"><small></small><button>Vynulovat</button></div>';
      const id='button.r2d2_reset_'+(i===3?'sensor':k);
      tile.querySelector('button').onclick=()=>{
        pending=id;q('dialog b').textContent=name;
        q('dialog p').textContent=i===3?'Po vyčištění senzorů obnovit počítadlo na 100 %?':'Po výměně obnovit počítadlo životnosti na 100 %?';
        dialog.showModal();
      };
      q('#r2parts').append(tile);return {tile,id};
    });
    q('dialog button').onclick=()=>dialog.close();
    q('.yes').onclick=async()=>{
      if(saving||!pending||!dialog.open||!good(pending))return;
      saving=true;q('.yes').disabled=true;
      try{await this._hass.callService('button','press',{entity_id:pending});dialog.close()}
      catch{q('dialog p').textContent='Reset se nezdařil. Zkontroluj připojení vysavače.'}
      finally{saving=false;q('.yes').disabled=false}
    };
    const toggles=['child_lock','carpet_boost','resume_cleaning','auto_dust_collecting','dnd','cleaning_sequence','customized_cleaning'].map((k,i)=>{
      const el=all('.opts input[type=checkbox]')[i],id='switch.r2d2_'+k;
      el.onchange=()=>this._service('switch',el.checked?'turn_on':'turn_off',id);
      return {id,el};
    });
    const volume=q('.opts input[type=range]');
    volume.oninput=()=>{volume.nextElementSibling.textContent=volume.value+' %'};
    volume.onchange=()=>this._service('number','set_value','number.r2d2_volume',{value:+volume.value});
    const stats=['Počet úklidů','Celková plocha','Celková doba','Průměrný úklid','Poslední úklid','Poslední plocha a čas'].map(label=>{
      const tile=document.createElement('article');tile.innerHTML='<small>'+label+'</small><br><strong></strong>';q('#r2stats').append(tile);return tile.lastChild;
    });
    const errors={
      robot_stuck:'Vysavač uvízl',robot_stuck_on_threshold:'Vysavač uvízl na prahu',
      robot_stuck_on_carpet:'Vysavač uvízl na koberci',robot_stuck_on_curtain:'Vysavač se zamotal do závěsu',
      brush:'Zkontroluj hlavní kartáč',side_brush:'Zkontroluj boční kartáč',
      left_wheel_motor:'Chyba levého kola vysavače',right_wheel_motor:'Chyba pravého kola vysavače',
      left_wheell_speed:'Zkontroluj levé kolo vysavače',right_wheell_speed:'Zkontroluj pravé kolo vysavače',
      charger_get:'Vysavač se nemůže vrátit do stanice',station_disconnected:'Stanice vysavače odpojena',
      charge_fault:'Chyba nabíjení vysavače',charge_no_electric:'Zkontroluj napájení stanice',
      battery_low:'Slabá baterie vysavače',battery_fault:'Chyba baterie vysavače',
      low_battery_turn_off:'Vysavač se vypnul kvůli vybité baterii',
      filter_blocked:'Ucpaný filtr vysavače',no_box:'Chybí nádoba na prach',
      box_full:'Plná nádoba na prach',bin_full:'Plný zásobník stanice',bin_open:'Otevřený zásobník stanice',
      bumper:'Zkontroluj nárazník vysavače',bumper_repeat:'Zablokovaný nárazník vysavače',
      drop:'Kolo vysavače je ve vzduchu',drop_repeat:'Zkontroluj kola vysavače',
      cliff:'Zkontroluj senzory proti pádu',optical_flow:'Zkontroluj spodní senzor vysavače',
      fan:'Chyba ventilátoru vysavače',fan_speed_error:'Chyba otáček ventilátoru vysavače',
      lds_error:'Chyba laserového senzoru vysavače',lds_bumper:'Zkontroluj kryt laseru vysavače',
      laser:'Zkontroluj laser vysavače',blocked:'Vysavač je zablokovaný',
      route:'Vysavač nenašel cestu',no_go_zone:'Vysavač je v zakázané zóně',
      water_box_empty:'Vysavači došla voda',water_pump:'Chyba čerpadla vysavače',
      internal_error:'Vnitřní chyba vysavače'
    };
    const robotError=()=>{
      const robot=this._available(this._config.vacuum),a=robot?.attributes||{},sensor=this._available('sensor.r2d2_error');
      const codes=[sensor?.state,a.error].map(x=>String(x??'').trim().toLowerCase().replace(/[ -]+/g,'_')).filter(x=>!['','none','no_error','0','unknown','unavailable','ok'].includes(x));
      if(!codes.length&&!a.has_error&&robot?.state!=='error'&&val('binary_sensor.r2d2_problem')!=='on')return '';
      for(const code of codes){
        if(Object.hasOwn(errors,code))return errors[code];
        if(code.startsWith('robot_stuck_'))return errors.robot_stuck;
      }
      if(!codes.length)return 'Chyba vysavače';
      const detail=(sensor&&codes[0]===sensor.state&&this._hass.formatEntityState?.(sensor))||codes[0].replaceAll('_',' ');
      return 'Chyba vysavače · '+detail;
    };
    limit.oninput=()=>{limit.nextElementSibling.textContent=limit.value+' %';this._syncMaintenance()};
    limit.onchange=()=>{try{localStorage.setItem(key,limit.value)}catch{this._status('Limit nelze uložit')}};
    this._syncRobotInfo=()=>{
      
      const robot=this._available(this._config.vacuum),a=robot?.attributes||{};
      limit.nextElementSibling.textContent=limit.value+' %';
      q('.identity small').textContent=robotError()||(!robot?'Nedostupný':({docked:'V dokovací stanici',cleaning:'Uklízí',returning:'Návrat do stanice',paused:'Pozastaveno',idle:'Připraven'})[robot.state]||robot.state);
      q('.battery').replaceChildren(q('.battery ha-icon'),String(a.battery??val('sensor.r2d2_battery_level')??'–')+' %');
      tiles.forEach(({tile,id},i)=>{
        const k=parts[i][1],pct=number(a[k+'_left']),hours=number(a[k+'_time_left']);
        tile.style.boxShadow=pct!==null&&pct<=Number(limit.value)?'inset 0 0 0 2px #ec6262':'';
        tile.querySelector('strong').textContent=pct===null?'–':pct+' %';
        const bar=tile.querySelector('.track div');bar.style.width=Math.max(0,Math.min(100,pct||0))+'%';bar.style.background=pct<=20?'#ec6262':pct<40?'#eda74c':'#3cc597';
        tile.querySelector('small').textContent=hours===null?'Čas nedostupný':'Zbývá '+hours+' h';
        tile.querySelector('button').disabled=!robot||!good(id);
      });
      toggles.forEach(({id,el})=>{el.disabled=!this._available(id);el.checked=val(id)==='on'});
      const vol=this._available('number.r2d2_volume');
      volume.disabled=!vol;volume.max=vol?.attributes.max??100;
      if(this.shadowRoot.activeElement!==volume){volume.value=vol?.state??0;volume.nextElementSibling.textContent=vol?volume.value+' %':'–'}
      q('.opts small').textContent=[a.dnd_start,a.dnd_end].filter(Boolean).join(' – ');
      const fmt=n=>number(n)===null?'–':Number(n).toLocaleString('cs-CZ');
      const t=number(a.total_cleaning_time),c=number(a.cleaning_count),avg=c&&t!=null?Math.round(t*60/c):null,date=Date.parse(val('sensor.r2d2_cleaning_history'));
      const values=[fmt(c),fmt(a.total_cleaned_area)+' m²',t===null?'–':Math.floor(t/60)+' h '+t%60+' min',avg===null?'–':Math.floor(avg/60)+' min '+avg%60+' s',Number.isFinite(date)?new Date(date).toLocaleDateString('cs-CZ'):'–',fmt(a.cleaned_area)+' m² · '+fmt(a.cleaning_time)+' min'];
      stats.forEach((s,i)=>s.textContent=values[i]);
    };
    this._closeRobotInfo=()=>{if(dialog.open)dialog.close();pending=''};
  }
  _buildRobot(r){
    this._buildRobotInfo(r);
    const page=document.createElement('section');
    page.id='ha-robot';page.hidden=true;page.setAttribute('role','tabpanel');page.setAttribute('aria-label','R2D2');
    page.innerHTML=`<style>
    #ha-proposal #ha-robot:not([hidden]){display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:12px;padding:16px;flex:1;min-height:0}
    #ha-robot header,#ha-robot aside,#ha-robot button{display:flex;align-items:center;justify-content:space-evenly;gap:8px}
    #ha-robot header{font-size:17px;font-weight:600;flex-wrap:wrap}
    #ha-robot main{display:grid;grid-template-columns:3fr 2fr;min-height:0;gap:14px}
    #ha-robot article,#ha-robot button,#ha-robot dialog{border:0;border-radius:18px;background:var(--surface,rgba(124,155,190,.18));color:inherit}
    #ha-robot article{position:relative;display:grid;place-items:center;overflow:hidden}
    #ha-robot img,#ha-robot .plan{position:absolute;width:100%;height:100%;object-fit:contain}
    #ha-robot article{background-image:radial-gradient(#819fbd42 1px,transparent 1px);background-size:18px 18px}
    #ha-robot .plan{padding:9px}
    #ha-robot article [hidden]{display:none}
    #ha-robot .plan text{font:650 13px system-ui;fill:#142d46;text-anchor:middle}
    #ha-robot article .map-mode{position:absolute;bottom:6px;right:6px;background:#20344b;color:white;padding:7px;font-size:12px;min-height:38px}
    #ha-robot .rooms{display:grid;grid-template-rows:none;grid-auto-rows:minmax(48px,1fr);gap:8px;overflow:auto}
    #ha-robot button{padding:10px 15px;min-height:44px;font:600 16px system-ui;justify-content:center;touch-action:manipulation;user-select:none}
    #ha-robot .rooms button{justify-content:flex-start}
    #ha-robot small{margin-left:auto;font-size:13px}
    #ha-robot button[aria-pressed=true],#ha-robot .start{background:var(--on);color:var(--onink)}
    #ha-robot button[aria-pressed=true]:after{content:'✓'}
    #ha-robot button:disabled{opacity:.45}
    #ha-robot aside button{flex:1}#ha-robot aside .start{flex:1.45}
    #ha-robot dialog{background:light-dark(#fff,#20344b);color:var(--ink);padding:24px}
    #ha-robot dialog::backdrop{background:#0008}
    #ha-robot dialog label{display:flex;justify-content:space-between;align-items:center;gap:20px;margin:16px 0}
    #ha-robot select{padding:10px;font-size:16px;border-radius:10px}
    @media(max-width:750px){#ha-robot small{display:none}#ha-robot button{font-size:13px;padding:6px}#ha-robot main{grid-template-columns:1fr 1fr}#ha-robot aside{flex-wrap:wrap}}
    </style>
    <header><span></span><span></span><span></span></header>
    <main><article><span hidden>Mapa není dostupná</span><img hidden alt="Mapa bytu">
    <svg class="plan" viewBox="0 0 360 420" aria-label="Orientační plán bytu" role="img">
    <g class="areas" stroke="#526d86" stroke-width="3.5" stroke-linejoin="round">
    </g>
    <g class="labels" pointer-events="none"></g>
    <g class="robot-marker" pointer-events="none"><circle r="12" fill="white" stroke="#324960" stroke-width="2"/><circle cy="3" r="4" fill="#35b389"/></g>
    </svg><button class="map-mode">Živá mapa</button></article><div class="rooms"></div></main>
    <aside><button class="start"><ha-icon icon="mdi:play"></ha-icon><span></span></button><button><ha-icon icon="mdi:pause"></ha-icon>Pauza</button><button><ha-icon icon="mdi:home"></ha-icon>Do stanice</button><button><ha-icon icon="mdi:delete-outline"></ha-icon>Vysypat</button></aside>
    <dialog><b></b><label>Výkon<select></select></label><label>Opakování<select></select></label><button>Hotovo</button></dialog>`;
    r.querySelector('.bottom-nav').before(page);
    const q=s=>page.querySelector(s),dialog=q('dialog'),img=q('img'),selected=new Set();
    const hold=this._panelHold=(b,tap,long)=>{
      let timer,skip=false;
      const cancel=()=>clearTimeout(timer);
      b.onpointerdown=e=>{cancel();skip=false;if(e.button===0)timer=setTimeout(()=>{skip=true;long()},550)};
      b.onpointerup=cancel;b.onpointercancel=()=>{cancel();skip=true};
      b.onpointerleave=e=>{if(e.buttons!==0){cancel();skip=true}};
      b.oncontextmenu=e=>e.preventDefault();
      b.onclick=e=>{cancel();if(!skip||!e.detail)tap();skip=false};
      b.onkeydown=e=>{if(e.key==='F2')long()};
      this._cleanup.push(cancel);return cancel;
    };
    let rooms=[],signature=null,buttons=[],areas=[],geometry=null;
    const cleanupRooms=[];
    const power={quiet:'Tichý',silent:'Tichý',standard:'Standardní',strong:'Silný',turbo:'Turbo'};
    const roomId=(i,key)=>'select.r2d2_room_'+i+'_'+key;
    const ordered=()=>{
      const rank=i=>Number(this._available(roomId(i,'order'))?.state)||Number(geometry?.[i]?.order)||999;
      return rooms.map(r=>r.id).sort((a,b)=>rank(a)-rank(b)||a-b);
    };
    this._robotRooms=()=>{refreshMap(this._available(vac));return ordered().map(id=>rooms.find(r=>r.id===id))};
    const edit=i=>{
      q('dialog b').textContent=rooms.find(r=>r.id===i).name;
      ['suction_level','cleaning_times'].forEach((key,j)=>{
        const id=roomId(i,key),s=this._available(id),el=dialog.querySelectorAll('select')[j];
        const options=s?.attributes.options||[];
        el.replaceChildren(...options.map(x=>new Option(power[x]||x,x,false,x===s.state)));
        el.disabled=!options.length;
        if(!options.length)el.append(new Option('Nedostupné'));
        el.onchange=()=>this._service('select','select_option',id,{option:el.value});
      });dialog.showModal();
    };
    q('dialog button').onclick=()=>dialog.close();
    const makeButton=({id:i,name,icon})=>{
      const b=document.createElement('button'),glyph=document.createElement('ha-icon');
      glyph.setAttribute('icon',icon&&icon!=='mdi:home-outline'?icon:'mdi:floor-plan');
      b.append(glyph,name,document.createElement('small'));q('.rooms').append(b);
      const toggle=()=>{if(selected.has(i))selected.delete(i);else selected.add(i);sync()};
      cleanupRooms.push(hold(b,toggle,()=>edit(i)));
      return b;
    };
    const [start,pause,dock,empty]=page.querySelectorAll('aside button'),vac=this._config.vacuum,bin='button.r2d2_start_auto_empty';
    const info=page.querySelectorAll('header span');
    let busy=false,lastMap='',live=false;
    const trail=document.createElementNS('http://www.w3.org/2000/svg','path');
    for(const [k,v] of Object.entries({fill:'none',stroke:'#116a96','stroke-width':'2.2','stroke-linecap':'round','pointer-events':'none'}))trail.setAttribute(k,v);
    q('.areas').after(trail);
    let project=()=>null;
    let points=[],previousState,previousCam,lastPoint=0,dirty=false;
    let pendingRun=null,runMinutes=0,runMap=null;
    const estimateMinutes=selected=>{
      const val=id=>this._available(id)?.state;
      if(!geometry||!rooms.length)return 0;
      const whole=!selected.size;
        // Approximate floor area after overlapping room bounds are partitioned.
        const weights=rooms.map(({id})=>{
          const b=geometry[id],area=(b.x1-b.x0)*(b.y1-b.y0);
          const overlap=rooms.reduce((sum,r)=>{
            const other=geometry[r.id];
            if((other.x1-other.x0)*(other.y1-other.y0)>=area)return sum;
            return sum+Math.max(0,Math.min(b.x1,other.x1)-Math.max(b.x0,other.x0))*Math.max(0,Math.min(b.y1,other.y1)-Math.max(b.y0,other.y0));
          },0);
          const passes=parseInt(val(roomId(id,'cleaning_times')),10)||Number(b.cleaning_times)||2;
          return {id,area:Math.max(area*.1,area-overlap),passes};
        });
        const total=weights.reduce((sum,r)=>sum+r.area,0);
        const portion=weights.reduce((sum,r)=>sum+(whole||selected.has(r.id)?r.area*r.passes:0),0);
        // Initial reference: user's 45-minute run with two passes per room.
      return total>0?Math.max(1,Math.round(45*portion/(2*total))):0;
    };
    const updateMeter=robot=>{
      const state=robot?.state,a=robot?.attributes||{},running=['cleaning','paused'].includes(state);
      if(!running){
        if(['idle','docked','returning'].includes(state))runMinutes=0;
        return;
      }
      if(!runMinutes||runMap!==a.selected_map_id){
        const ids=Array.isArray(a.active_segments)?a.active_segments.map(Number):[];
        const pending=pendingRun&&pendingRun.until>Date.now()&&pendingRun.map===a.selected_map_id;
        runMinutes=pending?pendingRun.minutes:estimateMinutes(new Set(ids));
        runMap=a.selected_map_id;pendingRun=null;
      }
    };
        this._trackRobot=()=>{
      const robot=this._available(vac),state=robot?.state,cam=refreshMap(robot);
      updateMeter(robot);
      if(!robot||!cam||!geometry){lastPoint=0;return}
      if(previousCam===cam&&previousState===state)return;
      if(state==='cleaning'&&['idle','docked'].includes(previousState)){points=[];dirty=true;lastPoint=0}
      previousState=state;previousCam=cam;
      const p=project(cam.attributes.vacuum_position);
      if(!p||state!=='cleaning'){lastPoint=0;return}
      const last=points.at(-1),now=Date.now();
      const distance=last?Math.hypot(last.x-p[0],last.y-p[1]):Infinity;
      if(distance<0.6)return;
      points.push({x:p[0],y:p[1],move:distance>55||!lastPoint||now-lastPoint>45000});
      if(points.length>6000)points.shift();
      dirty=true;lastPoint=now;
    };
    const plan=q('.plan'),mode=q('.map-mode');
    const original=this._config.floorplan.paths||[];
    q('.areas').replaceChildren();
    const template=this._config.floorplan.boxes||[];
    const svg=tag=>document.createElementNS(plan.namespaceURI,tag);
    const draw=()=>{
      const boxes=rooms.map(r=>geometry[r.id]);
      const left=Math.min(...boxes.map(b=>b.x0)),right=Math.max(...boxes.map(b=>b.x1));
      const top=Math.max(...boxes.map(b=>b.y1)),bottom=Math.min(...boxes.map(b=>b.y0));
      const scale=Math.min(328/(right-left),400/(top-bottom));
      const indices=boxes.map(b=>template.findIndex(t=>t.every((v,i)=>Math.abs(v-[b.x0,b.y0,b.x1,b.y1][i])<75)));
      const known=original.length===boxes.length&&this._config.floorplan.labels?.length===boxes.length&&new Set(indices).size===boxes.length&&!indices.includes(-1);
      project=p=>{
        const x=Array.isArray(p)?p[0]:p?.x,y=Array.isArray(p)?p[1]:p?.y;
        if(!Number.isFinite(x)||!Number.isFinite(y))return null;
        return known?[29+(x-left)*287/(right-left),9+(top-y)*400/(top-bottom)]:[180+(x-(left+right)/2)*scale,210-(y-(top+bottom)/2)*scale];
      };
      const xs=[...new Set(boxes.flatMap(b=>[b.x0,b.x1]))].sort((a,b)=>a-b);
      const ys=[...new Set(boxes.flatMap(b=>[b.y0,b.y1]))].sort((a,b)=>a-b);
      const centers=boxes.map(b=>[b.x??(b.x0+b.x1)/2,b.y??(b.y0+b.y1)/2]);
      const cells=boxes.map(()=>[]);
      // Split overlapping bounding boxes into cells, preferring the smaller room.
      for(let x=1;x<xs.length;x++)for(let y=1;y<ys.length;y++){
        const a=xs[x-1],b=xs[x],c=ys[y-1],d=ys[y];
        let winner=-1,best=Infinity;
        boxes.forEach((box,j)=>{
          if(a<box.x0||b>box.x1||c<box.y0||d>box.y1)return;
          const score=(box.x1-box.x0)*(box.y1-box.y0);
          if(score<best){best=score;winner=j}
        });
        if(winner>=0)cells[winner].push([x,y]);
      }
      areas=rooms.map((room,j)=>{
        const g=svg('g'),path=svg('path'),label=svg('text');
        if(known)path.setAttribute('d',original[indices[j]]);
        else{
          const edges=new Map(),parts=[];
          for(const [x,y] of cells[j]){
            const corners=[[x-1,y-1],[x,y-1],[x,y],[x-1,y]].map(([i,k])=>project([xs[i],ys[k]]).join(','));
            parts.push('M'+corners.join('L')+'Z');
            corners.forEach((a,i)=>{const b=corners[(i+1)%4],key=[a,b].sort().join(' ');if(!edges.delete(key))edges.set(key,'M'+a+'L'+b)});
          }
          path.setAttribute('stroke','none');path.setAttribute('d',parts.join(''));
          const wall=svg('path');wall.setAttribute('d',[...edges.values()].join(''));wall.setAttribute('fill','none');g.append(wall);
        }
        g.prepend(path);g.style.cursor='pointer';g.onclick=()=>buttons[j].click();q('.areas').append(g);
        const [x,y]=known?this._config.floorplan.labels[indices[j]]:project(centers[j]);
        label.setAttribute('x',x);label.setAttribute('y',y+4);label.textContent=room.name;
        if(room.name.length>11){label.setAttribute('textLength',90);label.setAttribute('lengthAdjust','spacingAndGlyphs')}
        q('.labels').append(label);return path;
      });
    };
    const refreshMap=robot=>{
      const attr=robot?.attributes||{},map=attr.selected_map||this._available('select.r2d2_selected_map')?.state;
      const list=attr.rooms?.[map];
      const next=Array.isArray(list)?list.map(r=>({id:Number(r.id),name:r.name,icon:r.icon})).filter(r=>Number.isInteger(r.id)&&r.id>0&&r.name).sort((a,b)=>a.id-b.id):[];
      const matches=c=>c&&c.state!=='unavailable'&&c.attributes.rooms&&(!c.attributes.map_name||c.attributes.map_name===map)&&next.length&&next.length===Object.keys(c.attributes.rooms).length&&next.every(r=>{
        const b=c.attributes.rooms[r.id];return b&&[b.x0,b.x1,b.y0,b.y1].every(Number.isFinite)&&b.x1>b.x0&&b.y1>b.y0;
      });
      const base=this._available('camera.r2d2_map_1');
      const cam=matches(base)?base:Object.entries(this._hass?.states||{}).find(([id,c])=>id.startsWith('camera.r2d2_map')&&matches(c))?.[1];
      geometry=cam?.attributes.rooms;
      const key=JSON.stringify([map,next,cam?.attributes.map_id,next.map(r=>{const b=geometry?.[r.id];return b&&[b.x0,b.y0,b.x1,b.y1,b.unique_id]})]);
      if(signature!==key){
        signature=key;rooms=next;selected.clear();if(dialog.open)dialog.close();
        for(const cancel of cleanupRooms.splice(0)){cancel();const idx=this._cleanup.indexOf(cancel);if(idx>=0)this._cleanup.splice(idx,1)}
        q('.rooms').replaceChildren();buttons=rooms.map(makeButton);
        q('.areas').replaceChildren();q('.labels').replaceChildren();areas=[];project=()=>null;
        points=[];dirty=true;lastPoint=0;previousCam=null;
        if(geometry)draw();
      }
      return cam;
    };
    mode.onclick=()=>{live=!live;sync()};
    img.onload=()=>{img.hidden=!live;q('article span').hidden=true};
    img.onerror=()=>{img.hidden=true;q('article span').hidden=!live;lastMap=''};
    const sync=()=>{
      
      const robot=this._available(vac),state=robot?.state,attr=robot?.attributes||{};
      const val=id=>this._available(id)?.state;
      const cam=refreshMap(robot),valid=rooms.length>0;
      if(!geometry){q('article span').textContent='Čekám na souřadnice mapy'}else q('article span').textContent='Mapa není dostupná';
      const battery=attr.battery??val('sensor.r2d2_battery_level');
      info[0].textContent='Baterie '+(battery==null?'–':battery+' %');
      const room=rooms.find(x=>x.id===Number(attr.current_segment))?.name||val('sensor.r2d2_current_room');
      info[2].textContent=state==='cleaning'?'Uklízí: '+(room||'–'):state==='paused'?'Pauza':!robot?'Nedostupný':!valid?'Zkontroluj mapu':'Místnost: –';
      const src=cam?.attributes.entity_picture;
      const stamp=src&&src+'|'+cam.last_updated;
      plan.style.display=live?'none':'block';mode.textContent=live?'Půdorys':'Živá mapa';
      this._trackRobot();
      if(dirty){trail.setAttribute('d',points.map((p,i)=>(!i||p.move?'M':'L')+p.x+' '+p.y).join(' '));dirty=false}
      trail.style.display=valid?'':'none';
      const position=project(state==='docked'?cam?.attributes.charger_position:cam?.attributes.vacuum_position);
      const order=ordered();
      buttons.forEach((b,j)=>b.style.order=order.indexOf(rooms[j].id));
      const marker=q('.robot-marker');marker.style.display=valid&&position?'block':'none';
      if(position)marker.setAttribute('transform','translate('+position.join(' ')+')');
      areas.forEach((path,i)=>path.setAttribute('fill',selected.has(rooms[i].id)?'#ffda74':'#a5ceec'));
      if(!live||!src){lastMap='';img.hidden=true;q('article span').hidden=!live&&!!geometry}
      else if(stamp!==lastMap){lastMap=stamp;img.src=src+(src.includes('?')?'&':'?')+'v='+encodeURIComponent(cam.last_updated||cam.state)}
      buttons.forEach((b,j)=>{
        b.disabled=!valid||busy;b.setAttribute('aria-pressed',String(selected.has(rooms[j].id)));
        const p=val(roomId(rooms[j].id,'suction_level')),c=val(roomId(rooms[j].id,'cleaning_times'));
        b.querySelector('small').textContent=[power[p]||p,c].filter(Boolean).join(' · ');
      });
      const whole=!selected.size||selected.size===rooms.length;
      const duration=['cleaning','paused'].includes(state)?runMinutes:estimateMinutes(selected);
      info[1].textContent='Odhad úklidu: '+(duration?'cca '+duration+' min':'–');
      start.querySelector('span').textContent=state==='paused'?'Pokračovat':(whole?'Uklidit celý byt':'Spustit úklid ('+selected.size+')');
      start.disabled=busy||!robot||(state!=='paused'&&(!valid||!['idle','docked'].includes(state)));
      pause.disabled=busy||state!=='cleaning';dock.disabled=busy||!robot||['docked','returning'].includes(state);
      empty.disabled=busy||state!=='docked'||!this._hass?.states[bin]||this._hass.states[bin].state==='unavailable';
    };
    const run=async(domain,service,entity_id=vac,data={})=>{
      if(busy)return;busy=true;sync();
      try{await this._hass.callService(domain,service,{entity_id,...data});this._status('')}
      catch(e){pendingRun=null;this._status('Příkaz se nezdařil: '+e.message)}
      finally{busy=false;sync()}
    };
    start.onclick=()=>{
      sync();if(start.disabled)return;
      if(this._available(vac)?.state==='paused'){run('vacuum','start');return}
      pendingRun={minutes:estimateMinutes(selected),map:this._available(vac)?.attributes.selected_map_id,until:Date.now()+90000};
      if(!selected.size||selected.size===rooms.length)run('vacuum','start');
      else run('dreame_vacuum','vacuum_clean_segment',vac,{segments:ordered().filter(i=>selected.has(i))});
    };
    pause.onclick=()=>run('vacuum','pause');dock.onclick=()=>run('vacuum','return_to_base');empty.onclick=()=>run('button','press',bin);
    this._syncRobot=sync;
    this._exitRobot=()=>{if(dialog.open)dialog.close();selected.clear();live=false;lastMap='';img.removeAttribute('src');img.hidden=true};
  }
}
if(!customElements.get('r2d2-pc'))customElements.define('r2d2-pc',R2D2Desktop);
