/* ============ EDIT HERE ============
   Store settings and products. Change prices, sizes, colors and text here.
   "art" picks the drawing (hoodie / tee / pants). "colors" lists the color options.
   "pair" links the black and white hoodie pages together.
   Images are VANTA design mockups drawn in code. No supplier photos or supplier data are used.
   Replace art() with real <img> photos once samples exist. */
const CONFIG = {
  currency: "₪",
  orderEmail: "orders@vanta.example",   // change to your real address
  shipping: 0,
  formEndpoint: ""                       // optional free Formspree URL
};
const MOCK_NOTE = "Supplier logo printing and embroidery options are listed for sourcing review. Final VANTA branding is not yet approved or ordered.";
/* SUPPLIER DATA (owner-only, shown on #sourcing, never on product pages).
   Read from the Alibaba listing page itself. Not verified: shipping to Israel, final price, colors,
   sizes, and whether the supplier will actually embroider VANTA. Confirm with the supplier in writing. */
const SRC_HOODIE = {
  platform:"Alibaba.com (wholesale)",
  url:"https://www.alibaba.com/product-introduction/custom-logo-blank-plain-gym-heavyweight_1600958670110.html",
  title:"Wholesale 500gsm Heavyweight Hoodie Men's Blank 100% Cotton Oversized Pullover Private Label Bulk Sweatshirt US EU Size Fit",
  price:"US$13.54 to US$15.04 per piece for 2 to 499 pieces (USD, not ILS; cheaper at higher volumes)",
  shipping:"Not stated on the page",
  reviews:"Not used: the review text on the page looks auto-generated",
  custom:"The listing says it supports custom logo printing, 3D embroidery and screen printing. Not confirmed with the supplier for VANTA.",
  note:"Supplier name is not shown on the page text. Colors and sizes are not listed (color is customizable, minimum 10 pieces). The page says both MOQ 2 and MOQ 1. Fabric is stated as 100% cotton with 240g to 500g options.",
  photos:["https://sc04.alicdn.com/kf/H19833dc7f6fd4e3b8592adfbc436eda3C.jpg","https://sc04.alicdn.com/kf/H22a6c8d4d5474d19b799e4d5a8d74bdfI.png","https://sc04.alicdn.com/kf/H254211dbc43c4a7c9e21b1ae4a16fc36n.jpg","https://sc04.alicdn.com/kf/Hc3d1de634d7c4cdc99ad18419a676450J.png","https://sc04.alicdn.com/kf/H3070459f696c4f1f92c01f42d87c24a3P.png","https://sc04.alicdn.com/kf/H4fda9e751f4a408fa44ec2ead89fe64fA.jpg"]
};
const UNVERIFIED = [{ platform:"AliExpress", url:"https://he.aliexpress.com/item/1005005449863049.html?gatewayAdapt=usa2isr4itemAdapt", why:"The page returned no readable text (it needs JavaScript), so the product, price, colors, sizes and customization could not be identified. Not added to the store." }];
const BLACK = {n:"Black",h:"#141414"}, WHITE = {n:"White",h:"#ecebe5"}, GREY = {n:"Grey",h:"#77766f"};
const PRODUCTS = [
  { id:"hoodie-black", name:"VANTA Hoodie", art:"hoodie", price:100, sizes:[], colors:[BLACK], pair:"hoodie-white", soon:true, source:{platform:"UNIT-100",url:"https://www.unithundred.com/blanks/",title:"WG0006 Unisex oversized hoodie, 350 GSM, 100% cotton",price:"$16.90 each at 50 pcs; $14.10 at 100 pcs (supplier-listed)",shipping:"Israel shipping quote not confirmed",custom:"Supplier says it supports screen print, DTG, DTF, embroidery and private labels.",note:"Minimum 50 pieces per style; colors and sizes can be mixed."},
    desc:"Oversized 350 GSM cotton hoodie. Supplier model WG0006 is a sourcing candidate; VANTA branding and final sample are not yet approved.",
    details:["UNIT-100 model WG0006","350 GSM, 100% cotton per supplier catalog","Sizes S–3XL; 10 colors listed","Custom logo print and embroidery options; confirm placement and final quote"] },
  { id:"hoodie-white", name:"VANTA Hoodie", art:"hoodie", price:100, sizes:[], colors:[WHITE], pair:"hoodie-black", soon:true, source:{platform:"UNIT-100",url:"https://www.unithundred.com/blanks/",title:"WG0006 Unisex oversized hoodie, 350 GSM, 100% cotton",price:"$16.90 each at 50 pcs; $14.10 at 100 pcs (supplier-listed)",shipping:"Israel shipping quote not confirmed",custom:"Supplier says it supports screen print, DTG, DTF, embroidery and private labels.",note:"Minimum 50 pieces per style; colors and sizes can be mixed."},
    desc:"Oversized 350 GSM cotton hoodie in white. Supplier model WG0006 is a sourcing candidate; VANTA branding and final sample are not yet approved.",
    details:["UNIT-100 model WG0006","350 GSM, 100% cotton per supplier catalog","Sizes S–3XL; white color availability to reconfirm","Custom logo print and embroidery options; confirm placement and final quote"] },
  { id:"tee", name:"VANTA Oversized T-Shirt", art:"tee", price:70, sizes:[], colors:[BLACK,WHITE], soon:true, source:{platform:"UNIT-100",url:"https://www.unithundred.com/blanks/",title:"WG0015 Unisex oversized tee, 235 GSM, 100% combed cotton",price:"$6.50 each at 100 pcs (supplier-listed)",shipping:"Israel shipping quote not confirmed",custom:"Supplier supports screen print, DTG, DTF, embroidery and private labels.",note:"Minimum 50 pieces per style; price shown is for 100 pieces."},
    desc:"235 GSM oversized cotton T-shirt. Supplier model WG0015 is a sourcing candidate; VANTA branding and final sample are not yet approved.",
    details:["UNIT-100 model WG0015","235 GSM, 100% combed cotton","Sizes S–3XL; 16 colors listed","Custom logo print and embroidery options; confirm placement and final quote"] },
  { id:"pants", name:"VANTA Streetwear Pants", art:"pants", price:110, sizes:[], colors:[BLACK,GREY], soon:true, source:{platform:"DOZE OPO",url:"https://www.dozeopo.com/?tab=catalog",title:"K350106 350G Sweatpants",price:"$12.99 for a sample (supplier-listed)",shipping:"Displayed shipping estimate is for US only; Israel quote not confirmed",custom:"Supplier advertises DTG, screen print, puff print and custom woven labels.",note:"Bulk minimum, final logo price and Israel shipping need written confirmation."},
    desc:"350 GSM streetwear sweatpants. DOZE OPO model K350106 is a sourcing candidate; VANTA branding and final sample are not yet approved.",
    details:["DOZE OPO model K350106","350 GSM brushed fleece, per supplier catalog","Zipper pockets listed","Custom print and woven-label options; confirm pants logo placement"] }
];
/* ============ END EDIT ============ */

