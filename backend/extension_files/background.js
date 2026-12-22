// background.js — Service worker
// Electric-blue badge indicator + re-inject content script on LinkedIn job pages

const JOB_PATTERN = /linkedin\.com\/jobs\//;

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'complete' || !tab.url) return;

  if (JOB_PATTERN.test(tab.url)) {
    chrome.action.setBadgeText({ text: ' ', tabId });
    chrome.action.setBadgeBackgroundColor({ color: '#2563eb', tabId });

    // Re-inject content script for LinkedIn SPA route transitions
    chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js'],
    }).catch(() => {});
  } else {
    chrome.action.setBadgeText({ text: '', tabId });
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.action.setBadgeText({ text: '', tabId }).catch(() => {});
});
