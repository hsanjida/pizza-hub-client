'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, BadgeCheck, CircleX, Pizza } from 'lucide-react';
import { toast } from 'sonner';
import { api, dashboard, date, request, useResource } from './data';
import { Avatar, ErrorState, Loading, useIdentity } from './shell';
import { Button } from './ui/button';

function returnPath() {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && /^\/(menu\/|restaurants\/)/.test(next) ? next : '';
}
function parameters(form) { return Object.fromEntries(new FormData(form)); }

const googleErrors = {
  access_denied: 'Google sign-in was declined. If Google says the app is in testing, ask the project owner to add your Google account as a test user.',
  redirect_uri_mismatch: 'The Google OAuth client must allow this site’s exact callback URL.',
  state_mismatch: 'The Google sign-in session expired. Open a fresh sign-in page and try again.',
  state_not_found: 'The Google sign-in session could not be found. Open a fresh sign-in page and allow its cookies.',
  invalid_code: 'Google’s sign-in code could not be verified. Start a new sign-in attempt.',
  account_not_linked: 'Sign in with your existing PizzaHub credentials to access this account.',
};

export function RequireUser({ children, role, redirectRole }) {
  const { user, loading, error, update } = useIdentity();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    if (!loading && !error && !user) router.replace('/sign-in?next=' + encodeURIComponent(path));
    if (user && redirectRole) router.replace(dashboard(user.role));
  }, [loading, user, error, router, path, redirectRole]);
  if (loading || (!user && !error) || redirectRole && user) return <div className="container content"><Loading label="Checking your session…" /></div>;
  if (error) return <div className="container content"><ErrorState error={error} retry={update} /></div>;
  if (role && user.role !== role) return <div className="container content"><h1>Access restricted</h1><p className="my-4 text-muted">This page is for {role} accounts.</p><Link className="button" href={dashboard(user.role)}>Go to my dashboard</Link></div>;
  return children;
}

export function AuthPage({ signup }) {
  const { update, error: identityError } = useIdentity();
  const config = useResource('/config', false);
  const router = useRouter();
  const [busy, setBusy] = useState('');
  const [role, setRole] = useState('customer');
  const [googleError, setGoogleError] = useState('');
  async function submit(event) {
    event.preventDefault();
    setBusy('email');
    try {
      const body = parameters(event.currentTarget);
      await request(signup ? '/register' : '/auth/sign-in/email', {
        method: 'POST', body: signup ? { ...body, role } : body,
      });
      const user = await update();
      if (!user) throw new Error('The session could not be opened. Check your account status and try again.');
      toast.success(signup ? 'Welcome to PizzaHub!' : 'You’re signed in.');
      router.replace(returnPath() || dashboard(user.role));
    } catch (error) { toast.error(error.message); }
    finally { setBusy(''); }
  }
  async function google() {
    setGoogleError('');
    setBusy('google');
    try {
      const next = returnPath();
      const callbackURL = next || '/dashboard';
      const newUserCallbackURL = signup && role === 'vendor' ? '/onboarding/google?role=vendor' : callbackURL;
      const { url } = await request('/auth/sign-in/social', {
        method: 'POST', body: { provider: 'google', callbackURL: window.location.origin + callbackURL,
          newUserCallbackURL: window.location.origin + newUserCallbackURL,
          errorCallbackURL: window.location.origin + '/sign-in?oauth=failed', disableRedirect: true },
      });
      if (!url) throw new Error('Google sign-in could not be started.');
      window.location.assign(url);
    } catch (error) { toast.error(error.message); setBusy(''); }
  }
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('oauth') !== 'failed') return;
    const code = params.get('error')?.toLowerCase();
    setGoogleError(Object.hasOwn(googleErrors, code) ? googleErrors[code] : 'Google sign-in could not be completed. Try again from this page.');
  }, []);
  return <div className="container content">
    <div className="auth-layout">
      <aside className="auth-art"><Pizza size={40} /><p>Good things<br />come in slices.</p></aside>
      <section className="panel auth-panel">
        <p className="eyebrow">{signup ? 'Join PizzaHub' : 'Welcome back'}</p>
        <h1>{signup ? 'Create an account' : 'Sign in'}</h1>
        {googleError && <p className="mt-4 text-brand" role="alert">{googleError}</p>}
        {identityError?.status === 403 && <p className="mt-4 text-muted">{identityError.message}</p>}
        <form className="form-stack mt-6" onSubmit={submit}>
          {signup && <label>Full name<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label>}
          <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Password<input type="password" name="password" autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 6 : undefined} maxLength={128} pattern={signup ? '(?=.*[a-z])(?=.*[A-Z]).{6,128}' : undefined} />{signup && <small>At least 6 characters, with uppercase and lowercase letters.</small>}</label>
          {signup && <>
            <label>Profile image URL <span className="text-muted">(optional)</span><input type="url" name="image" placeholder="https://" /></label>
            <label>Account role<select value={role} onChange={event => setRole(event.target.value)}><option value="customer">Customer</option><option value="vendor">Vendor (restaurant owner)</option></select></label>
          </>}
          <Button type="submit" disabled={!!busy}>{busy === 'email' ? 'Please wait…' : signup ? 'Create my account' : 'Sign in'} <ArrowRight size={17} /></Button>
        </form>
        {config.data?.google && <Button variant="outline" className="mt-3 w-full" disabled={!!busy} onClick={google}>{busy === 'google' ? 'Connecting…' : 'Continue with Google'}</Button>}
        <p className="mt-5 text-muted">{signup ? 'Already registered? ' : 'New to PizzaHub? '}<Link className="text-link" href={signup ? '/sign-in' : '/sign-up'}>{signup ? 'Sign in' : 'Create an account'}</Link></p>
      </section>
    </div>
  </div>;
}