const $ = s => document.querySelector(s), app = $("#app");
const money = n => CONFIG.currency + n.toFixed(2).replace(/\.00$/,"");
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let cart = [];
try { cart = JSON.parse(localStorage.getItem("vanta-cart")||"[]"); } catch(e){}
cart = cart.filter(l=>{const p=PRODUCTS.find(x=>x.id===l.id);return p&&!p.soon&&l.color});
const save = () => { try{ localStorage.setItem("vanta-cart",JSON.stringify(cart)); }catch(e){} $("#cnt").textContent = cart.reduce((a,l)=>a+l.qty,0); };
const toast = m => { const t=$("#toast"); t.textContent=m; t.classList.add("on"); clearTimeout(toast.h); toast.h=setTimeout(()=>t.classList.remove("on"),2200); };

/* PRODUCT PHOTOS: real photographs only. Nothing is drawn or generated.
   Add photos per color in a product's "images", e.g. images:{Black:["photos/hoodie-black-1.jpg", ...]}.
   Use only images you have permission to use. In this hosted preview only data: URIs load;
   on your own host (GitHub Pages, Netlify) relative file paths work. */
const imgList = (p,ci) => (p.images && p.images[p.colors[ci||0].n]) || [];
const PRODUCT_PHOTOS = ["images/hoodie-black.svg","images/hoodie-white.svg","images/tee-black.svg","images/pants-black.svg"];
function art(p, view, ci){
  const idx = p.id==="hoodie-black"?0:p.id==="hoodie-white"?1:p.id==="tee"?2:p.id==="pants"?3:-1;
  if(idx<0) return "";
  return `<img src="${PRODUCT_PHOTOS[idx]}" alt="${esc(p.name)} with VANTA logo" loading="lazy">`;
}
const bdg = "";
const gal = (p,ci) => { const l = imgList(p,ci); return l.length ? l.map((u,i)=>`<div class="img"><img src="${esc(u)}" alt="${esc(p.name)}, ${esc(p.colors[ci||0].n)}, photo ${i+1}"></div>`).join("") : `<div class="img placeholder-frame"><div class="product-placeholder" role="img" aria-label="Product photography coming soon"><span class="placeholder-mark">V.</span><span class="placeholder-caption">VANTA / SAMPLE PENDING</span><span class="placeholder-name">${esc(p.name)}</span></div></div><div class="img placeholder-frame"><div class="product-placeholder alt" role="img" aria-label="Product photography coming soon"><span class="placeholder-mark">01</span><span class="placeholder-caption">COLLECTION 01</span><span class="placeholder-name">${esc(p.colors[ci||0].n)}</span></div></div>`; };
const card = p => `<a class="card${art(p)?"":" tx"}" href="#product-${p.id}">${art(p)?`<div class="img">${art(p)}</div>`:""}<div class="meta"><div><div>${esc(p.name)}</div><div class="sub">${p.colors.map(c=>esc(c.n)).join(" / ")}</div></div><div>${p.soon?"Coming soon<br>":""}${money(p.price)}</div></div></a>`;

