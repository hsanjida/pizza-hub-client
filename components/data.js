'use client';
import { useCallback, useEffect, useState } from 'react';

export const categories = ['Classic Pizzas', 'Vegetarian Pizzas', 'Meat Lovers', 'Specialty / Gourmet', 'Sides & Appetizers', 'Beverages & Desserts'];
export const money = (value) => '৳' + Number(value ?? 0).toLocaleString('en-BD');
export const date = (value) => value ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'Asia/Dhaka' }).format(new Date(value)) : '—';
export const dashboard = (role) => '/dashboard/' + role;
let access;
let issuing;
let generation = 0;

export function forgetToken() {
  generation++;
  access = undefined;
  issuing = undefined;
}

export async function session(force = false) {
  if (force) forgetToken();
  if (access) return access;
  if (!issuing) {
    const current = generation;
    issuing = request('/session/token').then(data => {
      if (current === generation) access = data;
      return data;
    }).finally(() => { if (current === generation) issuing = undefined; });
  }
  return issuing;
}

export async function request(path, { method = 'GET', body, token, signal } = {}) {
  const multipart = body instanceof FormData;
  const response = await fetch('/api' + path, {
    method, signal, credentials: 'same-origin', cache: 'no-store',
    headers: { ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(body && !multipart ? { 'Content-Type': 'application/json' } : {}) },
    body: multipart ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(payload.message || 'The service could not complete this request.'), { status: response.status });
  return payload;
}

export async function api(path, options) {
  let current = await session();
  try {
    return await request(path, { ...options, token: current.token });
  } catch (error) {
    if (error.status !== 401) throw error;
    current = await session(true);
    return request(path, { ...options, token: current.token });
  }
}

export function useResource(path, authenticated = true) {
  const [result, setResult] = useState({ loading: true });
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision(value => value + 1), []);
  useEffect(() => {
    if (!path) return;
    let current = true;
    const controller = new AbortController();
    setResult({ loading: true });
    (authenticated ? api : request)(path, { signal: controller.signal }).then(
      data => { if (current) setResult({ data }); },
      error => { if (current) setResult({ error }); },
    );
    return () => { current = false; controller.abort(); };
  }, [path, authenticated, revision]);
  return { ...result, refresh };
}
