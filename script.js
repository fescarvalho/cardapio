const especiais = [
  { id: "uramaki", name: "Uramaki (4 un.)", price: 19.9, img: "./images/uramaki.png" },
  {
    id: "hossomaki",
    name: "Hossomaki (4 un.)",
    price: 10.9,
    img: "./images/hossomaki.png",
  },
  { id: "hotroll", name: "Hot Roll (10 un.)", price: 28.9, img: "./images/hotroll.png" },
  { id: "sashimi", name: "Sashimi (5 un.)", price: 15.0, img: "./images/sashimi.png" },
  { id: "joy", name: "Joy (unidade)", price: 4.9, img: "./images/joy.png" },
  { id: "temaki", name: "Temaki Salmão", price: 26.9, img: "./images/temaki.png" },
];
const sashimi = [
  { id: "salmao", name: "Salmao", price: 1.0, img: "./images/salmao.png" },
];
const uramaki = [
  { id: "uramaki2", name: "Uramaki", price: 1.0, img: "./images/uramaki.png" },
];
const hossomaki = [
  { id: "hossomaki2", name: "Hossomaki", price: 1.0, img: "./images/hossomaki.png" },
];
const joy = [
  {
    id: "joycomtartar",
    name: "Joy com tartar de salmão",
    price: 1.0,
    img: "./images/hossomaki.png",
  },
  {
    id: "joyabacaxi",
    name: "Joy com geleia de abacaxi com pimenta",
    price: 1.0,
    img: "./images/hossomaki.png",
  },
  {
    id: "joyamora",
    name: "Joy com geleia de amora",
    price: 1.0,
    img: "./images/hossomaki.png",
  },
  {
    id: "joymaracuja",
    name: "Joy com geleia de manga com maracuja",
    price: 1.0,
    img: "./images/hossomaki.png",
  },
];
const hotroll = [
  {
    id: "hotfiladelfia",
    name: "Hot Filadelfia",
    price: 1.0,
    img: "./images/hotfiladelfia.png",
  },
];
const temaki = [
  {
    id: "temakisalmao",
    name: "Temaki Salmão",
    price: 26.9,
    img: "./images/hotfiladelfia.png",
  },
  { id: "temakihot", name: "Temaki Hot", price: 28.9, img: "./images/hotfiladelfia.png" },
];
const combos = [
  { id: "combo1", name: "Combo 10 Peças", price: 49.9, img: "./images/combo1.png" },
  { id: "combo2", name: "Combo 20 Peças", price: 84.9, img: "./images/combo2.png" },
  { id: "combo3", name: "Combo 30 Peças", price: 119.9, img: "./images/combo3.png" },
];
const adicionais = [
  { id: "geleia", name: "Geleia de Amora", price: 1.0, img: "./images/geleia.png" },
  {
    id: "pimenta",
    name: "Geleia de Abacaxi com Pimenta",
    price: 1.0,
    img: "./images/pimenta.png",
  },
  {
    id: "geleiamanga",
    name: "Geleia de Manga com maracuja",
    price: 1.0,
    img: "./images/creamcheese.png",
  },
  {
    id: "creamcheese",
    name: "Cream Cheese",
    price: 1.0,
    img: "./images/creamcheese.png",
  },
  { id: "tartar", name: "Tartar de Salmão", price: 1.0, img: "./images/tartar.png" },
];
const cart = {};
function formatBRL(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function renderSection(data, id) {
  const el = document.getElementById(id);
  el.innerHTML = "";
  data.forEach((i) => {
    el.innerHTML += `<div class='item'><img src='${i.img}'><div><h3>${
      i.name
    }</h3><p>${formatBRL(i.price)}</p></div><button class='add' data-id='${
      i.id
    }'>Adicionar</button></div>`;
  });
  el.querySelectorAll(".add").forEach(
    (b) => (b.onclick = (e) => addToCart(e.target.dataset.id)),
  );
}
function addToCart(id) {
  const item = [
    ...especiais,
    ...sashimi,
    ...uramaki,
    ...hossomaki,
    ...joy,
    ...hotroll,
    ...temaki,
    ...combos,
    ...adicionais,
  ].find((x) => x.id === id);
  if (!item) return;
  if (!cart[id]) cart[id] = { ...item, qty: 0 };
  cart[id].qty++;
  updateCart();
}
function updateCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";
  let total = 0;
  Object.values(cart).forEach((i) => {
    total += i.price * i.qty;
    list.innerHTML += `<div>${i.qty}x ${i.name} - ${formatBRL(i.price * i.qty)}</div>`;
  });
  document.getElementById("total").textContent = "Total: " + formatBRL(total);
}
function gatherOrderText() {
  let text = "*Pedido — Isa Sushi*\n";
  Object.values(cart).forEach(
    (i) => (text += `${i.qty}x ${i.name} - ${formatBRL(i.price)}\n`),
  );
  return text;
}
function sendWhatsApp() {
  const p = "5522988255351";
  window.open(`https://wa.me/${p}?text=${encodeURIComponent(gatherOrderText())}`);
}
renderSection(especiais, "menu-especiais");
renderSection(combos, "menu-combos");
renderSection(adicionais, "menu-adicionais");
document.getElementById("sendWA").onclick = sendWhatsApp;