export function GoogleOnboarding() {
  const router = useRouter();
  const { user, update } = useIdentity();
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    const role = new URLSearchParams(window.location.search).get('role') === 'vendor' ? 'vendor' : 'customer';
    try {
      await api('/onboarding/google', { method: 'POST', body: { role } });
      const updated = await update();
      toast.success('You’re signed in with Google.');
      router.replace(dashboard(updated?.role || user.role));
    } catch (error) {
      if (error.status === 409 || user.role === 'admin') router.replace(dashboard(user.role));
      else toast.error(error.message);
    } finally { setBusy(false); }
  }
  return <div className="container content text-center"><h1>Welcome to PizzaHub</h1><Button className="mt-6" onClick={go} disabled={busy}>{busy ? 'Setting up…' : 'Continue to dashboard'}</Button></div>;
}

export function Profile() {
  const { user, update } = useIdentity();
  const [busy, setBusy] = useState(false);
  async function save(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await api('/profile', { method: 'PATCH', body: parameters(event.currentTarget) });
      await update();
      toast.success('Profile updated.');
    } catch (error) { toast.error(error.message); }
    finally { setBusy(false); }
  }
  return <section className="panel max-w-2xl">
    <div className="mb-6 flex items-center gap-4"><Avatar user={user} /><div><h2>Profile settings</h2><p className="text-muted">{user.email} · {user.role}</p></div></div>
    <form className="form-stack" onSubmit={save}>
      <label>Full name<input name="name" defaultValue={user.name} minLength={2} maxLength={80} required /></label>
      <label>Profile image URL<input name="image" type="url" defaultValue={user.image || ''} placeholder="https://" /></label>
      <label>Phone<input name="phone" type="tel" maxLength={30} defaultValue={user.phone || ''} /></label>
      {user.role === 'vendor' && <>
        <label>Restaurant name<input name="businessName" maxLength={100} defaultValue={user.businessName || ''} /></label>
        <label>Restaurant area or city<input name="businessLocation" maxLength={100} defaultValue={user.businessLocation || ''} /></label>
        <label>About the restaurant<textarea name="businessDescription" maxLength={600} defaultValue={user.businessDescription || ''} /></label>
      </>}
      <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</Button>
    </form>
  </section>;
}

export function Payment({ success }) {
  const [attempt, setAttempt] = useState(0);
  const { user, update } = useIdentity();
  const active = user.subscriptionPlan === 'premium';
  useEffect(() => {
    if (!success || active || attempt >= 12) return;
    const handle = setTimeout(async () => { await update(); setAttempt(value => value + 1); }, 2500);
    return () => clearTimeout(handle);
  }, [success, active, attempt]);
  return <div className="container content"><section className="panel mx-auto max-w-xl text-center">
    {success ? <BadgeCheck className="mx-auto mb-4 text-brand" size={48} /> : <CircleX className="mx-auto mb-4 text-brand" size={48} />}
    <h1>{!success ? 'Checkout cancelled' : active ? 'Premium is active' : 'Confirming your payment'}</h1>
    <p className="my-5 text-muted">{!success ? 'You can return to your subscription page whenever you’re ready.' : active ? 'Your current billing period runs through ' + date(user.subscriptionExpiresAt) + '.' : 'Waiting for payment confirmation from Stripe.'}</p>
    {success && !active && attempt < 12 && <Loading label="Checking subscription status…" />}
    {success && !active && attempt >= 12 && <Button className="mb-5" variant="outline" onClick={() => { update(); setAttempt(0); }}>Check again</Button>}
    <Link className="button" href="/dashboard/vendor/subscription">Subscription settings</Link>
  </section></div>;
}
