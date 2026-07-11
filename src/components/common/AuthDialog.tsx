"use client";

import React, { useState, useCallback } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, Loader2, User } from "lucide-react";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

type AuthMode = "signin" | "signup";

interface ValidationErrors {
  identifier?: string;
  password?: string;
  name?: string;
}

/* ------------------------------------------------------------------ */
/*  Validation helpers                                                */
/* ------------------------------------------------------------------ */

function isPhone(value: string): boolean {
  return /^\d+$/.test(value);
}

function validateIdentifier(value: string): string | undefined {
  if (!value.trim()) return "Email or mobile number is required";
  if (isPhone(value)) {
    if (value.length !== 10) return "Please enter a valid 10-digit mobile number";
  } else {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Please enter a valid email address";
  }
  return undefined;
}

function validatePassword(value: string): string | undefined {
  if (!value) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  return undefined;
}

function validateName(value: string): string | undefined {
  if (!value.trim()) return "Full name is required";
  if (value.trim().length < 2) return "Name must be at least 2 characters";
  return undefined;
}

/* ------------------------------------------------------------------ */
/*  Google SVG brand icon                                             */
/* ------------------------------------------------------------------ */

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
        fill="#EA4335"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Facebook SVG brand icon                                           */
/* ------------------------------------------------------------------ */

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.875V12h3.328l-.532 3.469h-2.796v8.385C19.612 22.954 24 17.99 24 12Z"
        fill="#1877F2"
      />
      <path
        d="M16.671 15.469 17.203 12h-3.328V9.75c0-.949.465-1.875 1.956-1.875h1.514V4.922s-1.374-.234-2.686-.234c-2.741 0-4.533 1.66-4.533 4.668V12H7.078v3.469h3.047v8.385a12.09 12.09 0 0 0 3.75 0V15.47h2.796Z"
        fill="#fff"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main AuthDialog component                                        */
