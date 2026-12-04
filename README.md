# One Thought

<p align="center">
  <strong>A quiet space for everything on your mind.</strong><br />
  A minimal, personal journaling app to capture thoughts, revisit ideas, and keep your writing in one private place.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
</p>

---

## About

**One Thought** is a personal journaling web application built around one simple idea: make it easy to write something down and come back to it later.

The interface keeps the focus on the writing experience. Users can create an account, sign in securely, and manage their own collection of thoughts. Entries are stored in Cloud Firestore and are kept separate for each authenticated user.

## Features

- **Account creation and login** — email and password authentication with Firebase.
- **Personal journal** — write and save thoughts in a simple editor.
- **View saved entries** — revisit previously written thoughts.
- **Edit thoughts** — update an entry whenever your thinking changes.
- **Delete thoughts** — remove entries you no longer want to keep.
- **Live updates** — Firestore listeners keep the journal in sync with database changes.
- **User-specific data** — each user's entries are stored under their Firebase Authentication UID and protected by Firestore Security Rules.
- **Responsive dark interface** — a minimal layout with warm orange accents.

## Tech Stack

| Technology | Role |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and build tool |
| Tailwind CSS | Utility-first styling |
| Firebase Authentication | Email/password account management |
| Cloud Firestore | Cloud database for journal entries |

## How It Works

Each authenticated user has a separate collection in Firestore:

```text
users/
  {userId}/
    thoughts/
      {thoughtId}
        text
        createdAt
```

The `userId` is the authenticated user's Firebase UID. The application reads and writes only within that user's path. Firestore Security Rules enforce the same ownership check on the database side.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ElmanTouhid/one-thought.git
cd one-thought/one
```

> The Vite application is currently located in the `one` directory.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a Firebase project and register a Web app.

Enable **Email/Password** in Firebase Authentication and create a Cloud Firestore database.

Add your Firebase web app configuration to `src/firebase.js`:

```js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
```

Use your own values from the Firebase console. Do not commit service-account credentials or other private server keys.

### 4. Set Firestore Security Rules

The app uses the following user-owned collection structure. Apply rules that restrict each user to their own documents:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/thoughts/{thoughtId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

### 5. Run the app

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 6. Create a production build

```bash
npm run build
npm run preview
```

## Project Structure

```text
one/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── firebase.js
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Security Notes

- Firestore Security Rules verify that the signed-in user's UID matches the owner ID in the document path.
- Firebase web configuration is intended for client-side use; database access must still be protected by Security Rules.
- Never place Firebase Admin SDK credentials or service-account private keys in frontend code or a public repository.
- Before deployment, review Firebase API key restrictions and the Authentication authorized domains for your deployed site.

## Deployment

The app can be deployed to a static hosting platform such as **Vercel**.

1. Import the repository into your hosting provider.
2. Set the project root to `one`.
3. Use `npm install` as the install command.
4. Use `npm run build` as the build command.
5. Set `dist` as the output directory.
6. Add the deployed domain to Firebase Authentication's authorized domains.

## Project Goal

One Thought was built as a practical React and Firebase project to explore authentication, database integration, real-time data, and the core CRUD workflow in a small, usable application.

---

<p align="center">
  Made with care by <a href="https://github.com/ElmanTouhid">Elman Touhid</a>
</p>
