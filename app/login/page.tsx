"use client";

import Link from 'next/link';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';

export default function LoginPage() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for authentication goes here
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6 antialiased">
      {/* Brand Header */}
      <div className="mb-10 text-center">
        <Link href="/" className="inline-block">
          <h1 className="text-4xl font-black tracking-tight text-black">
            API <span className="text-[#2563eb]">Foundation</span>
          </h1>
        </Link>
        <p className="text-gray-500 mt-2 font-medium">Log in to your developer console</p>
      </div>

      <div className="w-full max-w-[400px] space-y-6">
        {/* Form Container */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-widest ml-1">Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#2563eb] transition-colors size-5" />
              <input 
                required
                type="email" 
                placeholder="dev@apifoundation.com"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:bg-white outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Password</label>
              <Link href="/forgot-password" className="text-xs font-bold text-[#2563eb] hover:opacity-80">Reset?</Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#2563eb] transition-colors size-5" />
              <input 
                required
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:bg-white outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-900 active:scale-[0.98] transition-all mt-4 shadow-lg shadow-black/5"
          >
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Social Login</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        <button className="w-full border border-gray-200 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all">
          <Github size={20} /> Continue with GitHub
        </button>

        <p className="text-center text-sm text-gray-500 pt-2">
          New here? <Link href="/register" className="text-[#2563eb] font-bold hover:underline">Create an account</Link>
        </p>
      </div>
    </main>
  );
}