// Weekly reminder: a notification every Sunday 10 AM local time. Clicking it opens the sweep page.
// It never starts a run on its own: a person clicks Start.
function nextSunday10() {
  const d = new Date(); d.setHours(10, 0, 0, 0);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  if (d <= new Date()) d.setDate(d.getDate() + 7);
  return d.getTime();
}
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("weekly", { when: nextSunday10(), periodInMinutes: 7 * 24 * 60 });
});
chrome.alarms.onAlarm.addListener(a => {
  if (a.name !== "weekly") return;
  chrome.notifications.create("weekly", {
    type: "basic", iconUrl: "icon128.png",
    title: "Time to add card offers",
    message: "Click to open Card offers helper and add this week's offers."
  });
});
chrome.notifications.onClicked.addListener(() => chrome.tabs.create({ url: chrome.runtime.getURL("sweep.html") }));
