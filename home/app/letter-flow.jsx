'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { letterTemplates } from './catalogue';
import { Icon } from './icons';
import { createLetterFile } from './letter-download';

const storageKey = 'lovetheory-demo-v1';
const storageEvent = 'lovetheory-demo-change';
const emptyState = { cart: null, draft: null, orders: [] };
let memoryState = '';

function subscribe(listener) {
  window.addEventListener('storage', listener);
  window.addEventListener(storageEvent, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(storageEvent, listener);
  };
}

function read() {
  try { return localStorage.getItem(storageKey) || memoryState; }
  catch { return memoryState; }
}

function decode(raw) {
  if (!raw) return emptyState;
  try {
    const value = JSON.parse(raw);
    return value && Array.isArray(value.orders) ? value : emptyState;
  } catch {
    return emptyState;
  }
}

function useDemo() {
  const raw = useSyncExternalStore(subscribe, read, () => '');
  return decode(raw);
}

function save(update) {
  memoryState = JSON.stringify(update(decode(read())));
  try { localStorage.setItem(storageKey, memoryState); }
  catch { /* In-memory storage keeps the current tab usable. */ }
  window.dispatchEvent(new Event(storageEvent));
}

function findTemplate(id) {
  return letterTemplates.find((letter) => letter.id === id);
}

function readLetterFields(form) {
  const fields = new FormData(form);
  return {
    recipient: fields.get('recipient') ?? '',
    message: fields.get('message') ?? '',
    sender: fields.get('sender') ?? '',
  };
}

export function LetterArtwork({ recipient, message, sender, theme = 'romance', style = 'classic' }) {
  return (
    <article className={'letter-artwork letter-theme-' + theme + ' letter-style-' + style} aria-label="DEAR YOU letter">
      <span className="letter-seal" aria-hidden="true"><Icon name="heart" /></span>
      <h2>Dear {recipient},</h2>
      <p>{message}</p>
      <div className="letter-signature">{sender}</div>
    </article>
  );
}

export function SelectLetter({ id }) {
  const router = useRouter();
  return (
    <button className="button button-primary" type="button" onClick={() => {
      save((state) => ({ ...state, cart: id }));
      router.push('/cart/');
    }}>
      Try this design
    </button>
  );
}

export function CartContents() {
  const { cart } = useDemo();
  const template = findTemplate(cart);
  if (!template) return <EmptyState title="Your cart is empty" label="Browse letter designs" path="/experiences/dear-you/" />;

  return (
    <section className="feature-panel">
      <p className="caption">DEAR YOU</p>
      <h2>{template.title}</h2>
      <p>One personalised digital letter. This is a sample order.</p>
      <div className="actions">
        <Link className="button button-primary" href="/checkout/" prefetch={false}>Continue to checkout</Link>
        <button className="text-link" type="button" onClick={() => save((state) => ({ ...state, cart: null }))}>Remove letter</button>
      </div>
    </section>
  );
}

export function CheckoutContents() {
  const { cart } = useDemo();
  const router = useRouter();
  const template = findTemplate(cart);
  if (!template) return <EmptyState title="There’s no letter to check out" label="Browse letter designs" path="/experiences/dear-you/" />;

  function complete() {
    const id = globalThis.crypto?.randomUUID?.() ?? 'example-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    save((state) => state.cart === template.id ? ({
      cart: null,
      draft: id,
      orders: [{ id, template: template.id, letter: null, time: new Date().toISOString() }, ...state.orders],
    }) : state);
    router.push('/personalise/');
  }

  return (
    <section className="feature-panel">
      <p className="caption">Guest checkout preview</p>
      <h2>{template.title}</h2>
      <p>Try the order flow without entering payment or contact details. Your example order stays in this browser.</p>
      <div className="actions">
        <button className="button button-primary" type="button" onClick={complete}>Place demo order</button>
        <Link className="text-link" href="/cart/" prefetch={false}>Back to cart</Link>
      </div>
    </section>
  );
}

