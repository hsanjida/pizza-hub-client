'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Moon, Pizza, Sun } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { dashboard, forgetToken, request, session } from './data';

const Identity = createContext(null);
export const useIdentity = () => useContext(Identity);

export function Brand() {
  return <Link className="brand" href="/" aria-label="PizzaHub home"><span><Pizza size={22} strokeWidth={2.5} /></span>Pizza<span className="brand-accent">Hub</span></Link>;
}

export function Avatar({ user }) {
  return user.image ? <img className="avatar" src={user.image} alt="" referrerPolicy="no-referrer" /> : <span className="avatar avatar-initial">{(user.name || '?')[0].toUpperCase()}</span>;
}

export function Loading({ label = 'Loading…' }) {
  return <div className="state" role="status"><span className="spinner" />{label}</div>;
}

export function ErrorState({ error, retry }) {
  return <div className="state" role="alert"><strong>{error.message}</strong>{retry && <button className="button button-outline button-small" onClick={retry}>Try again</button>}</div>;
}

export function Shell({ children }) {
  const [identity, setIdentity] = useState({ loading: true });
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  async function update(force = true) {
    try {
      const value = await session(force);
      setIdentity({ user: value.user });
      return value.user;
    } catch (error) {
      setIdentity(error.status === 401 ? {} : { error });
      return null;
    }
  }
  useEffect(() => {
    update(false);
    setDark(document.documentElement.classList.contains('dark'));
  }, []);
  function toggle() {
    const value = !dark;
    setDark(value);
    document.documentElement.classList.toggle('dark', value);
    localStorage.setItem('pizzahub-theme', value ? 'dark' : 'light');
  }
  async function logout() {
    try {
      await request('/auth/sign-out', { method: 'POST', body: {} });
      forgetToken();
      setIdentity({});
      toast.success('Signed out.');
      router.push('/');
    } catch (error) { toast.error(error.message); }
  }
  const { user } = identity;

  return <Identity.Provider value={{ ...identity, update }}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="site-header"><div className="container header-row">
      <Brand />
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
        <Link href="/menu" aria-current={pathname.startsWith('/menu') ? 'page' : undefined}>Browse Menu</Link>
        {user && <Link href={dashboard(user.role)}>Dashboard</Link>}
      </nav>
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="theme" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        {user ? <details className="account-menu" key={pathname}><summary><Avatar user={user} /><span className="hidden sm:inline">{user.name}</span><ChevronDown size={14} /></summary>
          <div><Link href={dashboard(user.role)}>Dashboard</Link><Link href="/profile">Profile Settings</Link><button onClick={logout}>Logout</button></div>
        </details> : <>
          <Link className="sign-in" href="/sign-in">Sign In</Link><Link className="button button-small signup-pill" href="/sign-up">Sign Up <ArrowUpRight size={15} /></Link>
        </>}
      </div>
    </div></header>
    <main id="main-content">{children}</main>
    <footer className="site-footer"><div className="container footer-grid">
      <div><Brand /><p>Discover neighborhood pizzerias and have a fresh slice delivered across Dhaka.</p></div>
      <div><strong>Explore</strong><Link href="/">Home</Link><Link href="/menu">Browse Menu</Link><Link href="/sign-up">Join PizzaHub</Link></div>
      <div><strong>Contact</strong><a href="mailto:hello@pizzahub.example">hello@pizzahub.example</a><span>Dhaka, Bangladesh</span></div>
      <div><strong>Social</strong><a aria-label="X" href="https://x.com/" target="_blank" rel="noreferrer">𝕏</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a></div>
    </div><div className="container copyright">© {new Date().getFullYear()} PizzaHub</div></footer>
    <Toaster richColors position="top-right" theme={dark ? 'dark' : 'light'} />
  </Identity.Provider>;
}
