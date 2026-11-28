'use client';
import Link from 'next/link';
import { Button } from '../components/ui/button';
export default function PageError({ reset }) {
  return <div className="container content text-center" role="alert">
    <h1>Something went wrong</h1>
    <p className="my-5 text-muted">Try the page again or return home.</p>
    <div className="flex justify-center gap-3">
      <Button onClick={reset}>Try again</Button><Link className="button button-outline" href="/">Home</Link>
    </div>
  </div>;
}
