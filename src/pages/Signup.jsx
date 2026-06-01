import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageShell } from "../components/Layout";
import { Sprout, Mail, Lock, User, Phone, ArrowRight } from "lucide-react";

const BTN_GREEN =
  "w-full rounded-lg bg-[#4A6741] py-3 font-semibold text-white";
const INPUT =
  "w-full rounded-lg border border-[#E3DFD5] py-2 pl-10 pr-3 text-sm";

function Signup() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/dashboard");
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-md px-6 py-16">
        <Link to="/" className="mb-8 flex items-center gap-2 text-2xl font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4A6741]">
            <Sprout className="h-4 w-4 text-white" />
          </span>
          kindred
        </Link>

        <h1 className="text-3xl font-extrabold">Create your account.</h1>
        <p className="mt-2 text-[#5C6656]">One account for every volunteer task.</p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-[#5C6656]">
              Full name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-[#5C6656]" />
              <input type="text" className={INPUT} placeholder="Your name" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-[#5C6656]">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-[#5C6656]" />
              <input type="email" className={INPUT} placeholder="you@example.com" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-[#5C6656]">
              Mobile
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-[#5C6656]" />
              <input type="tel" className={INPUT} placeholder="+91 …" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-[#5C6656]">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-[#5C6656]" />
              <input type="password" className={INPUT} />
            </div>
          </div>

          <button type="submit" className={BTN_GREEN}>
            Create account <ArrowRight className="inline h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </PageShell>
  );
}

export default Signup;
