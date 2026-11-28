import { notFound } from 'next/navigation';
import { Storefront } from '../../components/storefront';
import { AuthPage, RequireUser, Profile, Payment, GoogleOnboarding } from '../../components/auth';
import { Dashboard } from '../../components/dashboard';

const sections = {
  customer: ['overview', 'orders', 'favorites', 'profile'],
  vendor: ['overview', 'menu', 'add', 'orders', 'subscription', 'profile'],
  admin: ['overview', 'users', 'menu', 'transactions', 'profile'],
};
const objectId = /^[a-f0-9]{24}$/i;

export default async function Page({ params }) {
  const { path = [] } = await params;
  const [root, sub, section = 'overview', record] = path;
  if (!root) return <Storefront view="home" />;
  if (root === 'menu' && !sub) return <Storefront view="menu" />;
  if (root === 'menu' && path.length === 2) {
    return <RequireUser>{objectId.test(sub) ? <Storefront view="item" id={sub} /> : <div className="container content"><h1>Menu item not found</h1></div>}</RequireUser>;
  }
  if (root === 'restaurants' && path.length === 2 && objectId.test(sub)) return <RequireUser><Storefront view="restaurant" id={sub} /></RequireUser>;
  if (['sign-in', 'sign-up'].includes(root) && !sub) return <AuthPage signup={root === 'sign-up'} />;
  if (root === 'profile' && !sub) return <RequireUser><div className="container content"><Profile /></div></RequireUser>;
  if (root === 'onboarding' && sub === 'google' && path.length === 2) return <RequireUser><GoogleOnboarding /></RequireUser>;
  if (root === 'payment' && ['success', 'cancel'].includes(sub) && path.length === 2) return <RequireUser role="vendor"><Payment success={sub === 'success'} /></RequireUser>;
  if (root === 'dashboard' && !sub) return <RequireUser redirectRole />;
  if (root === 'dashboard' && sections[sub]?.includes(section) &&
    (path.length <= 3 || (path.length === 4 && objectId.test(record) && (section === 'orders' || (section === 'menu' && sub === 'vendor'))))) {
    return <RequireUser role={sub}><Dashboard role={sub} section={section} id={record} /></RequireUser>;
  }
  notFound();
}
