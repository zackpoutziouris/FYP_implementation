// toggle if the extension is on or off by clicking the extension icon
chrome.action.onClicked.addListener((tab) => {
  chrome.storage.local.get(['enabled'], (result) => {
    const isEnabled = result.enabled !== undefined ? result.enabled : true;
    const newEnabledState = !isEnabled;

    chrome.storage.local.set({ enabled: newEnabledState }, () => {
      const iconPath = newEnabledState
        ? {
            "16": chrome.runtime.getURL("images/icon-16.png"),
            "32": chrome.runtime.getURL("images/icon-32.png"),
            "48": chrome.runtime.getURL("images/icon-48.png"),
            "128": chrome.runtime.getURL("images/icon-128.png")
          }
        : {
            "16": chrome.runtime.getURL("images/icon-disabled-16.png"),
            "32": chrome.runtime.getURL("images/icon-disabled-32.png"),
            "48": chrome.runtime.getURL("images/icon-disabled-48.png"),
            "128": chrome.runtime.getURL("images/icon-disabled-128.png")
          };

      // Set the extension icon
      chrome.action.setIcon({ path: iconPath });

      // Reload the tab (optional)
      chrome.tabs.reload(tab.id);
    });
  });
});
