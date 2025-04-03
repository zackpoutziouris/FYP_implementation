document.addEventListener('DOMContentLoaded', () => {
    const statusText = document.getElementById('statusText');
    const enableCheckbox = document.getElementById('enableCheckbox');
    const toggleDarkModeBtn = document.getElementById('toggleDarkModeBtn');

    const displayNotificationsCheckbox = document.getElementById('displayNotificationsCheckbox');

    // Check if the preference is saved, and set the checkbox accordingly
    chrome.storage.local.get(['displayNotifications'], (result) => {
        displayNotificationsCheckbox.checked = result.displayNotifications !== undefined ? result.displayNotifications : true;
    });

    // Save the preference when the checkbox is toggled
    displayNotificationsCheckbox.addEventListener('change', () => {
        const newPreference = displayNotificationsCheckbox.checked;

        chrome.storage.local.set({ displayNotifications: newPreference }, () => {
            console.log(`Display notifications is now ${newPreference ? 'enabled' : 'disabled'}`);
        });
    });

    const greenLinkCheckbox = document.getElementById('greenLinkCheckbox');
    const blackLinkCheckbox = document.getElementById('blackLinkCheckbox');
    const whiteLinkCheckbox = document.getElementById('whiteLinkCheckbox');

    // Function to update the authentication link color
    function updateLinkColor(color) {
        chrome.storage.local.set({ authLinkColor: color }, () => {
            console.log(`Authentication link color set to ${color}`);
        });
    }

    // Make sure only one color checkbox is checked
    // Function to handle checkbox change
function handleLinkColorChange(event) {
    // Uncheck all other checkboxes
    greenLinkCheckbox.checked = false;
    blackLinkCheckbox.checked = false;
    whiteLinkCheckbox.checked = false;

    // Check the clicked checkbox
    event.target.checked = true;

    // Save the selected color
    const selectedColor = event.target.id.replace("LinkCheckbox", "").toLowerCase();
    chrome.storage.local.set({ authLinkColor: selectedColor }, () => {
        console.log(`Authentication link color set to ${selectedColor}`);

        // Check if extension is enabled, then regenerate links
        chrome.storage.local.get(['enabled'], (result) => {
            if (result.enabled) {
                // Trigger the regeneration of links immediately
                chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                    chrome.tabs.reload(tabs[0].id);  // Reload the page to regenerate the links
                });
            }
        });
    });
}

    // Event listeners for link color checkboxes
    greenLinkCheckbox.addEventListener('change', handleLinkColorChange);
    blackLinkCheckbox.addEventListener('change', handleLinkColorChange);
    whiteLinkCheckbox.addEventListener('change', handleLinkColorChange);

    // Check if the extension is being run for the first time or if the state is already saved
    chrome.storage.local.get(['enabled', 'darkMode', 'authLinkColor'], (result) => {
        let isEnabled = result.enabled !== undefined ? result.enabled : false;
        const isDarkMode = result.darkMode || false;
        const savedColor = result.authLinkColor || 'green'; // Default to green if no color is saved

        // Set the checkbox and status text state based on the extension state
        enableCheckbox.checked = isEnabled;
        updateStatusText(isEnabled);

        // Apply dark mode if enabled
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
        }

        // Set the correct color checkbox based on saved color
        if (savedColor === 'green') {
            greenLinkCheckbox.checked = true;
        } else if (savedColor === 'black') {
            blackLinkCheckbox.checked = true;
        } else if (savedColor === 'white') {
            whiteLinkCheckbox.checked = true;
        }

        // If no "enabled" key was found, save it as disabled by default
        if (result.enabled === undefined) {
            chrome.storage.local.set({ enabled: false });
        }
    });

    // Toggle extension state when the checkbox is clicked
    enableCheckbox.addEventListener('change', () => {
        const newEnabledState = enableCheckbox.checked;

        // Save the new state
        chrome.storage.local.set({ enabled: newEnabledState }, () => {
            // Reload the tab to apply the new state
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                chrome.tabs.reload(tabs[0].id);
            });

            // Update the status text
            updateStatusText(newEnabledState);
        });
    });

    // Toggle dark mode when the toggleDarkModeBtn button is clicked
    toggleDarkModeBtn.addEventListener('click', () => {
        const isDarkMode = document.body.classList.contains('dark-mode');

        // Toggle dark mode
        if (isDarkMode) {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            chrome.storage.local.set({ darkMode: false });
        } else {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            chrome.storage.local.set({ darkMode: true });
        }
    });

    // Update the status text based on the extension's enabled state
    function updateStatusText(isEnabled) {
        if (isEnabled) {
            statusText.textContent = 'Currently Enabled'; // "Currently Enabled" when extension is enabled
        } else {
            statusText.textContent = 'Currently Disabled'; // "Currently Disabled" when extension is disabled
        }
    }
});
