class AuthLinkInjector {
  constructor() {
    this.serverIp = null;
    this.watchTypes = ['rolex-16610', 'rolex-bluesy'];
  }

  async init() {
    await this.fetchServerIp();

    chrome.storage.local.get(['enabled', 'authLinkColor', 'displayNotifications'], async (result) => {
      if (!result.enabled) {
        if (result.displayNotifications !== false) {
          this.showNotification("Extension is not enabled on this page. Enable to view authenticated items!");
        }
        return;
      }

      const authLinkColor = result.authLinkColor || 'green';

      this.watchTypes.forEach((watchType) => {
        const containerId = watchType;
        const watchContainer = document.getElementById(containerId);
        if (watchContainer) {
          console.log(`Found ${watchType} section`);
          this.updateQrCode(watchType, containerId, authLinkColor);
        }
      });
    });
  }

  async fetchServerIp() {
    try {
      const response = await fetch("http://localhost:5000/get-ip");
      const data = await response.json();
      this.serverIp = data.ip;
    } catch (error) {
      console.error("Failed to fetch server IP, defaulting to localhost.", error);
      this.serverIp = "127.0.0.1";
    }
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.id = 'extension-notification';
    notification.innerText = message;

    Object.assign(notification.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      backgroundColor: 'black',
      color: 'white',
      textAlign: 'center',
      padding: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      zIndex: '1000',
    });

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 8000);
  }

  updateQrCode(watchType, containerId, linkColor) {
    const qrCodeUrl = `http://${this.serverIp}:5000/${watchType}`;
    const watchContainer = document.getElementById(containerId);
    if (!watchContainer) return;

    let qrCodeLink = document.getElementById(`qr-code-link-${containerId}`);
    if (!qrCodeLink) {
      qrCodeLink = document.createElement("a");
      qrCodeLink.id = `qr-code-link-${containerId}`;
      Object.assign(qrCodeLink.style, {
        display: "block",
        marginTop: "10px",
        marginBottom: "10px",
        fontSize: "20px",
        textDecoration: "none",
      });
      watchContainer.appendChild(qrCodeLink);
    }

    qrCodeLink.style.color = ['green', 'black', 'white'].includes(linkColor) ? linkColor : 'green';
    qrCodeLink.href = qrCodeUrl;
    qrCodeLink.innerText = "Item has been authenticated by a professional and has a certificate of authenticity.";
    qrCodeLink.target = "_blank";
  }
}

const injector = new AuthLinkInjector();
injector.init();
