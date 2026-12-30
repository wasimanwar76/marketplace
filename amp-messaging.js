/* AMP shared message centre • real Supabase data, no simulated messages. */
(() => {
  "use strict";
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const date = (v) => v && !isNaN(new Date(v)) ? new Date(v).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"}) : "";
  const ids = (v) => String(v ?? "");
  const matches = (a,b) => a != null && b != null && ids(a) === ids(b);
  const photo = (v) => /^https?:\/\//i.test(String(v || "")) ? esc(v) : "";
  const initials = (v) => (String(v || "AMP").trim().split(/\s+/).slice(0,2).map(x=>x[0] || "").join("").toUpperCase() || "AMP");
  const errorText = (e) => {
    const raw = String(e?.message || e || "");
    if (/permission denied|row.level security|42501/i.test(raw)) return "Message access is unavailable for this account. Please contact AMP support.";
    if (/fetch|network|timeout/i.test(raw)) return "Connection interrupted. Please check your internet connection and try again.";
    return "We couldn't complete this request. Please try again.";
  };
  async function allPages(factory, pageSize = 200) {
    const out = [];
    for (let offset=0;;offset+=pageSize) {
      const {data,error} = await factory().range(offset,offset+pageSize-1);
      if (error) throw error;
      out.push(...(data || []));
      if (!data || data.length < pageSize) return out;
    }
  }
  function normalize(row) {
    return {...row,
      product_title: row.product_title || "Listing unavailable",
      seller_name: row.seller_name || "Marketplace seller",
      latest_body: row.latest_body ?? row.message ?? "",
      latest_sender_id: row.latest_sender_id ?? row.customer_id,
      last_message_at: row.last_message_at || row.created_at
    };
  }
  async function fetchInbox(client,user,role) {
    if (!client || !user || !["visitor","seller"].includes(role)) throw new Error("Sign in required");
    const field = role === "seller" ? "seller_id" : "customer_id";
    let rows;
    try {
      rows = await allPages(() => client.rpc("amp_inbox", {p_role:role}).order("last_message_at",{ascending:false}).order("id",{ascending:false}));
    } catch(e) {
      // Existing installations can use the direct queries until the optional RPC is installed.
      if (!/PGRST202|42883|could not find the function|function.*does not exist/i.test(String(e.code)+" "+e.message)) throw e;
      rows = await allPages(() => client.from("inquiries").select("id,item_id,seller_id,customer_id,customer_name,customer_email,customer_phone,message,status,created_at,updated_at").eq(field,user.id).order("created_at",{ascending:false}).order("id",{ascending:false}));
      // Fetch current item and seller references in small batches; don't depend on foreign-key aliases.
      for (let i=0;i<rows.length;i+=30) {
        const batch=rows.slice(i,i+30);
        const items=await client.from("items").select("id,title,image_urls").in("id",[...new Set(batch.map(r=>r.item_id))]);
        const profiles=await client.from("profiles").select("id,full_name").in("id",[...new Set(batch.map(r=>r.seller_id))]);
        const itemMap=new Map((items.data||[]).map(x=>[x.id,x]));
        const profileMap=new Map((profiles.data||[]).map(x=>[x.id,x]));
        for (let j=0;j<batch.length;j+=6) await Promise.all(batch.slice(j,j+6).map(async r=>{
          const item=itemMap.get(r.item_id);
          r.product_title=item?.title; r.product_image=item?.image_urls?.[0]; r.seller_name=profileMap.get(r.seller_id)?.full_name;
          const latest=await client.from("inquiry_messages").select("id,sender_id,body,created_at").eq("inquiry_id",r.id).order("created_at",{ascending:false}).order("id",{ascending:false}).limit(1);
          if(latest.error) throw latest.error;
          const m=latest.data?.[0];
          if(m) {r.latest_body=m.body;r.latest_sender_id=m.sender_id;r.last_message_at=m.created_at;r.latest_message_id=m.id;}
        }));
      }
    }
    return rows.filter(r=>matches(r[field],user.id)).map(normalize).sort((a,b)=>new Date(b.last_message_at)-new Date(a.last_message_at));
  }
  const statusFor = (r,userId) => !r.customer_id ? ["Guest enquiry","guest"] : matches(r.latest_sender_id,userId) ? ["Awaiting reply","waiting"] : ["Reply available","reply"];
  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3a8.4 8.4 0 0 1 8.5 8.5Z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" stroke-width="2.5"/></svg>';
  function renderCards(host,rows,user,role,query="") {
    const q=String(query).trim().toLowerCase();
    const visible=rows.filter(r=>[r.customer_name,r.customer_email,r.seller_name,r.product_title,r.latest_body,r.message,r.id].some(x=>String(x||"").toLowerCase().includes(q)));
    host.innerHTML=visible.length ? '<div class="amp-inbox-list">'+visible.map(r=>{
      const other=role==="seller" ? r.customer_name||"Marketplace buyer" : r.seller_name;
      const [label,kind]=statusFor(r,user.id);
      const picture=photo(r.product_image);
      const openAttr=role==="seller"?"data-customer":"data-visitor-thread";
      const productAttr=role==="seller"?"data-view-product":"data-inquiry-product";
      return '<article class="amp-inbox-card"><div class="amp-inbox-thumb">'+(picture?'<img src="'+picture+'" alt="" loading="lazy">':'<span>'+esc(initials(other))+'</span>')+'</div><div class="amp-inbox-main"><div class="amp-inbox-top"><strong>'+esc(other)+'</strong><time>'+esc(date(r.last_message_at))+'</time></div><div class="amp-inbox-product">'+esc(r.product_title)+'</div><p class="amp-inbox-preview">'+(matches(r.latest_sender_id,user.id)?'<b>You: </b>':'')+esc(r.latest_body)+'</p><div class="amp-inbox-bottom"><span class="amp-inbox-tag '+kind+'">'+esc(label)+'</span><span class="amp-inbox-ref">#'+esc(ids(r.id).slice(0,8).toUpperCase())+'</span></div></div><div class="amp-inbox-actions">'+(r.item_id?'<button type="button" class="amp-outline" '+productAttr+'="'+esc(r.item_id)+'">View listing</button>':'')+'<button type="button" class="amp-primary" '+openAttr+'="'+esc(r.id)+'">'+icon+' Open chat</button></div></article>';
    }).join("")+'</div>':'<div class="amp-inbox-empty">'+icon+'<strong>'+(q?"No matching conversations":"No conversations yet")+'</strong><p>'+(q?"Try a different name, listing or message.":role==="seller"?"Buyer messages about your listings will appear here.":"Open a listing and choose Message seller to start a conversation.")+'</p></div>';
    host.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{img.parentElement.textContent="AMP";}));
    return visible.length;
  }
  const mounts=new WeakMap();
  function unmount(host) { mounts.get(host)?.(); }
  function mount(client,user,row,host,opts={}) {
    if (!host) return;
    unmount(host);
    if (!user || !row || !(matches(row.seller_id,user.id)||matches(row.customer_id,user.id))) {
      host.textContent="This conversation is unavailable for your account."; return;
    }
    const isSeller=matches(row.seller_id,user.id), partner=isSeller?(row.customer_name||"Marketplace buyer"):(row.seller_name||"Marketplace seller");
    host.innerHTML='<section class="amp-chat"><header class="amp-chat-header"><span class="amp-chat-avatar">'+esc(initials(partner))+'</span><div><strong>'+esc(partner)+'</strong><p>'+esc(row.product_title||"Listing conversation")+'</p></div><button class="amp-outline amp-chat-refresh" type="button" aria-label="Refresh conversation">Refresh</button></header><p class="amp-chat-state" role="status">Connecting to your conversation…</p><div class="amp-chat-log" role="log" aria-label="Conversation history" aria-live="polite" aria-relevant="additions"><div class="amp-chat-loading"><i></i> Loading messages…</div></div><form class="amp-chat-compose"><label class="amp-chat-input-label">Message<textarea required maxlength="4000" rows="2" placeholder="Type your message…" aria-label="Type your message"></textarea></label><div class="amp-compose-bottom"><small class="amp-chat-count">0 / 4000</small><small class="amp-chat-key">Enter to send · Shift + Enter for a new line</small><button type="submit" class="amp-primary amp-send" disabled>Send message <span aria-hidden="true">➤</span></button></div></form><p class="amp-chat-feedback" role="status"></p></section>';
    const root=host.firstElementChild, log=root.querySelector(".amp-chat-log"), form=root.querySelector("form"), input=form.querySelector("textarea"), send=form.querySelector("button"), feedback=root.querySelector(".amp-chat-feedback"), status=root.querySelector(".amp-chat-state"), refreshBtn=root.querySelector(".amp-chat-refresh"), count=root.querySelector(".amp-chat-count");
    let closed=false,busy=false,ready=false,loading=false,queued=false,previous="",timer=null,channel=null,observer=null,nonce=null;
    const guest=!row.customer_id;
    form.hidden=guest; if(guest) feedback.textContent="This older enquiry was sent without a visitor account. No inbox is linked; use the contact information provided.";
    function disabled(){send.disabled=busy||!ready||!input.value.trim()||guest;}
    function connected(){return host.isConnected&&host.firstElementChild===root&&!host.closest("dialog:not([open])")&&!host.closest(".hidden");}
    function destroy(){
      if(closed)return;closed=true;clearInterval(timer);observer?.disconnect();
      if(channel) Promise.resolve(client.removeChannel(channel)).catch(()=>{});
      if(mounts.get(host)===destroy)mounts.delete(host);
    }
    mounts.set(host,destroy);
    async function refresh(){
      if(closed)return;
      if(loading){queued=true;return;}
      loading=true;
      try{
        const data=await allPages(()=>client.from("inquiry_messages").select("id,sender_id,body,created_at").eq("inquiry_id",row.id).order("created_at",{ascending:true}).order("id",{ascending:true}));
        if(closed)return;
        const messages=[{id:"original",sender_id:row.customer_id,body:row.message,created_at:row.created_at},...data];
        const signature=JSON.stringify(messages);
        if(signature!==previous){
          const nearBottom=log.scrollHeight-log.scrollTop-log.clientHeight<90, initial=!previous;
          previous=signature; const fragment=document.createDocumentFragment();let day="";
          for(const m of messages){
            const d=m.created_at?new Date(m.created_at).toLocaleDateString(undefined,{dateStyle:"medium"}):"";
            if(d!==day){day=d;const sep=document.createElement("div");sep.className="amp-chat-day";sep.textContent=d;fragment.append(sep);}
            const mine=matches(m.sender_id,user.id), bubble=document.createElement("article");
            bubble.className="amp-bubble"+(mine?" mine":"");bubble.dataset.messageId=m.id;
            const label=document.createElement("strong");label.textContent=mine?"You":partner;
            const body=document.createElement("p");body.textContent=m.body||"";
            const stamp=document.createElement("time");stamp.textContent=(m.created_at?new Date(m.created_at).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"}):"")+(mine?" · Sent":"");
            bubble.append(label,body,stamp);fragment.append(bubble);
          }
          log.replaceChildren(fragment);
          if(initial||nearBottom||busy)log.scrollTop=log.scrollHeight;
          if(!initial)opts.onChange?.();
        }
        ready=true;status.textContent="Messages up to date · Automatic refresh enabled";
      }catch(e){
        if(closed)return;
        console.warn("AMP conversation refresh",e);
        status.textContent=errorText(e)+" Use Refresh to retry.";
        if(!previous){log.textContent="Conversation history could not be loaded.";ready=false;}
      }finally{loading=false;disabled();if(queued&&!closed){queued=false;void refresh();}}
    }
    input.addEventListener("input",()=>{count.textContent=input.value.length+" / 4000";if(nonce?.body!==input.value.trim())nonce=null;disabled();});
    input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!send.disabled)form.requestSubmit();}});
    form.addEventListener("submit",async e=>{
      e.preventDefault();const body=input.value.trim();
      if(closed||guest||busy||!ready||!body||body.length>4000)return;
      busy=true;disabled();input.readOnly=true;send.textContent="Sending…";feedback.textContent="Sending your message…";
      try{
        if(!nonce||nonce.body!==body)nonce={body,id:crypto.randomUUID()};
        const entry={id:nonce.id,inquiry_id:row.id,sender_id:user.id,body};
        const result=await client.from("inquiry_messages").insert(entry);
        if(result.error){
          if(result.error.code!=="23505")throw result.error;
          const confirmed=await client.from("inquiry_messages").select("id").eq("id",entry.id).eq("inquiry_id",row.id).eq("sender_id",user.id).maybeSingle();
          if(confirmed.error||!confirmed.data)throw result.error;
        }
        nonce=null;input.value="";count.textContent="0 / 4000";feedback.textContent="Message sent.";
        opts.onChange?.(); await refresh();
      }catch(e){console.warn("AMP message send",e);feedback.textContent=errorText(e)+" Your message has been kept. Retry without retyping.";}
      finally{busy=false;input.readOnly=false;send.textContent="Send message ➤";disabled();}
    });
    refreshBtn.addEventListener("click",refresh);
    // Realtime is optional. If disabled in Supabase, polling still fetches stored replies.
    try{channel=client.channel("amp-thread-"+row.id+"-"+Math.random().toString(36).slice(2)).on("postgres_changes",{event:"INSERT",schema:"public",table:"inquiry_messages",filter:"inquiry_id=eq."+row.id},refresh).subscribe();}catch(e){console.warn("AMP realtime unavailable",e);}
    timer=setInterval(()=>{if(!connected())destroy();else if(!document.hidden)refresh();},5000);
    observer=new MutationObserver(()=>{if(!connected())destroy();});
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["open","class"]});
    refresh();
    return destroy;
  }
  window.AMPChat={fetchInbox,renderCards,mount,unmount,errorText,statusFor,date};
})();