/* ------------------------------------------------------------------ */

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  /* Reset all fields when mode toggles */
  const switchMode = useCallback(
    (next: AuthMode) => {
      setMode(next);
      setIdentifier("");
      setPassword("");
      setName("");
      setErrors({});
      setTouched({});
      setLoading(false);
      setShowPassword(false);
    },
    []
  );

  /* Live validation on blur */
  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    const newErrors: ValidationErrors = { ...errors };
    if (field === "identifier") newErrors.identifier = validateIdentifier(identifier);
    if (field === "password") newErrors.password = validatePassword(password);
    if (field === "name") newErrors.name = validateName(name);
    setErrors(newErrors);
  };

  /* Submit handler (mock — no backend yet) */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: ValidationErrors = {};
    newErrors.identifier = validateIdentifier(identifier);
    newErrors.password = validatePassword(password);
    if (mode === "signup") newErrors.name = validateName(name);

    /* Clean undefined entries */
    const hasErrors = Object.values(newErrors).some(Boolean);
    setErrors(newErrors);
    setTouched({ identifier: true, password: true, name: true });

    if (hasErrors) return;

    setLoading(true);
    /* Simulate a network round-trip */
    setTimeout(() => {
      setLoading(false);
      onOpenChange(false);
      switchMode("signin");
    }, 2000);
  };

  /* Derive smart placeholder & input type */
  const isPhoneInput = isPhone(identifier) && identifier.length > 0;
  const identifierType = isPhoneInput ? "tel" : "email";
  const identifierLabel = "Email or Mobile Number";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            {/* Backdrop overlay */}
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            {/* Dialog panel */}
            <Dialog.Content
              asChild
              aria-describedby="auth-dialog-desc"
              onOpenAutoFocus={(e) => {
                /* Focus the first input after animation */
                e.preventDefault();
                setTimeout(() => {
                  const el = document.getElementById(
                    mode === "signup" ? "auth-name" : "auth-identifier"
                  );
                  el?.focus();
                }, 150);
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="fixed left-1/2 top-1/2 z-[61] -translate-x-1/2 -translate-y-1/2 w-[94vw] max-w-[440px] max-h-[92vh] overflow-y-auto bg-brand-cream dark:bg-brand-dark border border-brand-gold/20 shadow-2xl focus:outline-none"
              >
                {/* Decorative top gold line */}
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

                <div className="px-7 pt-8 pb-8 sm:px-9">
                  {/* Close button */}
                  <Dialog.Close asChild>
                    <button
                      className="absolute top-5 right-5 text-brand-charcoal/50 dark:text-brand-cream/50 hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5 stroke-[1.5]" />
                    </button>
                  </Dialog.Close>

                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-brand-maroon/10 dark:bg-brand-gold/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-brand-maroon dark:text-brand-gold stroke-[1.5]" />
                    </div>
                    <Dialog.Title className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-brand-charcoal dark:text-brand-cream">
                      {mode === "signin"
                        ? "Welcome Back"
                        : "Join the Heritage"}
                    </Dialog.Title>
                    <p
                      id="auth-dialog-desc"
                      className="mt-2 text-xs tracking-widest uppercase text-brand-charcoal/50 dark:text-brand-cream/50 font-sans"
                    >
                      {mode === "signin"
                        ? "Sign in to your wardrobe"
                        : "Create your Yasi Collections account"}
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Name field (sign-up only) */}
                    {mode === "signup" && (
                      <FieldGroup
                        id="auth-name"
                        label="Full Name"
                        value={name}
                        onChange={setName}
                        onBlur={() => handleBlur("name")}
                        error={touched.name ? errors.name : undefined}
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                    )}

                    {/* Smart email/phone field */}
                    <FieldGroup
                      id="auth-identifier"
                      label={identifierLabel}
                      value={identifier}
                      onChange={setIdentifier}
                      onBlur={() => handleBlur("identifier")}
                      error={
                        touched.identifier ? errors.identifier : undefined
                      }
                      type={identifierType}
                      placeholder="you@email.com or 9876543210"
                      inputMode={isPhoneInput ? "numeric" : "email"}
                      autoComplete={isPhoneInput ? "tel" : "email"}
                    />

                    {/* Password field */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="auth-password"
                          className="text-[11px] tracking-widest uppercase font-sans font-medium text-brand-charcoal/70 dark:text-brand-cream/70"
                        >
                          Password
                        </label>
                        {mode === "signin" && (
                          <button
                            type="button"
                            className="text-[11px] tracking-wider uppercase font-sans text-brand-maroon dark:text-brand-gold hover:underline cursor-pointer"
                          >
                            Forgot Password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          id="auth-password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onBlur={() => handleBlur("password")}
                          placeholder="Enter your password"
                          autoComplete={
                            mode === "signin"
                              ? "current-password"
                              : "new-password"
                          }
                          className={cn(
                            "w-full bg-transparent border py-3 px-4 pr-12 text-sm font-sans text-brand-charcoal dark:text-brand-cream placeholder-brand-charcoal/30 dark:placeholder-brand-cream/30 tracking-wide transition-colors duration-200 focus:outline-none",
                            touched.password && errors.password
                              ? "border-red-500/70 focus:border-red-500"
                              : "border-brand-charcoal/15 dark:border-brand-cream/15 focus:border-brand-gold"
                          )}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-charcoal/40 dark:text-brand-cream/40 hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          tabIndex={-1}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4.5 h-4.5 stroke-[1.5]" />
                          ) : (
                            <Eye className="w-4.5 h-4.5 stroke-[1.5]" />
                          )}
                        </button>
                      </div>
                      {touched.password && errors.password && (
                        <p className="mt-1.5 text-[11px] text-red-500 tracking-wide font-sans">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className={cn(
                        "w-full flex items-center justify-center gap-2.5 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold font-sans transition-all duration-300 cursor-pointer border",
                        loading
                          ? "bg-brand-maroon/70 text-brand-cream/80 border-brand-maroon/70 cursor-wait"
                          : "bg-brand-maroon text-brand-cream border-brand-maroon hover:bg-brand-maroon-light hover:shadow-lg hover:shadow-brand-maroon/15 active:scale-[0.98]"
                      )}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {mode === "signin"
                            ? "Signing In..."
                            : "Creating Account..."}
                        </>
                      ) : mode === "signin" ? (
                        "Sign In"
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-4 my-7">
                    <span className="flex-1 h-px bg-brand-charcoal/10 dark:bg-brand-cream/10" />
                    <span className="text-[10px] tracking-widest uppercase text-brand-charcoal/40 dark:text-brand-cream/40 font-sans">
                      or continue with
                    </span>
                    <span className="flex-1 h-px bg-brand-charcoal/10 dark:bg-brand-cream/10" />
                  </div>

                  {/* Social buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2.5 py-3 border border-brand-charcoal/12 dark:border-brand-cream/12 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all duration-200 cursor-pointer"
                    >
                      <GoogleIcon className="w-4.5 h-4.5" />
                      <span className="text-xs tracking-wider font-sans font-medium text-brand-charcoal dark:text-brand-cream">
                        Google
                      </span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2.5 py-3 border border-brand-charcoal/12 dark:border-brand-cream/12 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all duration-200 cursor-pointer"
                    >
                      <FacebookIcon className="w-4.5 h-4.5" />
                      <span className="text-xs tracking-wider font-sans font-medium text-brand-charcoal dark:text-brand-cream">
                        Facebook
                      </span>
                    </button>
                  </div>

                  {/* Mode toggle */}
                  <p className="text-center mt-7 text-xs font-sans tracking-wider text-brand-charcoal/60 dark:text-brand-cream/60">
                    {mode === "signin" ? (
                      <>
                        Don&apos;t have an account?{" "}
                        <button
                          type="button"
                          onClick={() => switchMode("signup")}
                          className="text-brand-maroon dark:text-brand-gold font-semibold hover:underline cursor-pointer tracking-widest uppercase"
                        >
                          Sign Up
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => switchMode("signin")}
                          className="text-brand-maroon dark:text-brand-gold font-semibold hover:underline cursor-pointer tracking-widest uppercase"
                        >
                          Sign In
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/* ------------------------------------------------------------------ */
/*  Reusable styled FieldGroup sub-component                          */
/* ------------------------------------------------------------------ */

interface FieldGroupProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  type: string;
  placeholder: string;
  inputMode?: "email" | "numeric" | "text";
  autoComplete?: string;
}

function FieldGroup({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type,
  placeholder,
  inputMode,
  autoComplete,
}: FieldGroupProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-1.5 text-[11px] tracking-widest uppercase font-sans font-medium text-brand-charcoal/70 dark:text-brand-cream/70"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className={cn(
          "w-full bg-transparent border py-3 px-4 text-sm font-sans text-brand-charcoal dark:text-brand-cream placeholder-brand-charcoal/30 dark:placeholder-brand-cream/30 tracking-wide transition-colors duration-200 focus:outline-none",
          error
            ? "border-red-500/70 focus:border-red-500"
            : "border-brand-charcoal/15 dark:border-brand-cream/15 focus:border-brand-gold"
        )}
      />
      {error && (
        <p className="mt-1.5 text-[11px] text-red-500 tracking-wide font-sans">
          {error}
        </p>
      )}
    </div>
  );
}
