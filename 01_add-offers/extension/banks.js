// Default offers pages. If a bank changes its address, open the right page,
// then use "Save this tab as ..." in the extension's popup.
export const BANKS = [
  { id: "amex",  name: "Amex",            url: "https://global.americanexpress.com/offers/eligible", weeklyOnly: true },
  { id: "chase", name: "Chase",           url: "https://secure.chase.com/web/auth/dashboard#/dashboard/merchantOffers/offer-hub" },
  { id: "citi",  name: "Citi",            url: "https://online.citi.com/US/ag/products-offers/merchantoffers" },
  { id: "bofa",  name: "Bank of America", url: "https://secure.bankofamerica.com/customer-deals/" },
  { id: "wf",    name: "Wells Fargo",     url: "https://www.wellsfargo.com/deals/" },
  { id: "usb",   name: "US Bank",         url: "https://onlinebanking.usbank.com/digital/servicing/deals" }
];
export const TRACKER_URL = "https://claude.ai/artifact/Huq5GVB9G156H9hPS3dxGT";

export async function loadBanks() {
  const { urls = {}, enabled = {} } = await chrome.storage.local.get(["urls", "enabled"]);
  return BANKS.map(b => ({ ...b, url: urls[b.id] || b.url, enabled: enabled[b.id] !== false }));
}
