chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  let url = new URL(tabs[0].url);
  let domain = url.hostname;

  chrome.cookies.getAll({ domain: domain }, function (cookies) {
    let container = document.getElementById("cookies");

    if (cookies.length === 0) {
      container.innerText = "No cookies found.";
      return;
    }

    cookies.forEach(cookie => {
      let div = document.createElement("div");
      div.className = "cookie";

      div.innerHTML = `
        <b>Name:</b> ${cookie.name}<br>
        <b>Value:</b> ${cookie.value}<br>
        <b>Domain:</b> ${cookie.domain}<br>
        <b>Path:</b> ${cookie.path}<br>
        <b>Secure:</b> ${cookie.secure}<br>
        <b>HttpOnly:</b> ${cookie.httpOnly}<br>
        <b>Expires:</b> ${cookie.expirationDate || "Session"}<hr>
      `;

      container.appendChild(div);
    });
  });
});
