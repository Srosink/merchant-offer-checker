import { BANKS } from "./banks.js";
import { addAllOffers } from "./adder.js";
const $ = s => document.querySelector(s);
$("#bank").innerHTML = BANKS.map(b => `<option value="${b.id}">${b.name}</option>`).join("");
const tab = async () => (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
const bankFor = url => BANKS.find(b => new URL(b.url).hostname.split(".").slice(-2).join(".") === new URL(url).hostname.split(".").slice(-2).join("."));

$("#sweep").onclick = () => chrome.tabs.create({ url: chrome.runtime.getURL("sweep.html") });
$("#save").onclick = async () => {
  const t = await tab(); const { urls = {} } = await chrome.storage.local.get("urls");
  urls[$("#bank").value] = t.url; await chrome.storage.local.set({ urls });
  $("#msg").textContent = "Saved.";
};
$("#here").onclick = async () => {
  const t = await tab(); const b = bankFor(t.url);
  if (!b) { $("#msg").textContent = "Open a bank's offers page first."; return; }
  $("#msg").textContent = "Adding… keep this popup open until it finishes.";
  const [out] = await chrome.scripting.executeScript({ target: { tabId: t.id }, func: addAllOffers, args: [{ max: 300 }] });
  const v = out?.result || {};
  const { results = {} } = await chrome.storage.local.get("results");
  results[b.id] = v.signedOut ? { ok: false, note: "Signed out", at: Date.now(), name: b.name }
    : { ok: true, note: `Clicked ${v.added} add buttons`, text: v.text, at: Date.now(), name: b.name };
  await chrome.storage.local.set({ results });
  $("#msg").textContent = results[b.id].note + ". Use Weekly run > Copy all for tracker.";
};
(async () => { const t = await tab(); const b = t?.url?.startsWith("http") && bankFor(t.url); if (b) $("#bank").value = b.id; })();
