(() => {
  const cfg = window.BAHL_CONFIG || {};
  const fallbackProducts = [
    {id:"ms-round",name:"MS Round",category:"MILD STEEL",unit:"kg",rate:null,kind:"round"},
    {id:"ms-gatter",name:"MS Gatter",category:"MILD STEEL",unit:"kg",rate:null,kind:""},
    {id:"ms-beam",name:"MS Beam",category:"STRUCTURAL STEEL",unit:"kg",rate:null,kind:""},
    {id:"ms-flat",name:"MS Flat",category:"MILD STEEL",unit:"kg",rate:null,kind:""},
    {id:"ms-pipe",name:"MS Pipe",category:"MILD STEEL",unit:"kg",rate:null,kind:"pipe"},
    {id:"en8-round",name:"EN8 Round",category:"ENGINEERING STEEL",unit:"kg",rate:null,kind:"round"},
    {id:"hexagonal-steel",name:"Hexagonal Steel",category:"SPECIAL STEEL",unit:"kg",rate:null,kind:"hex"}
  ];

  let products = [], cart = [];
  const $ = id => document.getElementById(id);
  const money = n => n == null ? "Ask for rate" : "₹" + Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
  const safe = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function function loadProducts() {
  products = fallbackProducts;

  $("rateStatus").innerHTML =
    '<span class="live-dot"></span> DAILY RATES ' +
    '<b>Contact us on WhatsApp for today's latest rates.</b>';

  renderProducts();
  renderRates();
}
  }
  function renderProducts(){
    $("productGrid").innerHTML=products.map(p=>`<article class="product-card"><div class="product-visual ${safe(p.kind||"")}"></div><small>${safe(p.category||"STEEL PRODUCT")}</small><h3>${safe(p.name)}</h3><div class="product-meta"><span>Per ${safe(p.unit||"kg")}</span><span class="product-price">${money(p.rate)}</span></div><button class="add-button" data-add="${safe(p.id)}">+ Add to requirement</button></article>`).join("");
    document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.add)));
  }
  function renderRates(){
    $("ratesBody").innerHTML=products.map(p=>`<tr><td>${safe(p.name)}</td><td>Per ${safe(p.unit||"kg")}</td><td>${money(p.rate)}</td></tr>`).join("");
    if(db) $("rateStatus").innerHTML='<span class="live-dot"></span> DAILY RATES <b>Latest available rates loaded</b>';
  }
  function addToCart(id){const p=products.find(x=>String(x.id)===String(id));if(!p)return;const line=cart.find(x=>x.id===id);if(line)line.qty++;else cart.push({id:p.id,qty:1});renderCart();openCart();}
  function renderCart(){
    $("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);
    $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>String(y.id)===String(x.id));return `<div class="cart-line"><div><b>${safe(p.name)}</b><small>${money(p.rate)} / ${safe(p.unit||"kg")}</small><div class="qty-controls"><button data-dec="${safe(x.id)}">−</button><span>${x.qty}</span><button data-inc="${safe(x.id)}">+</button></div></div><b>${p.rate==null?"Rate on confirmation":money(p.rate*x.qty)}</b></div>`}).join(""):'<p class="empty-cart">Your cart is empty. Add products to begin.</p>';
    const total=cart.reduce((a,x)=>{const p=products.find(y=>String(y.id)===String(x.id));return a+(p.rate==null?0:Number(p.rate)*x.qty)},0);
    $("cartSubtotal").textContent=money(total);
    document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(b.dataset.inc,1));
    document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(b.dataset.dec,-1));
  }
  function changeQty(id,d){const x=cart.find(y=>String(y.id)===String(id));if(x){x.qty+=d;if(x.qty<=0)cart=cart.filter(y=>y!==x);renderCart();}}
  function openCart(){$("cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("cart-open");}
  function closeCart(){$("cartDrawer").setAttribute("aria-hidden","true");document.body.classList.remove("cart-open");}
  $("openCart").onclick=openCart;$("closeCart").onclick=closeCart;$("drawerBackdrop").onclick=closeCart;$("year").textContent=new Date().getFullYear();
 $("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();

  if (!cart.length) {
    alert("Please add at least one product.");
    return;
  }

  const f = new FormData(e.currentTarget);

  const customer = {
    name: f.get("name").trim(),
    phone: f.get("phone").trim(),
    address: f.get("address").trim(),
    notes: f.get("notes").trim()
  };

  const lines = cart.map(x => {
    const p = products.find(y => String(y.id) === String(x.id));

    return `${p.name} - Quantity: ${x.qty} ${p.unit}`;
  });

  const message = [
    "NEW PRODUCT REQUIREMENT - BAHL TRADING COMPANY",
    "",
    "Customer Name: " + customer.name,
    "Mobile: " + customer.phone,
    "Delivery Address: " + customer.address,
    "",
    "PRODUCTS REQUIRED:",
    ...lines,
    "",
    "Additional Requirements: " + (customer.notes || "None"),
    "",
    "Please share today's updated rates, stock availability,",
    "delivery charges and final quotation."
  ].join("\n");

  const whatsappUrl =
    "https://wa.me/" +
    (cfg.whatsappNumber || "919837210856") +
    "?text=" +
    encodeURIComponent(message);

  window.location.href = whatsappUrl;
});
  loadProducts();
})();