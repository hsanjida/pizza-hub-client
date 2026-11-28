import Link from 'next/link';
export default function NotFound() {
  return <main className="container content text-center">
    <p className="eyebrow">404</p><h1>That slice is missing.</h1>
    <p className="my-5 text-muted">We couldn’t find the page you requested.</p>
    <Link className="button" href="/menu">Browse the menu</Link>
  </main>;
}
