"use client";

import Link from 'next/link';
import { Mail, Lock, User, ArrowRight, Github } from 'lucide-react';

export default function SignupPage() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Integration logic for Prisma/NextAuth goes here
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6 antialiased">
      {/* Brand Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-black tracking-tight text-black">
          API <span className="text-[#2563eb]">Foundation</span>
        </h1>
        <p className="text-gray-500 mt-2 font-medium">Create your developer account</p>
      </div>

      <div className="w-full max-w-[400px] space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Full Name Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#2563eb] transition-colors size-5" />
              <input 
                required
                type="text" 
                placeholder="John Doe"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:bg-white outline-none transition-all"
              />
            </div>
          </div>

          {/* Email Field */}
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

          {/* Password Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-widest ml-1">Password</label>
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
            className="w-full bg-[#2563eb] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-[0.98] transition-all mt-4 shadow-lg shadow-blue-500/10"
          >
            Create Account <ArrowRight size={18} />
          </button>
        </form>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Fast Track</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        <button className="w-full border border-gray-200 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
          <Github size={20} /> Signup with GitHub
        </button>

        <p className="text-center text-sm text-gray-500 pt-2">
          Already have an account? <Link href="/login" className="text-[#2563eb] font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}