export function PersonalisationForm() {
  const { draft, orders } = useDemo();
  const [status, setStatus] = useState('');
  const router = useRouter();
  const order = orders.find(({ id, letter }) => id === draft && !letter);
  if (!order) return <EmptyState title="Choose a letter to personalise" label="Open My Experiences" path="/my-experiences/" />;

  function saveDraft(event) {
    const draftLetter = readLetterFields(event.currentTarget.form);
    save((state) => ({
      ...state,
      orders: state.orders.map((entry) => entry.id === order.id && !entry.letter ? { ...entry, draftLetter } : entry),
    }));
    setStatus('Draft saved in this browser. You can resume it from My Experiences.');
  }

  function finish(event) {
    event.preventDefault();
    const fields = readLetterFields(event.currentTarget);
    const letter = Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value.trim()]));
    if (!letter.recipient || !letter.message || !letter.sender) {
      const empty = Object.entries(letter).find(([, value]) => !value);
      const field = event.currentTarget.elements.namedItem(empty[0]);
      field.setCustomValidity('Add some text before continuing.');
      field.reportValidity();
      return;
    }
    save((state) => ({
      ...state,
      draft: null,
      orders: state.orders.map((entry) => {
        if (entry.id !== order.id || entry.letter) return entry;
        const { draftLetter, ...completeOrder } = entry;
        return { ...completeOrder, letter };
      }),
    }));
    router.push('/my-experiences/letter/?id=' + order.id);
  }

  return (
    <form className="feature-panel letter-form" key={order.id} onSubmit={finish} onInput={(event) => {
      event.target.setCustomValidity('');
      setStatus('');
    }}>
      <h2>{findTemplate(order.template)?.title}</h2>
      <label className="field">Recipient<input name="recipient" defaultValue={order.draftLetter?.recipient} maxLength={70} required /></label>
      <label className="field">Your message<textarea name="message" defaultValue={order.draftLetter?.message} maxLength={1500} rows={7} required /></label>
      <label className="field">Sign your letter<input name="sender" defaultValue={order.draftLetter?.sender} maxLength={80} required /></label>
      <div className="actions">
        <button className="button button-primary" type="submit">Save my letter</button>
        <button className="text-link" type="button" onClick={saveDraft}>Save draft</button>
      </div>
      <p className="draft-status" role="status">{status}</p>
    </form>
  );
}

function EmptyState({ title, label, path }) {
  return (
    <section className="feature-panel">
      <h2>{title}</h2>
      <Link className="button button-primary" href={path} prefetch={false}>{label}</Link>
    </section>
  );
}

export function LibraryContents({ ordersOnly = false }) {
  const { orders } = useDemo();
  const router = useRouter();
  if (!orders.length) return <EmptyState title={ordersOnly ? 'No example orders yet' : 'No saved experiences yet'} label="Browse letter designs" path="/experiences/dear-you/" />;

  return (
    <div className="route-list">
      {orders.map((order) => (
        <div className="library-row" key={order.id}>
          <div><h2>{findTemplate(order.template)?.title ?? 'DEAR YOU'}</h2><p>{order.letter ? 'Letter ready' : order.draftLetter ? 'Draft saved' : 'Ready to personalise'}</p></div>
          {order.letter ? (
            <Link className="text-link" href={'/my-experiences/letter/?id=' + order.id} prefetch={false}>Open letter</Link>
          ) : (
            <button className="text-link" type="button" onClick={() => {
              save((state) => ({ ...state, draft: order.id }));
              router.push('/personalise/');
            }}>Personalise</button>
          )}
        </div>
      ))}
    </div>
  );
}

export function SavedLetter() {
  const { orders } = useDemo();
  const id = useSearchParams().get('id');
  const order = orders.find((entry) => entry.id === id && entry.letter);
  if (!order) return <EmptyState title="This letter isn’t saved here" label="Open My Experiences" path="/my-experiences/" />;

  const template = findTemplate(order.template);
  const { recipient, message, sender } = order.letter;

  function download() {
    const url = URL.createObjectURL(createLetterFile(order.letter, template?.title ?? 'Your letter'));
    const link = document.createElement('a');
    link.href = url;
    link.download = (template?.id ?? 'dear-you') + '.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  return (
    <>
      <LetterArtwork recipient={recipient} message={message} sender={sender} theme={template?.category} style={template?.style} />
      <div className="actions page-actions">
        <button className="button button-primary" type="button" onClick={download}>Download letter</button>
        <Link className="text-link" href="/my-experiences/" prefetch={false}>Back to My Experiences</Link>
      </div>
    </>
  );
}
