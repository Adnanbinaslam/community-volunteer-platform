import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Sprout, Menu, X } from "lucide-react";

// Tailwind classes written as normal strings (no cn(), no shared styles file).
const BTN_GREEN =
  "rounded-lg bg-[#4A6741] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3B5234]";
const BTN_OUTLINE =
  "rounded-lg border border-[#E3DFD5] px-4 py-2 text-sm font-semibold text-[#1C2219] hover:bg-[#F2F0EA]";
const PAGE =
  "mx-auto w-full max-w-7xl px-6 lg:px-10";

function navClass(isActive) {
  if (isActive) {
    return "rounded-lg bg-[#F2F0EA] px-3 py-2 text-sm font-semibold text-[#1C2219]";
  }
  return "rounded-lg px-3 py-2 text-sm font-semibold text-[#5C6656] hover:text-[#1C2219]";
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  function goToSignup() {
    navigate("/signup");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DFD5] bg-[#FAF9F6]">
      <div className={"flex h-16 items-center justify-between " + PAGE}>
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4A6741]">
            <Sprout className="h-4 w-4 text-white" />
          </span>
          kindred
          <span className="rounded-full bg-[#F2F0EA] px-2 text-xs text-[#5C6656]">
            beta
          </span>
        </Link>

        {/* Desktop menu — each link is written out (no .map) */}
        <nav className="hidden gap-1 md:flex">
          <NavLink to="/browse" className={({ isActive }) => navClass(isActive)}>
            Browse
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => navClass(isActive)}>
            About
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => navClass(isActive)}
          >
            Dashboard
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => navClass(isActive)}>
            Admin
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className={BTN_OUTLINE}>
            Log in
          </Link>
          <button type="button" onClick={goToSignup} className={BTN_GREEN}>
            Join the circle
          </button>
        </div>

        <button
          type="button"
          className={"md:hidden " + BTN_OUTLINE}
          onClick={toggleMenu}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E3DFD5] bg-[#FAF9F6] md:hidden">
          <div className="flex flex-col gap-2 p-4">
            <NavLink to="/browse" onClick={closeMenu} className={navClass(false)}>
              Browse
            </NavLink>
            <NavLink to="/about" onClick={closeMenu} className={navClass(false)}>
              About
            </NavLink>
            <NavLink
              to="/dashboard"
              onClick={closeMenu}
              className={navClass(false)}
            >
              Dashboard
            </NavLink>
            <NavLink to="/admin" onClick={closeMenu} className={navClass(false)}>
              Admin
            </NavLink>
            <Link to="/login" onClick={closeMenu} className={BTN_OUTLINE}>
              Log in
            </Link>
            <Link to="/signup" onClick={closeMenu} className={BTN_GREEN}>
              Join the circle
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E3DFD5]">
      <div className={"grid gap-8 py-10 md:grid-cols-4 " + PAGE}>
        <div>
          <p className="text-xl font-bold">kindred</p>
          <p className="mt-2 text-sm text-[#5C6656]">
            A community volunteer platform.
          </p>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase text-[#5C6656]">
            Platform
          </p>
          <ul className="space-y-1 text-sm">
            <li>
              <Link to="/browse">Browse tasks</Link>
            </li>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase text-[#5C6656]">
            Company
          </p>
          <ul className="space-y-1 text-sm">
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase text-[#5C6656]">
            Legal
          </p>
          <ul className="space-y-1 text-sm">
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#E3DFD5] py-4 text-center text-xs text-[#5C6656]">
        © 2026 kindred
      </div>
    </footer>
  );
}

export function PageShell(props) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{props.children}</main>
      <Footer />
    </div>
  );
}
