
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

// This component shows login or the user's thought journal.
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

  // Check authentication status
  useEffect(() => {
    // Update the user when Firebase authentication changes.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      if (!currentUser) {
        // Clear old thoughts before showing the login page.
        setThoughts([])
      }
    })

    // Stop listening when this component is removed.
    return () => unsubscribe()
  }, [])

  // Fetch thoughts from Firestore
  useEffect(() => {
    if (!user) {
      return
    }

    const thoughtsRef = collection(db, 'users', user.uid, 'thoughts')
    const q = query(thoughtsRef, orderBy('createdAt', 'desc'))

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        // Convert Firestore documents into simple thought objects.
        const thoughtsData = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }))

        setThoughts(thoughtsData)
      },
      (err) => {
        // Show any error from the thought listener.
        setError(err.message)
      }
    )

    // Stop listening for thought updates when the user changes or leaves.
    return () => unsubscribe()
  }, [user])

  // Handle login or create a new account.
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

  // Log out the current user.
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Save a new thought to Firestore.
  const handleAddThought = async (e) => {
    e.preventDefault()

    if (!newThought.trim()) return

    setError('')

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

  // Save changes to an existing thought.
  const handleEditThought = async (thoughtId) => {
    if (!editText.trim()) return

    setError('')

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

  // Delete a thought and clear editing state if needed.
  const handleDeleteThought = async (thoughtId) => {
    setError('')

    try {
      const thoughtRef = doc(
        db,
        'users',
        user.uid,
        'thoughts',
        thoughtId
      )

      await deleteDoc(thoughtRef)

      if (editingId === thoughtId) {
        setEditingId(null)
        setEditText('')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  // Dashboard for logged-in users
  if (user) {
    return (
      <main className="min-h-screen bg-[#111318] text-[#F5F3F5] px-6 py-10">

        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <header className="flex items-center justify-between mb-12">

            <div>
              <h1 className="text-2xl font-bold">
                One Thought<span className="text-[#F28C45]">.</span>
              </h1>

              <p className="text-gray-400 text-sm mt-1">
                Your personal space.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="border border-white/10 px-4 py-2 rounded-xl text-sm hover:bg-white/5 transition"
            >
              Log out
            </button>

          </header>

          {/* Welcome */}
          <section className="mb-10">
            <p className="text-[#F28C45] text-sm font-medium mb-2">
              YOUR PRIVATE JOURNAL
            </p>

            <h2 className="text-3xl font-bold">
              Welcome{user.displayName ? `, ${user.displayName}` : ''}.
            </h2>

            <p className="text-gray-400 mt-2">
              What's on your mind today?
            </p>
          </section>

          {/* Error message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 mb-6 text-sm break-words">
              {error}
            </div>
          )}

          {/* Write a thought */}
          <section className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6 mb-10">

            <form onSubmit={handleAddThought}>

              <label className="block text-sm font-semibold mb-4">
                Write a thought
              </label>

              <textarea
                value={newThought}
                onChange={(e) => {
                  // Store text from the new-thought field.
                  setNewThought(e.target.value)
                }}
                placeholder="Let your thoughts flow..."
                rows={5}
                className="w-full bg-[#111318] border border-white/10 rounded-xl p-4 outline-none resize-none focus:border-[#F28C45] transition"
              />

              <div className="flex justify-end mt-4">

                <button
                  type="submit"
                  disabled={!newThought.trim()}
                  className="bg-[#F28C45] hover:bg-[#E77B32] disabled:opacity-40 text-[#111318] font-semibold px-6 py-3 rounded-xl transition"
                >
                  Save thought
                </button>

              </div>

            </form>

          </section>

          {/* Saved thoughts */}
          <section>

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-xl font-bold">
                Your thoughts
              </h2>

              <span className="text-sm text-gray-400">
                {thoughts.length} {thoughts.length === 1 ? 'thought' : 'thoughts'}
              </span>

            </div>

            {thoughts.length === 0 ? (

              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-10 text-center">

                <p className="text-gray-300 font-medium">
                  Nothing here yet.
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  Your thoughts will appear here when you save them.
                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {thoughts.map((thought) => (
                  // Each function here renders and handles one saved thought.

                  <article
                    key={thought.id}
                    className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6"
                  >

                    {editingId === thought.id ? (

                      <div>

                        <textarea
                          value={editText}
                          onChange={(e) => {
                            // Store text as it is edited.
                            setEditText(e.target.value)
                          }}
                          rows={4}
                          className="w-full bg-[#111318] border border-white/10 rounded-xl p-4 outline-none resize-none focus:border-[#F28C45]"
                        />

                        <div className="flex gap-3 justify-end mt-4">

                          <button
                            type="button"
                            onClick={() => {
                              // Cancel editing and clear edit text.
                              setEditingId(null)
                              setEditText('')
                            }}
                            className="text-gray-400 hover:text-white px-3 py-2 text-sm"
                          >
                            Cancel
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              // Save the current edit for this thought.
                              handleEditThought(thought.id)
                            }}
                            disabled={!editText.trim()}
                            className="bg-[#F28C45] text-[#111318] font-semibold px-4 py-2 rounded-lg text-sm disabled:opacity-40"
                          >
                            Save changes
                          </button>

                        </div>

                      </div>

                    ) : (

                      <>

                        <p className="text-[#F5F3F5] whitespace-pre-wrap leading-relaxed">
                          {thought.text}
                        </p>

                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">

                          <span className="text-xs text-gray-500">
                            {thought.createdAt?.toDate
                              ? thought.createdAt.toDate().toLocaleString()
                              : 'Just now'}
                          </span>

                          <div className="flex gap-4">

                            <button
                              type="button"
                              onClick={() => {
                                // Start editing this thought.
                                setEditingId(thought.id)
                                setEditText(thought.text)
                                setError('')
                              }}
                              className="text-sm text-[#F28C45] hover:underline"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                // Delete this thought.
                                handleDeleteThought(thought.id)
                              }}
                              className="text-sm text-red-400 hover:underline"
                            >
                              Delete
                            </button>

                          </div>

                        </div>

                      </>

                    )}

                  </article>

                ))}

              </div>

            )}

          </section>

          {/* Footer */}
          <footer className="text-center text-gray-600 text-xs mt-16">
            Your thoughts. Your space. Yours alone.
          </footer>

        </div>

      </main>
    )
  }

  // Login and registration page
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
                  onChange={(e) => {
                    // Store the account owner's name.
                    setName(e.target.value)
                  }}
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
                onChange={(e) => {
                  // Store the email address entered by the user.
                  setEmail(e.target.value)
                }}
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
                onChange={(e) => {
                  // Store the password entered by the user.
                  setPassword(e.target.value)
                }}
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
                // Switch between login and account creation.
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
