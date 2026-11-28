'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BadgeCheck, ChartNoAxesColumn, ChefHat, ClipboardList, CreditCard, Heart, LayoutDashboard, ListChecks, Plus, Settings, Users } from 'lucide-react';
import { toast } from 'sonner';
import { api, categories, dashboard, date, money, useResource } from './data';
import { Avatar, ErrorState, Loading, useIdentity } from './shell';
import { Badge, CardGrid } from './storefront';
import { Profile } from './auth';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';

const labels = {
  overview: ['Overview', LayoutDashboard], orders: ['My orders', ClipboardList],
  favorites: ['Favorites', Heart], profile: ['Profile settings', Settings], menu: ['My menu items', ChefHat],
  add: ['Add menu item', Plus], subscription: ['Subscription', CreditCard],
  users: ['Manage users', Users], transactions: ['Transactions', CreditCard],
};
const navigation = {
  customer: ['overview', 'orders', 'favorites', 'profile'],
  vendor: ['overview', 'menu', 'add', 'orders', 'subscription', 'profile'],
  admin: ['overview', 'users', 'menu', 'transactions', 'profile'],
};

function title(role, section) {
  if (role === 'vendor' && section === 'orders') return 'Customer orders';
  if (role === 'admin' && section === 'menu') return 'Manage menu items';
  return labels[section][0];
}

function Result({ resource, children, empty = 'There’s nothing here yet.' }) {
  if (resource.loading) return <Loading label="Loading dashboard data…" />;
  if (resource.error) return <ErrorState error={resource.error} retry={resource.refresh} />;
  if (Array.isArray(resource.data) && !resource.data.length) return <div className="state">{empty}</div>;
  return children(resource.data);
}

function Action({ path, method = 'PATCH', body, onSuccess, children, confirm, variant = 'outline' }) {
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  async function run() {
    setBusy(true);
    try {
      const data = await api(path, { method, body });
      setOpen(false);
      toast.success(data.emailSent === false ? 'Order updated. The email could not be sent.' : 'Changes saved.');
      onSuccess?.();
    } catch (error) { toast.error(error.message); }
    finally { setBusy(false); }
  }
  if (!confirm) return <Button size="small" variant={variant} onClick={run} disabled={busy}>{busy ? 'Working…' : children}</Button>;
  return <Modal open={open} onOpenChange={setOpen} trigger={<Button size="small" variant={variant}>{children}</Button>}
    title={children} description={confirm}>
    <Button variant="danger" disabled={busy} onClick={run}>{busy ? 'Working…' : 'Confirm'}</Button>
  </Modal>;
}

