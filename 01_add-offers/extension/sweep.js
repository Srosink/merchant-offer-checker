import { loadBanks, TRACKER_URL } from "./banks.js";
import { addAllOffers } from "./adder.js";
const $ = s => document.querySelector(s);
const SIX_DAYS = 6 * 864e5;
$("#tracker").href = TRACKER_URL;

async function render() {
  const banks = await loadBanks();
  const { results = {} } = await chrome.storage.local.get("results");
  const rows = $("#rows"); rows.textContent = "";
  for (const b of banks) {
    const r = results[b.id];
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><input type="checkbox" data-en="${b.id}"></td><td></td><td><input type="text" data-url="${b.id}"></td><td class="res"></td>`;
    tr.querySelector("[data-en]").checked = b.enabled;
    tr.children[1].textContent = b.name;
    tr.querySelector("[data-url]").value = b.url;
    const res = tr.children[3];
    if (r) { res.textContent = `${new Date(r.at).toLocaleString()}: ${r.note}`; res.className = "res " + (r.ok ? "ok" : "bad"); }
    rows.appendChild(tr);
  }
  const anyText = Object.values(results).some(r => r.text);
  $("#copy").disabled = !anyText;
}
document.addEventListener("change", async e => {
  const { urls = {}, enabled = {} } = await chrome.storage.local.get(["urls", "enabled"]);
  if (e.target.dataset.en) { enabled[e.target.dataset.en] = e.target.checked; await chrome.storage.local.set({ enabled }); }
  if (e.target.dataset.url) { urls[e.target.dataset.url] = e.target.value.trim(); await chrome.storage.local.set({ urls }); }
});

function waitLoaded(tabId) {
  return new Promise(res => {
    const done = () => { chrome.tabs.onUpdated.removeListener(fn); clearTimeout(t); setTimeout(res, 3000); };
    const fn = (id, info) => { if (id === tabId && info.status === "complete") done(); };
    const t = setTimeout(done, 45000);
    chrome.tabs.onUpdated.addListener(fn);
  });
}

$("#start").onclick = async () => {
  $("#start").disabled = true;
  const banks = (await loadBanks()).filter(b => b.enabled);
  const { results = {} } = await chrome.storage.local.get("results");
  const win = await chrome.windows.create({ url: "about:blank", focused: false, width: 1200, height: 900 });
  for (const b of banks) {
    if (b.weeklyOnly && !$("#amexAnyway").checked && results[b.id]?.ok && Date.now() - results[b.id].at < SIX_DAYS) {
      $("#status").textContent = `Skipped ${b.name}: it ran less than 6 days ago.`; continue;
    }
    $("#status").textContent = `Working on ${b.name}…`;
    let r;
    try {
      const tab = await chrome.tabs.create({ windowId: win.id, url: b.url, active: true });
      await waitLoaded(tab.id);
      const [out] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: addAllOffers, args: [{ max: 300 }] });
      const v = out?.result || {};
      r = v.signedOut
        ? { ok: false, note: "Signed out. Sign in, then run again." }
        : { ok: true, note: v.added ? `Clicked ${v.added} add buttons` : "No add buttons found (all added already, or the page changed)", text: v.text };
      await chrome.tabs.remove(tab.id);
    } catch (err) {
      r = { ok: false, note: "Couldn't open or read the page: " + (err?.message || err) };
    }
    results[b.id] = { ...r, at: Date.now(), name: b.name };
    await chrome.storage.local.set({ results });
    await render();
  }
  try { await chrome.windows.remove(win.id); } catch (e) {}
  $("#status").textContent = "Done. Click Copy all for tracker, then paste into the tracker.";
  $("#start").disabled = false;
};

$("#copy").onclick = async () => {
  const { results = {} } = await chrome.storage.local.get("results");
  const text = Object.values(results).filter(r => r.text && Date.now() - r.at < 7 * 864e5)
    .map(r => `### BANK: ${r.name}\n${r.text}`).join("\n\n");
  await navigator.clipboard.writeText(text);
  $("#copy").textContent = "Copied";
  setTimeout(() => ($("#copy").textContent = "Copy all for tracker"), 2500);
};
render();
