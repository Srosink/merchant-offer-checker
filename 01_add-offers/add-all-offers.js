// Add-all-offers button (bookmarklet), readable version.
// Runs only when you click it, only in your own signed-in browser tab.
// It never reads, stores or sends passwords. It clicks the "add" buttons
// on the offers page you are looking at, slowly, then lets you copy the
// page text to paste into your Card offers tracker.
(async () => {
  const SKIP_AMEX = false; // You chose to include Amex. Its Nov 2026 terms ban automated tools; set to true to skip it.
  const host = location.hostname;
  if (SKIP_AMEX && /americanexpress\.com$/.test(host)) {
    alert("Amex is skipped on purpose. Add Amex offers by hand, then use Copy for tracker.");
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const jitter = () => 900 + Math.random() * 900; // 0.9 to 1.8 s between clicks, like a person

  // Words each bank uses on its add buttons.
  const ADD = /^(\+|add|add to card|add offer|add deal|add to list|enroll|activate|activate offer|save offer)$/i;
  const NOT = /card account|payment|new card|account|autopay|recipient|payee|remove|added|enrolled|activated/i;

  const label = el => (el.getAttribute("aria-label") || el.innerText || el.textContent || "").trim().replace(/\s+/g, " ");
  const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.disabled && el.getAttribute("aria-disabled") !== "true"; };
  const candidates = () => [...document.querySelectorAll("button,a,[role=button]")].filter(el => {
    const t = label(el);
    if (!t || NOT.test(t)) return false;
    return t.length < 80 && (ADD.test(t) || /\badd (this |the )?(offer|deal)\b/i.test(t) || /^add to card\b/i.test(t)) && visible(el);
  });

  const box = document.createElement("div");
  box.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#0a2540;color:#fff;font:15px system-ui;padding:14px;border-radius:12px;max-width:340px;box-shadow:0 6px 24px #0008";
  box.innerHTML = '<b>Adding offers…</b><div id="ao-msg" style="margin:6px 0"></div><button id="ao-stop" style="padding:8px 12px;border-radius:8px">Stop</button>';
  document.body.appendChild(box);
  const msg = t => (box.querySelector("#ao-msg").textContent = t);
  let stop = false;
  box.querySelector("#ao-stop").onclick = () => (stop = true);

  let added = 0;
  if (!(SKIP_AMEX && /americanexpress\.com$/.test(host))) {
    // Scroll to load offers that appear as you scroll.
    for (let i = 0; i < 6 && !stop; i++) { window.scrollTo(0, document.body.scrollHeight); await sleep(700); }
    window.scrollTo(0, 0);
    const tried = new WeakSet();
    for (let round = 0; round < 3 && !stop; round++) {
      const list = candidates().filter(el => !tried.has(el));
      if (!list.length) break;
      for (const el of list) {
        if (stop) break;
        tried.add(el);
        if (!document.contains(el)) continue;
        el.scrollIntoView({ block: "center" });
        el.click();
        added++;
        msg(`Clicked ${added} add button${added > 1 ? "s" : ""}`);
        await sleep(jitter());
        // If the click opened a detail panel, close it.
        const close = [...document.querySelectorAll("button,[role=button]")].find(b => /^(close|done|back|×)$/i.test(label(b)) && visible(b));
        if (close) { close.click(); await sleep(500); }
      }
    }
  }

  // Hand the page text to the tracker.
  const text = `Bank page: ${host}\n` + document.body.innerText.slice(0, 60000);
  box.innerHTML = `<b>${added ? `Done. Clicked ${added} add buttons.` : "No add buttons found here."}</b>
    <div style="margin:6px 0">Copy this page, then open Card offers and tap Paste offers.</div>
    <button id="ao-copy" style="padding:8px 12px;border-radius:8px;margin-right:6px">Copy for tracker</button>
    <button id="ao-x" style="padding:8px 12px;border-radius:8px">Close</button>`;
  box.querySelector("#ao-x").onclick = () => box.remove();
  box.querySelector("#ao-copy").onclick = async () => {
    try { await navigator.clipboard.writeText(text); box.querySelector("#ao-copy").textContent = "Copied"; }
    catch (e) { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); box.querySelector("#ao-copy").textContent = "Copied"; }
  };
})();
