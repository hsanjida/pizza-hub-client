'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowDown, ArrowRight, ArrowUpRight, Bike, ChefHat, Flame, Heart, MapPin, Pizza, Search, Star, Store, Utensils } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { toast } from 'sonner';
import { api, categories, money, useResource } from './data';
import { ErrorState, Loading, useIdentity } from './shell';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';

const categoryIcons = [Pizza, Utensils, Flame, ChefHat, Store, Star];
const query = (values) => new URLSearchParams(Object.entries(values).filter(([, value]) => value)).toString();
const fade = { initial: { opacity: .84, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.42 } };

export function Badge({ value }) {
  return <span className={'badge badge-' + value}>{value}</span>;
}
export function MenuCard({ item }) {
  return <article className="menu-card">
    <Link href={'/menu/' + item._id} tabIndex={-1} aria-hidden="true" className="menu-photo">
      <img src={item.images[0]} alt="" loading="lazy" />
      {item.vendor?.premium && <span className="premium"><Star size={13} /> Premium</span>}
    </Link>
    <div className="menu-card-content">
      <div className="flex items-start justify-between gap-3">
        <div><p className="eyebrow">{item.category}</p><h3>{item.itemName}</h3></div>
        <strong className="menu-price">{money(item.price)}</strong>
      </div>
      <p className="menu-location"><MapPin size={15} /> {item.vendor?.name} · {item.location}</p>
      <Link className="text-link mt-auto inline-flex items-center gap-2 self-start" href={'/menu/' + item._id}>View details <ArrowUpRight size={16} /></Link>
    </div>
  </article>;
}
export function CardGrid({ resource, limit, empty = 'No menu items found.' }) {
  if (resource.loading) return <Loading label="Loading the menu…" />;
  if (resource.error) return <ErrorState error={resource.error} retry={resource.refresh} />;
  if (!resource.data?.length) return <div className="state">{empty}</div>;
  return <div className="card-grid">{resource.data.slice(0, limit ?? resource.data.length).map(item => <MenuCard key={item._id} item={item} />)}</div>;
}

