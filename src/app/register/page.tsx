"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, User, Mail, Lock, ShieldCheck, ArrowRight } from "lucide-react";

const Register: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl">
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">EduStream</span>
          </Link>
          <h2 className="text-3xl font-black text-slate-900">Create Account</h2>
          <p className="text-slate-500 font-medium">Join 50k+ students and start learning today.</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="email"
                placeholder="Email address"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="password"
                placeholder="Password"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-green-500 shrink-0" />
            <p className="text-xs text-slate-600 leading-relaxed">
              By signing up, you agree to our{" "}
              <Link href="#" className="font-bold underline text-slate-900">Terms of Service</Link> and{" "}
              <Link href="#" className="font-bold underline text-slate-900">Privacy Policy</Link>.
            </p>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2">
            Register Now
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold text-slate-400">
              <span className="bg-white px-4">Already have an account?</span>
            </div>
          </div>

          <Link
            href="/login"
            className="w-full flex items-center justify-center py-4 border-2 border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-colors"
          >
            Sign In Instead
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Register;
