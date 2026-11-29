(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const p of n.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function i(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=i(s);fetch(s.href,n)}})();const a=(t,e=document)=>e.querySelector(t);function o(t){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function v(t,e="neutral"){return`<span class="badge ${o(e)}">${o(t)}</span>`}function g(t,e){const i=e==="revision";return`<div class="${i?"suggest":"quote"}" data-${i?"revision":"evidence"}-source="true">${o(t)}</div>`}const f=[{id:"scope",title:"第一条　服务范围",text:"服务方完成软件安装、基础配置和管理员培训，并提交部署记录及培训材料。"},{id:"acceptance",title:"第二条　验收条件",text:"软件部署完成后，由服务方自行确认交付成果，视为验收通过。"},{id:"payment",title:"第三条　付款安排",text:"采购方应在合同生效后十个工作日内支付全部服务费。"}],d=[{clause:f[1],level:"high",label:"高风险",title:"验收由服务方单方确认",reason:"合同未约定采购方如何核验交付成果，也未说明发现不合格时如何处理。",revision:"服务方完成部署并提交交付材料后，采购方按双方确认的验收清单组织验收。验收不合格的，由服务方整改后重新提交验收。"},{clause:f[2],level:"medium",label:"中风险",title:"全额付款早于验收",reason:"尾款与验收没有关联。交付不符合约定时，采购方已经支付全部服务费。",revision:"首付款于合同生效后支付，尾款于采购方验收通过并收到合格发票后支付。各期金额和付款期限以双方确认的付款计划为准。"}],h=a("#start-review"),w=a("#sample-clauses"),u=a("#review-body"),$=a("#review-count"),m=a("#review-status"),l=new Set;let c=null;function b(){w.innerHTML=f.map(({id:t,title:e,text:i})=>`
    <article class="experience-clause${t===c?.clause.id?" is-highlighted":""}" id="clause-${t}">
      <h3>${o(e)}</h3><p>${o(i)}</p>
    </article>`).join("")}function y(){$.textContent=`${l.size} / ${d.length} 已采纳`,$.hidden=!1;const t=l.has(c.clause.id);u.innerHTML=`
    <div class="experience-findings" aria-label="风险列表">
      ${d.map(e=>`
        <button class="experience-finding" type="button" data-finding="${e.clause.id}" aria-pressed="${e===c}">
          ${v(e.label,e.level)}
          <span>${o(e.title)}</span>
          ${l.has(e.clause.id)?v("已采纳","success"):""}
        </button>`).join("")}
    </div>
    <div class="experience-detail">
      <a class="experience-source" href="#clause-${c.clause.id}">${o(c.clause.title)} <span aria-hidden="true">↗</span></a>
      <h3>原文摘录</h3>
      ${g(c.clause.text,"evidence")}
      <h3>触发原因</h3>
      <p>${o(c.reason)}</p>
      <h3>建议修改文本</h3>
      ${g(c.revision,"revision")}
      <button class="btn ${t?"outline":"primary"}" id="review-decision" type="button">
        ${t?"撤销采纳":"采纳建议"}
      </button>
    </div>`}function x(t){c=t,b(),y()}h.addEventListener("click",()=>{l.clear(),x(d[0]),h.textContent="重新审查样例",m.textContent="样例审查完成，发现两项风险。",a("[data-finding]",u).focus()});u.addEventListener("click",t=>{const e=t.target.closest("[data-finding]");if(e){const i=e.dataset.finding;x(d.find(r=>r.clause.id===i)),a(`[data-finding="${i}"]`,u).focus()}if(t.target.closest("#review-decision")){const i=c.clause.id,r=l.delete(i);r||l.add(i),m.textContent=r?"已撤销样例采纳。":"已采纳这条样例建议。",y(),a("#review-decision",u).focus()}});b();