function Home() {
  const resource = useResource('/menu', false);
  const categoryResource = useResource('/categories', false);
  const list = categoryResource.data || categories;
  return <MotionConfig reducedMotion="user">
    <section className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: .9, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <p className="eyebrow hero-kicker"><MapPin size={15} /> The neighborhood pizza guide · Dhaka</p>
          <h1>Good pizza<br />lives <em>here.</em></h1>
          <p className="hero-description">From bubbling classics to bold new slices, discover Dhaka’s neighborhood pizzerias and get your favorites delivered.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link className="button hero-button" href="/menu">Explore pizza menu <ArrowUpRight size={19} /></Link>
            <a className="hero-anchor" href="#featured"><ArrowDown size={17} /> What’s cooking</a>
          </div>
        </motion.div>
        <div className="hero-visual">
          <div className="hero-image"><img src="/food/hero.jpg" alt="Freshly baked pizza with vegetables, herbs and melted cheese" fetchPriority="high" /></div>
          <div className="hero-stamp"><Flame size={25} /><span>Hot from the<br />oven</span></div>
        </div>
      </div>
    </section>
    <section className="category-strip"><div className="container category-grid">
      {list.map((category, index) => {
        const Icon = categoryIcons[index] || Pizza;
        return <Link key={category} href={'/menu?' + query({ category })}><Icon size={22} strokeWidth={1.65} /><span>{category}</span></Link>;
      })}
    </div></section>
    <motion.section id="featured" className="container content" {...fade}>
      <div className="section-heading"><div><p className="eyebrow">Fresh from local kitchens</p><h2>Featured menu</h2></div>
        <Link className="button button-outline" href="/menu">See full menu <ArrowRight size={17} /></Link></div>
      <CardGrid resource={resource} limit={6} empty="The ovens are warming up. Check back for the first menu items." />
    </motion.section>
    <motion.section className="why-section" {...fade}><div className="container content">
      <p className="eyebrow">Made for pizza people</p><h2>Why choose PizzaHub?</h2>
      <div className="why-grid">
        {[[ChefHat, 'Real local kitchens', 'Discover neighborhood pizzerias and the people behind each pie.'], [Pizza, 'A slice for every taste', 'Browse by craving, from classic margheritas to bright veggie pies.'], [Bike, 'Delivery on your schedule', 'Pick a date that works for you and follow your order from your dashboard.']].map(([Icon, title, copy]) =>
          <article key={title}><Icon size={27} /><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </div></motion.section>
    <motion.section className="container content" {...fade}><div className="section-heading"><div><p className="eyebrow">From browsing to the first bite</p><h2>How PizzaHub works</h2></div></div>
      <ol className="how-grid">{[['Find your slice', 'Explore the menu by flavor, area or price.'], ['Request delivery', 'Choose a delivery date and add your address.'], ['Follow your order', 'See when the kitchen accepts your delivery request.']].map(([title, copy], index) => <li key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
    </motion.section>
  </MotionConfig>;
}

function Browse() {
  const router = useRouter();
  const params = useSearchParams();
  const original = Object.fromEntries(params);
  const [filters, setFilters] = useState(original);
  useEffect(() => setFilters(Object.fromEntries(params)), [params]);
  const resource = useResource('/menu?' + params.toString(), false);
  function submit(event) { event.preventDefault(); router.replace('/menu?' + query(filters), { scroll: false }); }
  function field(event) { setFilters({ ...filters, [event.target.name]: event.target.value }); }
  return <div className="container content">
    <div className="section-heading"><div><p className="eyebrow">Find your next favorite</p><h1>Browse the menu</h1></div></div>
    <form className="panel filter-bar mb-8" onSubmit={submit}>
      <label>Search<input name="q" placeholder="e.g. pepperoni" onChange={field} value={filters.q || ''} maxLength={100} /></label>
      <label>Category<select name="category" onChange={field} value={filters.category || ''}><option value="">All categories</option>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
      <label>Location<input name="location" placeholder="e.g. Banani" onChange={field} value={filters.location || ''} maxLength={100} /></label>
      <label>Sort by<select name="sort" onChange={field} value={filters.sort || ''}><option value="">Featured</option><option value="price-asc">Price low to high</option><option value="price-desc">Price high to low</option></select></label>
      <Button type="submit"><Search size={17} /> Apply</Button>
      <Link className="button button-outline" href="/menu">Clear</Link>
    </form>
    {resource.data && <p className="mb-4 text-sm text-muted">{resource.data.length} {resource.data.length === 1 ? 'result' : 'results'}</p>}
    <CardGrid resource={resource} empty="No matches. Try a different name, category or location." />
  </div>;
}

function Reviews({ kind, id, reviews, refresh }) {
  const { user } = useIdentity();
  const [busy, setBusy] = useState(false);
  const mean = reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : null;
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    try {
      await api('/reviews/' + kind + '/' + id, { method: 'POST', body: { rating: Number(data.get('rating')), comment: data.get('comment') } });
      form.reset();
      refresh();
      toast.success('Review saved.');
    } catch (error) { toast.error(error.message); }
    finally { setBusy(false); }
  }
  return <section className="panel mt-8">
    <h2>{kind === 'item' ? 'Menu item reviews' : 'Restaurant reviews'}</h2>
    {mean ? <p className="my-4 flex items-center gap-2"><Star size={18} className="text-brand" /> {mean} / 5 · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</p> : <p className="my-4 text-muted">No reviews yet.</p>}
    {reviews.map((review, index) => <div key={review.customerId || index} className="border-t border-line py-3"><strong>{review.name} · {review.rating}/5</strong><p className="mt-1 break-words">{review.comment}</p></div>)}
    {user.role === 'customer' && <form className="form-stack mt-5 max-w-lg" onSubmit={submit}>
      <p className="text-muted">Customers with an accepted order can leave or update a review.</p>
      <label>Rating<select name="rating" defaultValue="5">{[5, 4, 3, 2, 1].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Your review<textarea name="comment" required minLength={3} maxLength={500} /></label>
      <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save review'}</Button>
    </form>}
  </section>;
}

function Item({ id }) {
  const { user, update } = useIdentity();
  const router = useRouter();
  const resource = useResource('/menu/' + id);
  const [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  if (resource.loading) return <div className="container content"><Loading label="Loading item details…" /></div>;
  if (resource.error) return <div className="container content"><ErrorState error={resource.error} retry={resource.refresh} /><Link className="text-link" href="/menu">Back to menu</Link></div>;
  const item = resource.data;
  const saved = user.favorites.includes(id);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  async function order(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api('/orders/' + id, { method: 'POST', body: Object.fromEntries(new FormData(event.currentTarget)) });
      setOpen(false);
      toast.success('Order request sent to the restaurant.');
      router.push('/dashboard/customer/orders/' + data.id);
    } catch (error) { toast.error(error.message); }
    finally { setBusy(false); }
  }
  async function favorite() {
    setSaving(true);
    try {
      await api('/favorites/' + id, { method: 'PUT', body: { saved: !saved } });
      await update();
      toast.success(saved ? 'Removed from favorites.' : 'Saved to favorites.');
    } catch (error) { toast.error(error.message); }
    finally { setSaving(false); }
  }
  return <div className="container content">
    <Link className="text-link mb-6 inline-block" href="/menu">← Back to menu</Link>
    <div className="detail-grid">
      <div><img src={item.images[photo] || item.images[0]} className="detail-photo" alt={item.itemName} />
        {item.images.length > 1 && <div className="mt-3 flex flex-wrap gap-2">{item.images.map((image, index) => <button key={image + index} className="photo-select" onClick={() => setPhoto(index)} aria-label={'View photo ' + (index + 1)} aria-pressed={index === photo}><img src={image} alt="" /></button>)}</div>}
      </div>
      <div className="self-center"><p className="eyebrow">{item.category}</p><h1>{item.itemName}</h1>
        <p className="mt-3 text-2xl font-black text-brand">{money(item.price)}</p><p className="my-5 text-lg text-muted">{item.description}</p>
        <p className="flex flex-wrap items-center gap-2"><MapPin size={18} /><Link className="text-link" href={'/restaurants/' + item.vendor.id}>{item.vendor.name}</Link> · {item.location} {item.vendor.premium && <Badge value="premium" />}</p>
        {user.role === 'customer' && <div className="mt-7 flex flex-wrap gap-3">
          <Modal trigger={<Button>Order for delivery <ArrowUpRight size={17} /></Button>} title={'Order ' + item.itemName} description="Choose your delivery day and tell the restaurant where to deliver." open={open} onOpenChange={setOpen}>
            <form className="form-stack" onSubmit={order}>
              <label>Delivery date<input type="date" name="deliveryDate" min={today} required /></label>
              <label>Delivery address<textarea name="deliveryAddress" minLength={8} maxLength={400} required /></label>
              <label>Special instructions<textarea name="message" maxLength={600} /></label>
              <Button type="submit" disabled={busy}>{busy ? 'Sending request…' : 'Send order request'}</Button>
            </form>
          </Modal>
          <Button variant="outline" onClick={favorite} disabled={saving} aria-pressed={saved}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save item'}</Button>
        </div>}
      </div>
    </div>
    <Reviews kind="item" id={id} reviews={item.reviews} refresh={resource.refresh} />
  </div>;
}

function Restaurant({ id }) {
  const resource = useResource('/restaurants/' + id);
  return <div className="container content">
    <Link className="text-link mb-6 inline-block" href="/menu">← Browse menu</Link>
    {resource.loading ? <Loading label="Loading restaurant…" /> : resource.error ? <ErrorState error={resource.error} retry={resource.refresh} /> : <>
      <h1>{resource.data.name}</h1>
      {resource.data.premium && <Badge value="premium" />}
      {resource.data.location && <p className="mt-3 flex items-center gap-2"><MapPin size={18} />{resource.data.location}</p>}
      {resource.data.description && <p className="mt-4 max-w-xl text-muted">{resource.data.description}</p>}
      <Reviews kind="restaurant" id={id} reviews={resource.data.reviews} refresh={resource.refresh} />
    </>}
  </div>;
}

export function Storefront({ view, id }) {
  if (view === 'item') return <Item key={id} id={id} />;
  if (view === 'restaurant') return <Restaurant key={id} id={id} />;
  if (view === 'menu') return <Browse />;
  return <Home />;
}

