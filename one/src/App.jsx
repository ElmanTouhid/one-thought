
import { useState } from 'react'

function App() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <main className="min-h-screen bg-[#111318] text-[#F5F3F5] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

        {/* Logo and branding */}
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

        {/* Authentication card */}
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

          <form className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm mb-2">
                  Your name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45] transition"
                />
              </div>
            )}

            <div>
              <label className="block text-sm mb-2">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#F28C45] transition"
              />
            </div>

            <button
              type="button"
              className="w-full bg-[#F28C45] hover:bg-[#E77B32] text-[#111318] font-semibold rounded-xl py-3 transition"
            >
              {isLogin ? 'Log in' : 'Create account'}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-400">
            {isLogin
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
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
