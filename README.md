# 🍪 Cookie & Session Management Demo (Express.js)

A beginner-friendly backend project demonstrating **state management in web applications** using:

* 🍪 Cookies (client-side storage)
* 🧠 Sessions (server-side storage)

Built with **Express.js** using a clean **Routes + Controllers structure**.

---

## 🚀 Features

### 🍪 Cookie-Based System

* Set user name using cookies
* Track number of visits
* Persist data across requests
* Reset cookies

### 🧠 Session-Based System

* Login using session
* Persistent authentication
* Protected profile route
* Logout functionality

---

## 📁 Project Structure

```id="e3n2df"
cookie-session-demo/
│── controllers/
│   ├── cookieController.js
│   └── sessionController.js
│
│── routes/
│   ├── cookieRoutes.js
│   └── sessionRoutes.js
│
│── app.js
│── package.json
│── package-lock.json
│── .env
│── .gitignore
│── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```id="t9yb0h"
git clone https://github.com/YOUR_USERNAME/cookie-session-demo.git
cd cookie-session-demo
```

### 2. Install dependencies

```id="qk7q2f"
npm install
```

### 3. Setup environment variables

Create a `.env` file:

```id="9a9l7x"
PORT=3000
SESSION_SECRET=your_secret_here
```

---

### 4. Run the server

```id="u5v0jz"
node app.js
```

Server runs at:

```id="l0r3di"
http://localhost:3000
```

---

## 🔗 API Routes

### 🍪 Cookie Routes (`/cookies`)

| Route                          | Description           |
| ------------------------------ | --------------------- |
| `/cookies/`                    | Home                  |
| `/cookies/set-name?name=Vijay` | Set user name         |
| `/cookies/visit`               | Increment visit count |
| `/cookies/reset`               | Clear cookies         |

---

### 🧠 Session Routes (`/session`)

| Route                       | Description  |
| --------------------------- | ------------ |
| `/session/`                 | Home         |
| `/session/login?name=Vijay` | Login        |
| `/session/profile`          | View profile |
| `/session/logout`           | Logout       |

---

## 🔄 Example Flow

### Cookies Flow

1. Set name
2. Visit `/visit` multiple times
3. Count increases
4. Reset cookies

---

### Sessions Flow

1. Login
2. Access profile
3. Stay logged in
4. Logout

---

## 🚧 Future Improvements

* Add MongoDB for user storage
* Implement password-based authentication
* Use JWT for token-based auth
* Add middleware for route protection

---

## 👨‍💻 Author

VIJAY 

Backend learning project demonstrating cookies and sessions using Express.js.
