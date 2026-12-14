// Injected into a bank tab. Clicks every "add" button slowly, then returns the page text.
// Never reads password fields or cookies.
export async function addAllOffers(opts) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const jitter = () => 900 + Math.random() * 900;
  const ADD = /^(\+|add|add to card|add offer|add deal|add to list|enroll|activate|activate offer|save offer)$/i;
  const NOT = /card account|payment|new card|account|autopay|recipient|payee|remove|added|enrolled|activated/i;
  const label = el => (el.getAttribute("aria-label") || el.innerText || el.textContent || "").trim().replace(/\s+/g, " ");
  const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.disabled && el.getAttribute("aria-disabled") !== "true"; };
  const candidates = () => [...document.querySelectorAll("button,a,[role=button]")].filter(el => {
    const t = label(el);
    if (!t || NOT.test(t)) return false;
    return t.length < 80 && (ADD.test(t) || /\badd (this |the )?(offer|deal)\b/i.test(t) || /^add to card\b/i.test(t)) && visible(el);
  });

  // Wait for the offers to render (banks load them after the page).
  for (let i = 0; i < 15 && !candidates().length; i++) await sleep(1000);
  const signedOut = !!document.querySelector("input[type=password]") && !candidates().length;
  if (signedOut) return { added: 0, signedOut: true, text: "" };

  const box = document.createElement("div");
  box.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#0a2540;color:#fff;font:15px system-ui;padding:14px;border-radius:12px;box-shadow:0 6px 24px #0008";
  box.innerHTML = '<b>Card offers helper</b><div id="co-msg" style="margin:6px 0">Adding offers…</div><button id="co-stop">Stop</button>';
  document.body.appendChild(box);
  let stop = false;
  box.querySelector("#co-stop").onclick = () => (stop = true);
  const msg = t => (box.querySelector("#co-msg").textContent = t);

  for (let i = 0; i < 6 && !stop; i++) { window.scrollTo(0, document.body.scrollHeight); await sleep(700); }
  window.scrollTo(0, 0);
  let added = 0;
  const tried = new WeakSet();
  for (let round = 0; round < 3 && !stop && added < opts.max; round++) {
    const list = candidates().filter(el => !tried.has(el));
    if (!list.length) break;
    for (const el of list) {
      if (stop || added >= opts.max) break;
      tried.add(el);
      if (!document.contains(el)) continue;
      el.scrollIntoView({ block: "center" });
      el.click();
      added++;
      msg(`Clicked ${added} add button${added > 1 ? "s" : ""}`);
      await sleep(jitter());
      const close = [...document.querySelectorAll("button,[role=button]")].find(b => /^(close|done|back|×)$/i.test(label(b)) && visible(b));
      if (close) { close.click(); await sleep(500); }
    }
  }
  await sleep(1500);
  msg(`Done: clicked ${added}.`);
  setTimeout(() => box.remove(), 4000);
  return { added, signedOut: false, text: document.body.innerText.slice(0, 60000) };
}