function Overview({ role }) {
  const resource = useResource('/overview');
  const { user } = useIdentity();
  return <Result resource={resource}>{data => {
    const stats = Object.entries(data);
    const max = Math.max(1, ...Object.values(data));
    return <>
      <div className="stat-grid">{stats.map(([label, value]) => <article className="panel stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}
        {role === 'vendor' && <article className="panel stat"><span>Current subscription</span><Link className="text-link capitalize text-3xl font-black" href="/dashboard/vendor/subscription">{user.subscriptionPlan}</Link></article>}
      </div>
      <section className="panel mt-6">
        <h2 className="flex items-center gap-3"><ChartNoAxesColumn size={23} /> {role === 'customer' ? 'Order activity' : 'Platform activity'}</h2>
        <div className="chart">{stats.map(([label, value]) => <div key={label}><span>{label}</span><div className="chart-track"><div style={{ width: (value / max * 100) + '%' }} /></div><strong>{value}</strong></div>)}</div>
      </section>
    </>;
  }}</Result>;
}

function Table({ headings, children }) {
  return <div className="table-wrap"><table><thead><tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead><tbody>{children}</tbody></table></div>;
}
function filterParams(filters) {
  return new URLSearchParams(Object.entries(filters).filter(([, value]) => value)).toString();
}
function FilterBar({ type, setFilters }) {
  return <form className="panel filter-bar mb-5" onSubmit={event => { event.preventDefault(); setFilters(Object.fromEntries(new FormData(event.currentTarget))); }} onReset={() => setFilters({})}>
    <label>{type === 'users' ? 'Name or email' : 'Item name'}<input name="q" placeholder="Search…" maxLength={100} /></label>
    {type === 'users' ? <label>Role<select name="role"><option value="">All roles</option>{['customer', 'vendor', 'admin'].map(value => <option key={value}>{value}</option>)}</select></label> : <>
      <label>Status<select name="status"><option value="">All statuses</option>{['pending', 'approved', 'rejected', 'inactive'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Category<select name="category"><option value="">All categories</option>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
    </>}
    <Button type="submit">Apply filters</Button><Button type="reset" variant="outline">Reset</Button>
  </form>;
}

function MenuManager({ admin = false }) {
  const [filters, setFilters] = useState({});
  const endpoint = admin ? '/admin/menu' : '/vendor/menu';
  const resource = useResource(endpoint + '?' + filterParams(filters));
  return <>
    {admin ? <FilterBar type="menu" setFilters={setFilters} /> : <Link className="button mb-5" href="/dashboard/vendor/add"><Plus size={17} /> Add menu item</Link>}
    <Result resource={resource} empty="No menu items match.">{records => <Table headings={['Item', 'Location', 'Price', 'Status', 'Actions']}>
      {records.map(item => {
        const path = endpoint + '/' + item._id;
        return <tr key={item._id}>
          <td><div className="table-item"><img src={item.images[0]} alt="" /><div><strong>{item.itemName}</strong><small>{admin ? item.vendor?.name || 'Vendor unavailable' : item.category}</small></div></div></td>
          <td>{item.location}</td><td>{money(item.price)}</td><td><Badge value={item.status} /></td>
          <td><div className="table-actions">
            {admin ? <>
              <Modal trigger={<Button variant="outline" size="small">Review</Button>} title={item.itemName} description={item.category + ' · ' + item.location}>
                <img className="mb-4 max-h-64 w-full rounded-xl object-cover" src={item.images[0]} alt={item.itemName} /><p className="break-words">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{['approved', 'rejected', 'pending', ...(item.status === 'approved' ? ['inactive'] : [])].filter(value => value !== item.status).map(value =>
                  <Action key={value} path={path} body={{ status: value }} onSuccess={resource.refresh}>Set {value}</Action>
                )}</div>
              </Modal>
            </> : <>
              <Link className="button button-outline button-small" href={path.replace('/vendor/', '/dashboard/vendor/')}>View / edit</Link>
              {['approved', 'inactive'].includes(item.status) && <Action path={path} body={{ action: item.status === 'approved' ? 'deactivate' : 'activate' }} onSuccess={resource.refresh}>{item.status === 'approved' ? 'Deactivate' : 'Activate'}</Action>}
            </>}
            <Action path={path} method="DELETE" variant="danger" confirm={'Remove ' + item.itemName + ' from the menu? Existing order records will remain available.'} onSuccess={resource.refresh}>Delete</Action>
          </div></td>
        </tr>;
      })}
    </Table>}</Result>
  </>;
}

function EditMenu({ id }) {
  const resource = useResource(id ? '/vendor/menu' : null);
  if (!id) return <MenuForm />;
  return <Result resource={resource}>{records => {
    const item = records.find(record => record._id === id);
    return item ? <MenuForm key={id} item={item} /> : <div className="state" role="alert">Menu item not found.</div>;
  }}</Result>;
}

function MenuForm({ item }) {
  const router = useRouter();
  const [images, setImages] = useState(item?.images || []);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  async function upload(event) {
    const input = event.currentTarget;
    const files = Array.from(input.files).slice(0, 5 - images.length);
    setUploading(true);
    try {
      for (const file of files) {
        if (file.size > 3 * 1024 * 1024) throw new Error('Choose an image under 3 MB.');
        const body = new FormData();
        body.set('image', file);
        const data = await api('/uploads/menu', { method: 'POST', body });
        setImages(values => [...values, data.url]);
      }
      toast.success('Images uploaded.');
    } catch (error) { toast.error(error.message); }
    finally { input.value = ''; setUploading(false); }
  }
  async function save(event) {
    event.preventDefault();
    if (!images.length) return toast.error('Upload at least one item image.');
    setBusy(true);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    try {
      await api('/vendor/menu' + (item ? '/' + item._id : ''), { method: item ? 'PATCH' : 'POST', body: { ...values, price: Number(values.price), images } });
      toast.success('Item submitted for review.');
      router.push('/dashboard/vendor/menu');
    } catch (error) { toast.error(error.message); setBusy(false); }
  }
  return <section className="panel max-w-3xl">
    {item && <div className="mb-5 flex items-center gap-3"><h2>{item.itemName}</h2><Badge value={item.status} /></div>}
    <p className="mb-5 text-muted">New and edited items go through admin review before appearing on the public menu.</p>
    <form className="form-stack" onSubmit={save}>
      <label>Item name<input name="itemName" minLength={2} maxLength={90} defaultValue={item?.itemName} required /></label>
      <label>Category<select name="category" defaultValue={item?.category || ''} required><option value="" disabled>Choose a category</option>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Description<textarea name="description" minLength={10} maxLength={1600} defaultValue={item?.description} required /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label>Price in BDT<input type="number" name="price" min="0.01" max="100000" step="0.01" defaultValue={item?.price} required /></label>
        <label>Area or city<input name="location" minLength={2} maxLength={100} defaultValue={item?.location} required /></label></div>
      <label>Menu images<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={busy || uploading || images.length >= 5} multiple onChange={upload} />
        <small>{uploading ? 'Uploading to ImgBB…' : 'Add 1–5 photos, up to 3 MB each.'}</small></label>
      {images.length > 0 && <div className="flex flex-wrap gap-3">{images.map((image, index) => <div key={image + index}><img className="h-20 w-24 rounded-xl object-cover" src={image} alt={'Item preview ' + (index + 1)} /><button type="button" className="text-link mt-1 text-sm" onClick={() => setImages(images.filter((_, i) => index !== i))}>Remove</button></div>)}</div>}
      <Button type="submit" disabled={busy || uploading}>{busy ? 'Submitting…' : 'Submit for review'}</Button>
    </form>
  </section>;
}

function OrderActions({ order, role, refresh }) {
  if (order.status !== 'pending') return null;
  const path = '/orders/' + order._id;
  return <div className="table-actions">
    {role === 'vendor' ? <>
      <Action path={path} body={{ status: 'accepted' }} onSuccess={refresh}>Accept</Action>
      <Action path={path} body={{ status: 'rejected' }} confirm="Reject this delivery request?" onSuccess={refresh} variant="danger">Reject</Action>
    </> : <Action path={path} body={{ status: 'cancelled' }} confirm="Cancel this delivery request?" onSuccess={refresh} variant="danger">Cancel order</Action>}
  </div>;
}

function Orders({ role, id }) {
  const resource = useResource(id ? '/orders/detail/' + id : '/orders');
  const path = dashboard(role) + '/orders';
  return <Result resource={resource} empty="No orders yet.">{data => id ? <section className="panel max-w-3xl">
    <Link className="text-link mb-5 inline-flex items-center gap-2" href={path}><ArrowLeft size={16} /> All orders</Link>
    <div className="table-item"><img src={data.item.image} alt="" /><div><h2>{data.item.name}</h2><p>{money(data.item.price)} · {data.vendor.name}</p></div></div>
    <dl className="detail-list my-6">
      {Object.entries({ Status: <Badge value={data.status} />, 'Requested on': date(data.createdAt), 'Delivery date': date(data.deliveryDate), Address: data.deliveryAddress, Instructions: data.message || 'None', ...(role === 'vendor' ? { Customer: data.customer.name + ' · ' + data.customer.email } : {}) }).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <OrderActions order={data} role={role} refresh={resource.refresh} />
    <h3 className="mt-8 flex items-center gap-2"><ListChecks size={20} /> Order timeline</h3>
    <ol className="timeline">{(data.timeline || [{ status: data.status, at: data.createdAt }]).map(entry => <li key={entry.status}><Badge value={entry.status} /><span>{date(entry.at)}</span></li>)}</ol>
  </section> : <Table headings={['Item', role === 'vendor' ? 'Customer' : 'Restaurant', 'Delivery', 'Requested', 'Status', 'Actions']}>
    {data.map(order => <tr key={order._id}>
      <td><div className="table-item"><img src={order.item.image} alt="" /><strong>{order.item.name}</strong></div></td>
      <td>{role === 'vendor' ? <>{order.customer.name}<small>{order.customer.email}</small></> : <>{order.vendor.name}<small>{order.vendor.location}</small></>}</td>
      <td>{date(order.deliveryDate)}<small className="max-w-48 break-words">{order.deliveryAddress}</small>{role === 'vendor' && order.message && <small className="max-w-48 break-words">{order.message}</small>}</td>
      <td>{date(order.createdAt)}</td><td><Badge value={order.status} /></td>
      <td><div className="table-actions"><Link className="button button-outline button-small" href={path + '/' + order._id}>Details</Link><OrderActions order={order} role={role} refresh={resource.refresh} /></div></td>
    </tr>)}
  </Table>}</Result>;
}

function AdminUsers() {
  const [filters, setFilters] = useState({});
  const resource = useResource('/admin/users?' + filterParams(filters));
  return <><FilterBar type="users" setFilters={setFilters} />
    <Result resource={resource} empty="No users match.">{users => <Table headings={['User', 'Role', 'Status', 'Actions']}>
      {users.map(user => <tr key={user.id}>
        <td><div className="flex items-center gap-3"><Avatar user={user} /><div><strong>{user.name}</strong><small>{user.email}</small></div></div></td>
        <td className="capitalize">{user.role}</td><td><Badge value={user.isBlocked ? 'blocked' : 'active'} /></td>
        <td><div className="table-actions">
          <Modal trigger={<Button size="small" variant="outline">Details</Button>} title={user.name} description={user.email}>
            <dl className="detail-list">{Object.entries({ Role: user.role, Phone: user.phone || '—', Restaurant: user.businessName || '—', Location: user.businessLocation || '—', Plan: user.subscriptionPlan }).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </Modal>
          {user.role !== 'admin' && <Action path={'/admin/users/' + user.id} body={{ isBlocked: !user.isBlocked }} onSuccess={resource.refresh}
            confirm={(user.isBlocked ? 'Restore' : 'Suspend') + ' protected access for ' + user.name + '?'} variant={user.isBlocked ? 'outline' : 'danger'}>{user.isBlocked ? 'Unblock' : 'Block'}</Action>}
        </div></td>
      </tr>)}
    </Table>}</Result>
  </>;
}

function Transactions() {
  const resource = useResource('/admin/transactions');
  return <Result resource={resource} empty="No billing transactions yet.">{data => <Table headings={['Vendor', 'Plan', 'Amount', 'Status', 'Transaction date']}>
    {data.map(row => <tr key={row._id}><td><strong>{row.vendor?.businessName || row.vendor?.name || 'Vendor'}</strong><small>{row.vendor?.email}</small></td><td className="capitalize">{row.plan}</td>
      <td>{new Intl.NumberFormat('en', { style: 'currency', currency: row.currency }).format(row.amount / 10 ** new Intl.NumberFormat('en', { style: 'currency', currency: row.currency }).resolvedOptions().maximumFractionDigits)}</td>
      <td><Badge value={row.status} /></td><td>{date(row.createdAt)}</td></tr>)}
  </Table>}</Result>;
}

function Subscription() {
  const { user, update } = useIdentity();
  const [busy, setBusy] = useState('');
  async function redirect(view) {
    setBusy(view);
    try {
      const data = await api('/billing/' + view, { method: 'POST' });
      window.location.assign(data.url);
    } catch (error) { toast.error(error.message); setBusy(''); }
  }
  return <>
    <p className="mb-5 text-muted">Current plan <Badge value={user.subscriptionPlan} /> {user.subscriptionPlan === 'premium' && ' · Paid through ' + date(user.subscriptionExpiresAt)}</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <article className="panel"><h2>Free</h2><ul className="my-4 list-disc space-y-2 pl-5"><li>Up to three active menu items</li><li>Vendor dashboard</li><li>Order management</li></ul></article>
      <article className="panel"><h2 className="flex items-center gap-2"><BadgeCheck className="text-brand" /> Premium</h2><ul className="my-4 list-disc space-y-2 pl-5"><li>Unlimited active items</li><li>Featured menu placement</li><li>Premium vendor badge</li><li>All Free features</li></ul>
        {user.subscriptionPlan !== 'premium' && <Button onClick={() => redirect('checkout')} disabled={!!busy}>{busy === 'checkout' ? 'Opening Stripe…' : 'Upgrade to Premium'}</Button>}</article>
    </div>
    <div className="mt-5 flex flex-wrap gap-3">{user.billingConfigured && <Button variant="outline" onClick={() => redirect('portal')} disabled={!!busy}>{busy === 'portal' ? 'Opening Stripe…' : 'Manage billing'}</Button>}
      <Button variant="ghost" onClick={async () => { setBusy('refresh'); await update(); setBusy(''); }} disabled={!!busy}>{busy === 'refresh' ? 'Refreshing…' : 'Refresh plan'}</Button></div>
  </>;
}

function Favorites() {
  return <CardGrid resource={useResource('/favorites')} empty="You haven’t saved any menu items yet." />;
}

export function Dashboard({ role, section, id }) {
  const { user } = useIdentity();
  const base = dashboard(role);
  const views = {
    overview: <Overview role={role} />, orders: <Orders role={role} id={id} />, favorites: <Favorites />,
    profile: <Profile />, menu: id ? <EditMenu id={id} /> : <MenuManager admin={role === 'admin'} />,
    add: <EditMenu />, subscription: <Subscription />, users: <AdminUsers />, transactions: <Transactions />,
  };
  return <div className="dashboard">
    <aside className="dashboard-sidebar">
      <div className="sidebar-user"><Avatar user={user} /><div><strong>{user.name}</strong><span>{role} dashboard</span></div></div>
      <nav aria-label="Dashboard navigation">{navigation[role].map(tab => {
        const Icon = labels[tab][1];
        return <Link key={tab} href={base + (tab === 'overview' ? '' : '/' + tab)} aria-current={section === tab ? 'page' : undefined}><Icon size={19} /> {title(role, tab)}</Link>;
      })}</nav>
    </aside>
    <div className="dashboard-main"><div className="mb-7"><p className="eyebrow capitalize">{role} dashboard</p><h1>{id ? section === 'orders' ? 'Order details' : 'View or edit item' : title(role, section)}</h1></div>{views[section]}</div>
  </div>;
}

