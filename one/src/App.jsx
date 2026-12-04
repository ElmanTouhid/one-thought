
import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'

import { auth, db } from './firebase'
import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [thoughts, setThoughts] = useState([])
  const [newThought, setNewThought] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
  if (!user) {
    setThoughts([])
    return
  }

  const thoughtsRef = collection(db, 'users', user.uid, 'thoughts')
  const q = query(thoughtsRef, orderBy('createdAt', 'desc'))

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const thoughtsData = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }))

    setThoughts(thoughtsData)
  })

  return () => unsubscribe()
}, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password)
      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        )

        if (name.trim()) {
          await updateProfile(result.user, {
            displayName: name.trim(),
          })
        }
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await signOut(auth)
  }

  const handleAddThought = async (e) => {
  e.preventDefault()

  if (!newThought.trim()) return

  try {
    await addDoc(
      collection(db, 'users', user.uid, 'thoughts'),
      {
        text: newThought.trim(),
        createdAt: serverTimestamp(),
      }
    )

    setNewThought('')
  } catch (err) {
    setError(err.message)
  }
}

const handleEditThought = async (thoughtId) => {
  if (!editText.trim()) return

  try {
    const thoughtRef = doc(
      db,
      'users',
      user.uid,
      'thoughts',
      thoughtId
    )

    await updateDoc(thoughtRef, {
      text: editText.trim(),
    })

    setEditingId(null)
    setEditText('')
  } catch (err) {
    setError(err.message)
  }
}

const handleDeleteThought = async (thoughtId) => {
  try {
    const thoughtRef = doc(
      db,
      'users',
      user.uid,
      'thoughts',
      thoughtId
    )

    await deleteDoc(thoughtRef)
  } catch (err) {
    setError(err.message)
  }
}


  if (user) {
    return (
      <main className="min-h-screen bg-[#111318] text-[#F5F3F5] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-3">
            Welcome{user.displayName ? `, ${user.displayName}` : ''}!
          </h1>

          <p className="text-gray-400 mb-6">
            You're successfully logged in to One Thought.
          </p>

          <button
            onClick={handleLogout}
            className="bg-[#F28C45] text-[#111318] font-semibold px-6 py-3 rounded-xl hover:bg-[#E77B32] transition"
          >
            Log out
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#111318] text-[#F5F3F5] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-[#F28C45] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <span className="text-2xl font-bold text-[#111318]">O</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            One Thought
          </h1>

          <p className="text-gray-400 mt-2">
            A quiet place for your thoughts.
          </p>
        </div>

        <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-8 shadow-xl">

          <div className="mb-7">
            <h2 className="text-2xl font-semibold">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              {isLogin
                ? 'Log in to revisit your thoughts.'
                : 'Start keeping your thoughts in one place.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {!isLogin && (
              <div>
                <label className="block text-sm mb-2">
                  Your name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45]"
                />
              </div>
            )}

            <div>
              <label className="block text-sm mb-2">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength={6}
                className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45]"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm break-words">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F28C45] hover:bg-[#E77B32] disabled:opacity-60 text-[#111318] font-semibold rounded-xl py-3 transition"
            >
              {loading
                ? 'Please wait...'
                : isLogin
                  ? 'Log in'
                  : 'Create account'}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-400">
            {isLogin
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
              }}
              className="text-[#F28C45] font-semibold ml-2 hover:underline"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>

        <p className="text-center text-gray-500 text-xs mt-8">
          Your thoughts. Your space. Yours alone.
        </p>

      </div>
    </main>
  )
}

export default App
