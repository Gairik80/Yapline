# 💬 Yapline

> The chat app nobody asked for, built by someone who did it anyway.

**Yapline** is a real-time one-to-one chat app. It sends text from one human to another human, usually instantly.

## 🚀 Features

- Sign up, log in and log out, with JWT stored in an HTTP-only cookie
- Real-time messaging with Socket.io
- Online status: your friends are either *Yapping* or *Sleeping*
- Text and image messages
- Profile pictures, stored on Cloudinary
- Bot protection and rate limiting with Arcjet
- Dark mode (there is no light mode, and we're not sorry)

## 🛠️ Tech Stack

| Layer     | Tech                                            |
|-----------|-------------------------------------------------|
| Frontend  | React, Vite, Tailwind CSS, DaisyUI, Zustand     |
| Backend   | Node.js, Express, Socket.io                     |
| Database  | MongoDB with Mongoose                           |
| Services  | Cloudinary (images), Arcjet (security)          |

## ⚡ Getting Started

You need Node.js, plus MongoDB, Cloudinary and Arcjet credentials.

```bash
git clone https://github.com/Gairik80/Yapline.git
cd Yapline
npm install --prefix backend
npm install --prefix frontend
```

Create `backend/.env`:

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ARCJET_KEY=your_arcjet_key
ARCJET_ENVIRONMENT=development
```

Run the two servers in separate terminals:

```bash
cd backend && npm run dev
```

```bash
cd frontend && npm run dev
```

Open `http://localhost:5173`. To talk to yourself, use a normal window and an incognito window with two different accounts.

## 📦 Production

```bash
npm run build
npm start
```

Set `NODE_ENV=production` and point `CLIENT_URL` to your deployed address.

## 🗺️ Roadmap

- [x] It runs
- [x] Save messages somewhere real
- [x] Add login so strangers can't pretend to be you
- [ ] Typing indicators
- [ ] Notification sounds
- [ ] Room-based chat
- [ ] Become a billion-dollar startup *(unlikely)*

## 🤝 Contributing

1. Fork it
2. Break it
3. Fix it (please)
4. Open a PR