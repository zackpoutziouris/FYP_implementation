chrome.storage.local.get(['enabled'], (result) => {
  // if it's turned on:
  if (result.enabled) {
    // console message to indicate the extension is running successfully:
    console.log("Extension is enabled");

    // select the p element with id serial-number from the web page we want to access:
    const serialNumberElement1 = document.querySelector('#serial-number-real-rolex1');
    const serialNumberElement2 = document.querySelector('#serial-number-fake-rolex1');

    // if the element exists:
    if (serialNumberElement1) {
      // retrieve the current inner HTML of the serial number element
      const serialNumberContent1 = serialNumberElement1.innerHTML;

      // append a message indicating that the extension acquired the serial number content
      console.log(`Extension acquired Serial Number containing: "${serialNumberContent1}"`);

      // modify the inner HTML of the serial number element, preserving the <strong> tag
      serialNumberElement1.innerHTML = serialNumberContent1 + ' (acquired by extension)';
    } else {
      console.log("Serial number element not found.");
    }
    // if the element exists:
    if (serialNumberElement2) {
      // retrieve the current inner HTML of the serial number element
      const serialNumberContent2 = serialNumberElement2.innerHTML;

      // append a message indicating that the extension acquired the serial number content
      console.log(`Extension acquired Serial Number containing: "${serialNumberContent2}"`);

      // modify the inner HTML of the serial number element, preserving the <strong> tag
      serialNumberElement2.innerHTML = serialNumberContent2 + ' (acquired by extension)';
    } else {
      console.log("Serial number element not found.");
    }
  } else {
    // display a message in the console if the extension isn't running:
    console.log("Extension is disabled");
  }
});
