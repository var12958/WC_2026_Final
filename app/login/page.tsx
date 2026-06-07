'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { auth } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged
} from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Set persistence on mount
    setPersistence(auth, browserLocalPersistence).catch(() => {
      // Persistence might fail in some environments, but auth will still work
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.push('/');
    } catch (err: any) {
      const errorCode = err.code || 'unknown-error';
      let errorMessage = 'An error occurred. Please try again.';

      if (errorCode === 'auth/email-already-in-use') {
        errorMessage = 'Email already in use.';
      } else if (errorCode === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      } else if (errorCode === 'auth/weak-password') {
        errorMessage = 'Password is too weak. Use at least 6 characters.';
      } else if (errorCode === 'auth/user-not-found') {
        errorMessage = 'User not found.';
      } else if (errorCode === 'auth/wrong-password') {
        errorMessage = 'Incorrect password.';
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          objectFit: 'cover',
          width: '100vw',
          height: '100vh',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 0
        }}
      >
        <source src="/log/log.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Cover Watermark */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          right: 0,
          width: '200px',
          height: '60px',
          background: '#050505',
          zIndex: 2
        }}
      />

      {/* Dark Overlay */}
      <div
        className="bg-black/50"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1
        }}
      />

      {/* Login Card */}
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ position: 'relative', zIndex: 3 }}
      >
        <div
          className="w-full max-w-md p-8 rounded-lg border border-white/20"
          style={{
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(20px)'
          }}
        >
          {/* Logo Text */}
          <h1 className="text-center text-3xl font-bold mb-2 tracking-wider">
            FIFA WORLD CUP
          </h1>
          <p className="text-center text-lg font-semibold mb-8 text-white/80">
            2026
          </p>

          {/* Tab Switcher */}
          <div className="flex gap-4 mb-6 border-b border-white/20">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-3 font-semibold transition-colors ${
                isLogin
                  ? 'text-white border-b-2 border-[#00bfa6]'
                  : 'text-white/50 hover:text-white/75'
              }`}
            >
              LOGIN
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-3 font-semibold transition-colors ${
                !isLogin
                  ? 'text-white border-b-2 border-[#00bfa6]'
                  : 'text-white/50 hover:text-white/75'
              }`}
            >
              SIGN UP
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-[#00bfa6] transition-colors"
              />
            </div>

            {/* Password Input */}
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-[#00bfa6] transition-colors"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded bg-red-500/20 border border-red-500/50 text-red-200 text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded font-bold text-white bg-[#00bfa6] hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'LOADING...' : 'KICK OFF'} ⚽
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