const pages = {
 sourcing(){ return `<section class="about" style="display:block"><h2>Sourcing (owner view)</h2><p class="sub" style="margin:12px 0 28px;max-width:70ch">Not linked in the navigation. Delete this page before sharing the site. Hoodie details were read from the Alibaba listing page. The AliExpress link could not be read. The hoodie listing's photo URLs are listed below but not integrated: they could not be downloaded here and need the supplier's permission.</p>${PRODUCTS.map(p=>`<div class="line" style="grid-template-columns:1fr;gap:6px"><strong>${esc(p.name)}, ${esc(p.colors.map(c=>c.n).join(" / "))}: ${money(p.price)}</strong>${p.source?`<span>Source: ${esc(p.source.platform)}, <a href="${esc(p.source.url)}" rel="noopener" style="border-bottom:1px solid">${esc(p.source.url)}</a></span><span class="sub">${esc(p.source.title)}</span><span class="sub">Supplier price: ${esc(p.source.price)}. Shipping to Israel: ${esc(p.source.shipping)}. ${esc(p.source.reviews)}.</span><span class="sub">VANTA customization: ${esc(p.source.custom)}</span><span class="sub">${esc(p.source.note)}</span><span class="sub">Listing photo URLs (not downloaded): ${p.source.photos.map((u,i)=>`<a href="${esc(u)}" rel="noopener" style="border-bottom:1px solid">photo ${i+1}</a>`).join(", ")}</span>`:`<span class="sub">No supplier found yet. Listed as coming soon.</span>`}</div>`).join("")}<h2 style="font-size:22px;margin:32px 0 10px">Links not added</h2>${UNVERIFIED.map(u=>`<div class="line" style="grid-template-columns:1fr;gap:6px"><span>${esc(u.platform)}: <a href="${esc(u.url)}" rel="noopener" style="border-bottom:1px solid">${esc(u.url)}</a></span><span class="sub">${esc(u.why)}</span></div>`).join("")}<p class="note">The supplier price is in USD before shipping to Israel and logo work. Compare it with the ₪ selling price once those costs are known.</p></section>`; },
 home(){ return `
 <section class="hero"><div class="hero-kicker">INDEPENDENT STREETWEAR · COLLECTION 01</div><h1>VANTA</h1><div class="row"><p>Clean silhouettes. Relaxed proportions. A collection in progress.</p><a class="btn" href="#shop">Explore collection ↗</a></div></section><section class="ban"><div class="ban-kicker">FIRST POP-UP · 12 JANUARY 2027</div><h2>VANTA sale starts<br>January 12.</h2><p>Planned pop-up sale at Ori Gordon Garden, Ra'anana. Visit details and availability will be coordinated with parents.</p></section>
 <section class="ban"><div class="ban-kicker">01 / THE FIRST DROP</div><h2>Less noise.<br>More presence.</h2><p>Four planned pieces. A considered palette. Orders open when samples and details are confirmed.</p></section><section class="sec"><div class="head"><h2>Shop all</h2><a class="sub" href="#shop">View all</a></div><div class="grid">${PRODUCTS.map(card).join("")}</div></section>
 <section class="band"><div><h2>Heavy by default.</h2><p>Loose cuts in a restrained palette.</p></div><div><h2>Black, white, grey.</h2><p>A restrained palette. Fabric and fit do the talking.</p></div></section>`; },
 shop(){ return `<section class="shop-intro"><div><span class="eyebrow">VANTA / 001</span><h1>Collection<br><em>in progress.</em></h1></div><p>Explore the first four planned pieces. VANTA sale starts January 12, 2027, at a planned pop-up in Ori Gordon Garden, Ra'anana. Final stock and details are subject to confirmation.</p></section><section class="sec"><div class="head"><h2>The pieces</h2><span class="sub">${PRODUCTS.length} designs · Orders not open yet</span></div><div class="grid">${PRODUCTS.map(card).join("")}</div></section>`; },
 about(){ return `<section class="about"><div class="big">A new uniform. Still in the making.</div><div><p>VANTA is an independent streetwear concept built around clean lines, relaxed fits and a restrained palette.</p><p>Collection 01 is in development: a black hoodie, a white hoodie, an oversized T-shirt and streetwear pants.</p><p>We are confirming samples, sizing, materials and production details before opening orders. Product photography and final availability will be published once the pieces are verified.</p><a class="btn solid" style="width:auto" href="#contact">Contact</a></div></section>`; },
 contact(){ return `<section class="about"><div class="big">Write to us.</div><div><p>Questions about sizing, orders or stockists. We reply within two working days.</p><form id="cf"><label for="cn">Name</label><input id="cn" required><label for="ce">Email</label><input id="ce" type="email" required><label for="cm">Message</label><textarea id="cm" rows="5" required></textarea><p class="err" id="cerr"></p><button class="btn solid" style="width:auto;padding:14px 40px">Send message</button><p class="note">This opens your email app with the message ready to send to ${esc(CONFIG.orderEmail)}.</p></form></div></section>`; },
 cart(){
  if(!cart.length) return `<section class="empty"><h2>Your cart is empty</h2><p class="sub" style="margin:14px 0 26px">Add a piece from the collection.</p><a class="btn solid" style="width:auto" href="#shop">Go to shop</a></section>`;
  const sub = cart.reduce((a,l)=>a+PRODUCTS.find(p=>p.id===l.id).price*l.qty,0);
  return `<section class="sec" style="padding-bottom:0"><h2>Cart</h2></section><div class="cart"><div>${cart.map((l,i)=>{const p=PRODUCTS.find(x=>x.id===l.id);return `<div class="line${art(p,0,l.ci)?"":" ni"}">${art(p,0,l.ci)?`<div class="img">${art(p,0,l.ci)}</div>`:""}<div><div>${esc(p.name)}</div><div class="sub">${esc(l.color)}, size ${esc(l.size)}</div><div class="qty" style="margin-top:10px"><button data-q="${i}" data-d="-1" aria-label="Decrease quantity">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Increase quantity">+</button></div><br><button class="rm" data-rm="${i}">Remove</button></div><div>${money(p.price*l.qty)}</div></div>`}).join("")}</div>
  <form class="sum" id="of"><div class="t"><span>Subtotal</span><span>${money(sub)}</span></div><div class="t"><span>Shipping</span><span>${CONFIG.shipping?money(CONFIG.shipping):"Free"}</span></div><div class="t" style="border-top:1px solid var(--line);margin-top:8px;padding-top:14px"><strong>Total</strong><strong>${money(sub+CONFIG.shipping)}</strong></div>
  <label for="on">Full name</label><input id="on" required><label for="oe">Email</label><input id="oe" type="email" required><label for="oa">Shipping address</label><textarea id="oa" rows="3" required></textarea><label for="oo">Notes (optional)</label><input id="oo">
  <p class="err" id="oerr"></p><button class="btn solid">Submit order request</button>
  <p class="note">No payment is taken on this site. After you submit, we confirm stock by email and send payment instructions.</p></form></div>`; }
};

function product(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return pages.shop();
  const pr = p.pair && PRODUCTS.find(x=>x.id===p.pair);
  const buy = p.soon
   ? `<button class="btn solid" disabled style="opacity:.5;cursor:not-allowed">Coming soon</button><p class="note">Not available to order yet. Sizes and details will be added once confirmed.</p>`
   : `<div class="sub">Size</div><div class="sizes" id="sizes">${p.sizes.map(s=>`<button class="sz" aria-pressed="false" data-s="${s}">${s}</button>`).join("")}</div>
  <div class="sub" style="margin-bottom:8px">Quantity</div><div class="qty" style="margin-bottom:22px"><button id="qm" aria-label="Decrease quantity">−</button><span id="qv">1</span><button id="qp" aria-label="Increase quantity">+</button></div>
  <p class="err" id="perr"></p><button class="btn solid" id="add">Add to cart</button>`;
  return `<div class="pdp${gal(p,0)?"":" one"}">${gal(p,0)?`<div class="gal" id="gal">${gal(p,0)}</div>`:""}
  <div class="info"><a class="sub" href="#shop">Back to shop</a><h1>${esc(p.name)}</h1><div class="sub" id="cn2">${esc(p.colors[0].n)}</div><div class="price" style="margin-top:14px">${money(p.price)}</div>
  <div class="sub">Color</div><div class="sizes">${p.colors.map((c,i)=>`<button class="sw" data-c="${i}" aria-pressed="${i===0}" aria-label="${esc(c.n)}" style="background:${c.h}"></button>`).join("")}${pr?`<a class="sw" href="#product-${pr.id}" aria-label="${esc(pr.colors[0].n)} version" title="${esc(pr.colors[0].n)}" style="background:${pr.colors[0].h}"></a>`:""}</div>
  ${buy}
  <p style="margin-top:28px">${esc(p.desc)}</p><ul>${p.details.map(d=>`<li>${esc(d)}</li>`).join("")}</ul><p class="note">${MOCK_NOTE}</p></div></div>`;
}

function bindProduct(id){
  const p = PRODUCTS.find(x=>x.id===id); let size=null, q=1, ci=0;
  document.querySelectorAll(".sw[data-c]").forEach(b=>b.onclick=()=>{ci=+b.dataset.c;document.querySelectorAll(".sw[data-c]").forEach(x=>x.setAttribute("aria-pressed",x===b));if($("#gal"))$("#gal").innerHTML=gal(p,ci);$("#cn2").textContent=p.colors[ci].n});
  if(p.soon) return;
  document.querySelectorAll(".sz").forEach(b=>b.onclick=()=>{size=b.dataset.s;document.querySelectorAll(".sz").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#perr").textContent=""});
  $("#qm").onclick=()=>{q=Math.max(1,q-1);$("#qv").textContent=q}; $("#qp").onclick=()=>{q=Math.min(10,q+1);$("#qv").textContent=q};
  $("#add").onclick=()=>{
    if(!size){$("#perr").textContent="Choose a size first.";return}
    const ex=cart.find(l=>l.id===id&&l.size===size&&l.ci===ci); ex?ex.qty=Math.min(10,ex.qty+q):cart.push({id,size,qty:q,ci,color:p.colors[ci].n});
    save(); toast("Added to cart");
  };
}

function bindCart(){
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const l=cart[b.dataset.q];l.qty=Math.min(10,Math.max(1,l.qty+ +b.dataset.d));save();route()});
  document.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{cart.splice(b.dataset.rm,1);save();route()});
  const f=$("#of"); if(!f) return;
  f.onsubmit=async e=>{
    e.preventDefault();
    const total=cart.reduce((a,l)=>a+PRODUCTS.find(p=>p.id===l.id).price*l.qty,0)+CONFIG.shipping;
    const ref="VNT-"+Date.now().toString(36).toUpperCase();
    const lines=cart.map(l=>{const p=PRODUCTS.find(x=>x.id===l.id);return `${l.qty} x ${p.name} (${l.color}, ${l.size}) = ${money(p.price*l.qty)}`}).join("\n");
    const order={ref,name:$("#on").value,email:$("#oe").value,address:$("#oa").value,notes:$("#oo").value,lines,total:money(total)};
    const text=`Order ${ref}\n\n${lines}\n\nTotal: ${order.total}\n\nName: ${order.name}\nEmail: ${order.email}\nAddress: ${order.address}\nNotes: ${order.notes||"-"}`;
    try{ const o=JSON.parse(localStorage.getItem("vanta-orders")||"[]"); o.push(order); localStorage.setItem("vanta-orders",JSON.stringify(o)); }catch(x){}
    if(CONFIG.formEndpoint){ try{ await fetch(CONFIG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(order)}); }catch(x){} }
    const mail=`mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent("VANTA order "+ref)}&body=${encodeURIComponent(text)}`;
    cart=[]; save();
    app.innerHTML=`<section class="empty wrap"><h2>Order request ${ref}</h2><p class="sub" style="margin:14px auto 26px;max-width:46ch">Thank you, ${esc(order.name)}. Your request is saved. Send it to us by email so we can confirm stock and share payment instructions. No payment has been taken.</p><a class="btn solid" style="width:auto" href="${mail}">Send order by email</a><p class="note"><a href="#shop" style="border-bottom:1px solid">Continue shopping</a></p></section>`;
    scrollTo(0,0);
  };
}

function initMotion(){
  const targets=app.querySelectorAll(".hero,.ban,.sec,.band,.shop-intro,.about,.card,.pdp,.cart");
  if(!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("is-visible"));return}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}});
  },{threshold:.08,rootMargin:"0px 0px -35px 0px"});
  targets.forEach((el,i)=>{el.classList.add("reveal");if(el.classList.contains("card"))el.style.transitionDelay=(i%4)*70+"ms";observer.observe(el)});
}

function route(){
  const h=(location.hash||"#home").slice(1); let page=h.split("-")[0];
  if(h.startsWith("product-")){ app.innerHTML=product(h.slice(8)); bindProduct(h.slice(8)); }
  else { page = pages[h]?h:"home"; app.innerHTML=pages[page](); if(page==="cart") bindCart();
    if(page==="contact") $("#cf").onsubmit=e=>{e.preventDefault();const b=`From: ${$("#cn").value} (${$("#ce").value})\n\n${$("#cm").value}`;location.href=`mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent("VANTA enquiry")}&body=${encodeURIComponent(b)}`}; }
  initMotion();
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===(h.startsWith("product-")?"shop":page)));
  document.title = "VANTA"; scrollTo(0,0);
}
addEventListener("hashchange",route); save(); route();
