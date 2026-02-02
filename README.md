# Cookie Inspector – Chrome Extension

Cookie Inspector is an educational Chrome extension designed to help understand how
websites use cookies for authentication, session management, and security.
It allows users to inspect cookies for the currently active website and analyze
important security attributes.

This project is built strictly for **learning, debugging, and security awareness**.

---

## 🎯 Project Objective

The main goal of this project is to:
- Understand browser cookie mechanisms
- Learn how security flags protect sensitive cookies
- Explore Chrome Extension security (Manifest V3)
- Gain hands-on experience with client-side web security concepts

---

## 🚀 Features

- View cookies for the currently active website
- Displays:
  - Cookie Name
  - Cookie Value
  - Domain and Path
  - Expiration (Session / Persistent)
  - Secure flag
  - HttpOnly flag
- Works only on user-visited websites
- No data is stored or transmitted

---

## 🛠️ Tech Stack

- JavaScript (Vanilla)
- HTML & CSS
- Chrome Extensions API
- Manifest V3

---

## 🔐 Security Concepts Covered

- HTTP Cookies
- Session Management
- Secure vs Insecure Cookies
- HttpOnly Protection
- Browser Permission Model
- Same-Origin Policy

---

## 🧪 How It Works

1. The extension detects the active browser tab.
2. It retrieves cookies associated with the website’s origin.
3. Cookie metadata is displayed in a readable format.
4. Protected cookies (HttpOnly) are identified but not accessed via JavaScript,
   demonstrating browser-enforced security controls.

---

## 📚 Learning Outcomes

- Practical understanding of cookie-based authentication
- Insight into browser security restrictions
- Experience with Chrome Extension development
- Awareness of common web security misconfigurations

---

## 🧩 Installation (Developer Mode)

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the project folder
6. Open any website and click the extension icon

---

## ⚠️ Disclaimer

This tool is intended **only for educational and ethical purposes**.
It does not bypass browser security, steal cookies, or transmit user data.
Use only on websites you own or have permission to test.

---

## 📌 Future Enhancements

- Cookie risk analysis (missing Secure / SameSite flags)
- Visual security warnings
- Export cookie metadata as a report
- OWASP Top 10 mapping
- Educational demo mode for insecure cookies

---

## 👨‍💻 Author

**Prince Goswami**  
Cybersecurity Student | Penetration Testing & SOC Enthusiast

---

## 📄 License

This project is released for educational use only.
