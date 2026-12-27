// Fill these in; empty ones stay hidden.
const contact = { email: "", phone: "", linkedin: "" };

const reach = document.getElementById("reach");
[["Email me", contact.email && "mailto:" + contact.email],
 ["Call me", contact.phone && "tel:" + contact.phone],
 ["LinkedIn", contact.linkedin]].forEach(([text, href]) => {
  if (href) reach.append(Object.assign(document.createElement("a"), { className: "btn", href, textContent: text }));
});

const menu = document.getElementById("menu"), links = document.getElementById("links");
menu.onclick = () => menu.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); };

document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll(".chips li").forEach(li => li.hidden = b.dataset.f !== "all" && li.dataset.c !== b.dataset.f);
});

const box = document.getElementById("box");
document.querySelectorAll(".grid figure").forEach(f => {
  f.tabIndex = 0;
  const open = () => {
    const img = f.querySelector("img"), big = box.querySelector("img");
    big.src = img.src; big.alt = img.alt; box.showModal();
  };
  f.onclick = open;
  f.onkeydown = e => { if (e.key === "Enter") open(); };
});
box.onclick = e => { if (e.target.tagName !== "IMG") box.close(); };
document.getElementById("year").textContent = new Date().getFullYear();
