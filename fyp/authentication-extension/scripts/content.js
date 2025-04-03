chrome.storage.local.get(['enabled', 'authLinkColor', 'displayNotifications'], async (result) => {
  if (!result.enabled) {
    if (result.displayNotifications !== false) {
      showNotification("Extension is not enabled on this page. Enable to view authenticated items!");
    }
  } else {
    const authLinkColor = result.authLinkColor || 'green'; // Default to green if no color is saved

    // Define your watch types
    const watchTypes = ['rolex-16610', 'rolex-bluesy']; // Adjust to your needs

    // Loop over watch types and generate the authentication link
    watchTypes.forEach((watchType) => {
      const containerId = watchType;
      const watchContainer = document.getElementById(containerId);
      if (watchContainer) {
        console.log(`Found ${watchType} section`);

        // Call your function to generate the QR code and update the link color
        updateQrCode(watchType, containerId, authLinkColor);
      }
    });
  }
});

function showNotification(message) {
  const notification = document.createElement('div');
  notification.id = 'extension-notification';
  notification.innerText = message;

  // Apply styles for the notification
  notification.style.position = 'fixed';
  notification.style.top = '0';
  notification.style.left = '0';
  notification.style.width = '100%';
  notification.style.backgroundColor = 'black';
  notification.style.color = 'white';
  notification.style.textAlign = 'center';
  notification.style.padding = '10px';
  notification.style.fontSize = '16px';
  notification.style.fontWeight = 'bold';
  notification.style.zIndex = '1000';

  // Append the notification to the body
  document.body.appendChild(notification);

  // Remove the notification after 8 seconds
  setTimeout(() => {
    notification.remove();
  }, 8000);
}

function updateQrCode(watchType, containerId, linkColor) {
  const serverIp = '127.0.0.1'; // Example IP
  const qrCodeUrl = `http://${serverIp}:5000/${watchType}`;

  const watchContainer = document.getElementById(containerId);
  if (!watchContainer) return;

  let qrCodeLink = document.getElementById(`qr-code-link-${containerId}`);
  if (!qrCodeLink) {
    qrCodeLink = document.createElement("a");
    qrCodeLink.id = `qr-code-link-${containerId}`;
    qrCodeLink.style.display = "block";
    qrCodeLink.style.marginTop = "10px";
    qrCodeLink.style.marginBottom = "10px";
    qrCodeLink.style.fontSize = "20px";
    qrCodeLink.style.textDecoration = "none";
    watchContainer.appendChild(qrCodeLink);
  }

  // Apply color based on the saved color
  if (linkColor === 'green') {
    qrCodeLink.style.color = 'green';
  } else if (linkColor === 'black') {
    qrCodeLink.style.color = 'black';
  } else if (linkColor === 'white') {
    qrCodeLink.style.color = 'white';
  }

  qrCodeLink.href = qrCodeUrl;
  qrCodeLink.innerText = "Item has been authenticated by a professional and has a certificate of authenticity.";
  qrCodeLink.target = "_blank";
}
