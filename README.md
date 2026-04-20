# 🍪 Cookie & Session Demo (Express.js)

This project demonstrates **state management in backend development** using:

* Cookies (client-side storage)
* Sessions (server-side storage)

Built using Express.js.

---

## 🚀 Features

### 🍪 Cookie-Based System

* Set user name using cookies
* Track number of visits
* Reset cookies

### 🧠 Session-Based System

* Login using session
* Persistent user authentication
* Profile access control
* Logout functionality

---

## 📁 Project Structure

```
cookie-session-demo/
│── app.js
│── routes/
│   ├── cookieRoutes.js
│   └── sessionRoutes.js
```

---

## ⚙️ Installation

```bash
npm install
node app.js
```

Server runs at:

```
http://localhost:3000
```

---

## 🔗 Routes

### 🍪 Cookie Routes

| Route                          | Description      |
| ------------------------------ | ---------------- |
| `/cookies/`                    | Home             |
| `/cookies/set-name?name=Vijay` | Set name         |
| `/cookies/visit`               | Increment visits |
| `/cookies/reset`               | Clear cookies    |

---

### 🧠 Session Routes

| Route                       | Description |
| --------------------------- | ----------- |
| `/session/`                 | Home        |
| `/session/login?name=Vijay` | Login       |
| `/session/profile`          | Profile     |
| `/session/logout`           | Logout      |

---

## 🔄 Flow Examples

### Cookies

1. Set name
2. Visit multiple times
3. Count increases
4. Reset cookies

### Sessions

1. Login
2. Access profile
3. Stay logged in
4. Logout

---

## 🧠 Key Concepts

| Concept  | Cookies       | Sessions    |
| -------- | ------------- | ----------- |
| Storage  | Client        | Server      |
| Data     | Actual values | Session ID  |
| Security | Less secure   | More secure |

---

## 🎯 Learning Outcome

* Understanding HTTP stateless nature
* Managing user state
* Implementing authentication basics

---

## 📌 Future Improvements

* Add MongoDB for user storage
* Implement password-based login
* Use JWT authentication

---

## 👨‍💻 Author

VIJAY

Backend learning project demonstrating cookies and sessions.
