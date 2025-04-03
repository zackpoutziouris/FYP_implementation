// Toggle if the extension is on or off by clicking the extension icon
chrome.action.onClicked.addListener((tab) => {
  chrome.storage.local.get(['enabled'], (result) => {
    const isEnabled = result.enabled !== undefined ? result.enabled : true;
    const newEnabledState = !isEnabled;

    // Save the new state
    chrome.storage.local.set({ enabled: newEnabledState }, () => {
      // You can remove the part that changes the icon, so no icon change happens
      // Optionally, you can just log the current state
      console.log(`Extension is now ${newEnabledState ? 'enabled' : 'disabled'}`);

      // Reload the tab (optional)
      chrome.tabs.reload(tab.id);
    });
  });
});
