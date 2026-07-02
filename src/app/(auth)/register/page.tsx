"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRegister } from '@/hooks/useAuth';
import { ArrowRight, User, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ firstName?: string; lastName?: string; email?: string; password?: string }>({});
  
  const { mutate: registerAccount, isPending, error: apiError } = useRegister();

  const validate = () => {
    const newErrors: { firstName?: string; lastName?: string; email?: string; password?: string } = {};
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      registerAccount({ fullName, email, password });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#ffffff] flex flex-col justify-center items-center px-6 py-20 relative">
      {/* Back to Shop Link */}
      <Link 
        href="/" 
        className="absolute top-8 right-8 z-30 font-sans text-xs uppercase tracking-widest text-[#38140f]/60 hover:text-primary transition-colors flex items-center gap-1.5"
      >
        ← Back to Shop
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white border border-[#38140f]/10 p-10 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col gap-8"
      >
        {/* Brand Logo */}
        <div className="text-center">
          <Link href="/" className="font-serif text-3xl tracking-widest uppercase font-bold text-[#38140f] hover:text-primary transition-colors">
            ELAN
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-serif text-2xl uppercase tracking-widest text-[#38140f] font-bold">Create Account</h1>
          <p className="font-sans text-[11px] text-[#38140f]/60 uppercase tracking-widest">Begin your journey. Create your ELAN profile below.</p>
        </div>

        {/* Form Error (API Response) */}
        {apiError && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 bg-primary/10 border border-primary/20 text-primary rounded-lg font-sans text-xs uppercase tracking-widest text-center"
          >
            {apiError.message || 'Registration failed. Please try again.'}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 group">
              <label className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/60 group-focus-within:text-primary transition-colors font-bold">
                First Name
              </label>
              <div className="relative flex items-center">
                <User size={16} className={`absolute left-4 ${errors.firstName ? 'text-primary' : 'text-[#38140f]/40'}`} />
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.firstName) setErrors({ ...errors, firstName: undefined });
                  }}
                  required
                  placeholder="John"
                  className={`w-full bg-[#38140f]/5 border ${errors.firstName ? 'border-primary' : 'border-[#38140f]/10'} rounded-lg pl-11 pr-4 py-3 font-sans text-sm text-[#38140f] outline-none focus:border-primary/50 focus:bg-transparent transition-all duration-300 placeholder:text-[#38140f]/30`}
                />
              </div>
              {errors.firstName && (
                <span className="text-[10px] text-primary uppercase tracking-widest font-sans font-semibold mt-1">
                  {errors.firstName}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 group">
              <label className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/60 group-focus-within:text-primary transition-colors font-bold">
                Last Name
              </label>
              <div className="relative flex items-center">
                <User size={16} className={`absolute left-4 ${errors.lastName ? 'text-primary' : 'text-[#38140f]/40'}`} />
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.lastName) setErrors({ ...errors, lastName: undefined });
                  }}
                  required
                  placeholder="Doe"
                  className={`w-full bg-[#38140f]/5 border ${errors.lastName ? 'border-primary' : 'border-[#38140f]/10'} rounded-lg pl-11 pr-4 py-3 font-sans text-sm text-[#38140f] outline-none focus:border-primary/50 focus:bg-transparent transition-all duration-300 placeholder:text-[#38140f]/30`}
                />
              </div>
              {errors.lastName && (
                <span className="text-[10px] text-primary uppercase tracking-widest font-sans font-semibold mt-1">
                  {errors.lastName}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 group">
            <label className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/60 group-focus-within:text-primary transition-colors font-bold">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail size={16} className={`absolute left-4 ${errors.email ? 'text-primary' : 'text-[#38140f]/40'}`} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                required
                placeholder="name@example.com"
                className={`w-full bg-[#38140f]/5 border ${errors.email ? 'border-primary' : 'border-[#38140f]/10'} rounded-lg pl-11 pr-4 py-3 font-sans text-sm text-[#38140f] outline-none focus:border-primary/50 focus:bg-transparent transition-all duration-300 placeholder:text-[#38140f]/30`}
              />
            </div>
            {errors.email && (
              <span className="text-[10px] text-primary uppercase tracking-widest font-sans font-semibold mt-1">
                {errors.email}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5 group">
            <label className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/60 group-focus-within:text-primary transition-colors font-bold">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock size={16} className={`absolute left-4 ${errors.password ? 'text-primary' : 'text-[#38140f]/40'}`} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                required
                minLength={8}
                placeholder="Create password (min 8 chars)"
                className={`w-full bg-[#38140f]/5 border ${errors.password ? 'border-primary' : 'border-[#38140f]/10'} rounded-lg pl-11 pr-4 py-3 font-sans text-sm text-[#38140f] outline-none focus:border-primary/50 focus:bg-transparent transition-all duration-300 placeholder:text-[#38140f]/30`}
              />
            </div>
            {errors.password && (
              <span className="text-[10px] text-primary uppercase tracking-widest font-sans font-semibold mt-1">
                {errors.password}
              </span>
            )}
          </div>

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full py-4 bg-primary text-primary-foreground uppercase tracking-widest text-xs font-bold rounded-lg hover:bg-primary/95 transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
          >
            {isPending ? 'Creating Account...' : 'Create Account'}
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-[#38140f]/10 pt-6 text-center">
          <p className="font-sans text-xs text-[#38140f]/60">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline uppercase tracking-widest font-bold ml-1">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
