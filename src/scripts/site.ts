// Site behaviour. Everything here is an enhancement: links, the form and all content work without it.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mega menu (desktop) / drawer (phones and tablets) ---------- */
function initMenu() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const mega = document.querySelector<HTMLElement>('[data-mega]');
  if (!header || !mega) return;
  const openers = [...header.querySelectorAll<HTMLAnchorElement>('[data-mega-open]')];
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  let openBy: HTMLElement | null = null;

  const setHeaderHeight = () => header.style.setProperty('--hdr', `${header.getBoundingClientRect().bottom}px`);

  function open(by: HTMLElement) {
    setHeaderHeight();
    mega!.classList.add('open');
    openBy = by;
    [...openers, toggle].forEach((el) => el?.setAttribute('aria-expanded', String(el === by)));
    const col = by.dataset.megaOpen;
    mega!.querySelectorAll<HTMLElement>('.mega-col').forEach((c) => c.classList.toggle('hl', c.dataset.col === col));
    if (by === toggle) document.body.style.overflow = 'hidden';
  }
  function close(focusBack = false) {
    mega!.classList.remove('open');
    [...openers, toggle].forEach((el) => el?.setAttribute('aria-expanded', 'false'));
    document.body.style.overflow = '';
    if (focusBack) openBy?.focus();
    openBy = null;
  }

  openers.forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (openBy === a) close(); else open(a);
    }),
  );
  toggle?.addEventListener('click', () => (openBy === toggle ? close() : open(toggle)));
  mega.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openBy) close(true); });
  document.addEventListener('click', (e) => {
    if (openBy && !header.contains(e.target as Node)) close();
  });
  // Clicking the dimmed backdrop of the drawer closes it.
  mega.addEventListener('click', (e) => { if (e.target === mega) close(); });
}

/* ---------- Departures board: cycles the "boarding" row and re-flips its letters ---------- */
function initBoard() {
  const board = document.querySelector<HTMLElement>('[data-board]');
  if (!board) return;
  const rows = [...board.querySelectorAll<HTMLAnchorElement>('.board-row')];
  if (!rows.length) return;
  let active = 0;
  let paused = false;

  const flip = (row: HTMLElement) => {
    if (reduceMotion) return;
    row.querySelectorAll<HTMLElement>('.flap').forEach((f, i) => {
      f.classList.remove('flip');
      void f.offsetWidth; // restart the animation
      f.style.animationDelay = `${i * 40}ms`;
      f.classList.add('flip');
    });
  };
  const setActive = (i: number) => {
    rows.forEach((r, j) => {
      const on = i === j;
      r.classList.toggle('on', on);
      const status = r.querySelector<HTMLElement>('.board-status');
      if (status) status.textContent = on ? 'BOARDING' : status.dataset.idle ?? '';
    });
    flip(rows[i]);
    active = i;
  };

  // First load: flip every row in, top to bottom.
  if (!reduceMotion) rows.forEach((r, i) => setTimeout(() => flip(r), i * 90));

  // Hover or focus on a row makes it the boarding row; leaving resumes the cycle.
  rows.forEach((r, i) => {
    r.addEventListener('mouseenter', () => { paused = true; if (active !== i) setActive(i); });
    r.addEventListener('focus', () => { paused = true; if (active !== i) setActive(i); });
    r.addEventListener('mouseleave', () => { paused = false; });
    r.addEventListener('blur', () => { paused = false; });
  });

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(board);
  setInterval(() => {
    if (paused || !visible || document.hidden) return;
    setActive((active + 1) % rows.length);
  }, 2400);
}

/* ---------- Reveal on scroll ---------- */
// Inner pages: list items rise in as they scroll into view, staggered within each row.
const AUTO_REVEAL = '.tgrid > li, .itin > li, .offer-list > li, .steps > li, .dgrid > li, .photo-strip > li, .people > li, .contact-grid > li, .svc-index > li, .tour-gallery > li, .gwall > li, .wall > li';

function initReveal() {
  document.querySelectorAll<HTMLElement>(AUTO_REVEAL).forEach((el) => {
    const i = Array.prototype.indexOf.call(el.parentElement!.children, el);
    el.classList.add('reveal');
    el.style.setProperty('--d', `${(i % 4) * 70}ms`);
  });
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
  // Safety net: never leave content hidden.
  setTimeout(() => els.forEach((el) => el.classList.add('in')), 4000);
}

/* ---------- Enquiry: each service shows its own questions (src/data/enquiry.ts) ---------- */
type Rule =
  | { rule: 'sumMin'; fields: string[]; min: number; target: string; message: string }
  | { rule: 'lte'; a: string; b: string; target: string; message: string }
  | { rule: 'requiredIf'; field: string; when: string; equals: string; message: string };

function enquiryForm() {
  return document.querySelector<HTMLFormElement>('[data-enquiry]');
}

/** Show the questions for the chosen service; hide and disable the rest so they are not sent. */
function applyService(form: HTMLFormElement) {
  const need = form.querySelector<HTMLInputElement>('input[name="Service"]:checked')?.value ?? 'Others';
  let active: HTMLFieldSetElement | null = null;
  form.querySelectorAll<HTMLFieldSetElement>('.enq-group').forEach((g) => {
    const on = (JSON.parse(g.dataset.needs ?? '[]') as string[]).includes(need);
    g.hidden = !on;
    g.disabled = !on;
    if (on) active = g;
  });
  if (!active) return;
  const g = active as HTMLFieldSetElement;
  form.querySelector<HTMLElement>('[data-submit-label]')!.textContent = g.dataset.submit ?? 'Get a Quote';
  const msg = JSON.parse(g.dataset.msg ?? '{}') as { label: string; required: boolean; placeholder: string };
  const area = form.querySelector<HTMLTextAreaElement>('#f-msg')!;
  form.querySelector<HTMLElement>('[data-msg-label]')!.textContent = msg.label;
  form.querySelector<HTMLElement>('[data-msg-req]')!.hidden = !msg.required;
  form.querySelector<HTMLElement>('[data-msg-opt]')!.hidden = msg.required;
  area.required = msg.required;
  area.placeholder = msg.placeholder;
  applyShowIf(form);
}

/** Fields shown only for a given answer (e.g. Return date for a round trip). */
function applyShowIf(form: HTMLFormElement) {
  form.querySelectorAll<HTMLElement>('.enq-group:not([hidden]) [data-show-if]').forEach((el) => {
    const [name, value] = JSON.parse(el.dataset.showIf!) as [string, string];
    const group = el.closest('.enq-group')!;
    const current = group.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? group.querySelector<HTMLSelectElement>(`select[name="${name}"]`)?.value;
    const on = current === value;
    el.hidden = !on;
    el.querySelectorAll<HTMLInputElement>('input, select').forEach((i) => (i.disabled = !on));
  });
}

function initPrefill() {
  const form = enquiryForm();
  if (!form) return;
  // Dates can't be in the past (set here, not at build time, so the limit stays current).
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  form.querySelectorAll<HTMLInputElement>('input[data-future]').forEach((i) => (i.min = i.type === 'datetime-local' ? `${today}T00:00` : today));
  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'Service') applyService(form);
    else if (t.closest('.enq-group')) applyShowIf(form);
  });
  applyService(form);
  // Links with data-need preselect the service and note the topic.
  document.querySelectorAll<HTMLElement>('[data-need]').forEach((link) =>
    link.addEventListener('click', () => {
      const radio = form.querySelector<HTMLInputElement>(`input[name="Service"][value="${link.dataset.need}"]`);
      if (radio) { radio.checked = true; applyService(form); }
      const msg = form.querySelector<HTMLTextAreaElement>('#f-msg');
      if (msg && link.dataset.topic && !msg.value.trim()) msg.value = `I'm interested in: ${link.dataset.topic}\n`;
      setTimeout(() => form.querySelector<HTMLInputElement>('#f-name')?.focus({ preventScroll: true }), 500);
    }),
  );
}

/* ---------- Enquiry form: validation, FormSubmit (email to ceo@), WhatsApp fallback ---------- */
function initForm() {
  const form = enquiryForm();
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;

  const labelOf = (el: Element) => {
    const box = el.closest('.field');
    const text = box?.querySelector('label, legend')?.firstChild?.textContent ?? (el as HTMLInputElement).name;
    return text.replace(/\s*\*$/, '').trim();
  };
  const boxOf = (el: Element) => el.closest<HTMLElement>('.field');
  const setError = (el: Element, message: string) => {
    const box = boxOf(el);
    if (!box) return;
    if (box.classList.contains('choice')) box.dataset.invalid = '';
    else el.setAttribute('aria-invalid', 'true');
    const p = document.createElement('p');
    p.className = 'field-err';
    p.textContent = message;
    box.append(p);
  };
  const clearErrors = () => {
    form.querySelectorAll('.field-err').forEach((p) => p.remove());
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    form.querySelectorAll<HTMLElement>('[data-invalid]').forEach((el) => delete el.dataset.invalid);
  };
  const named = (name: string) =>
    [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select, textarea')].find((i) => !i.matches(':disabled') && i.name === name) ?? null;
  const valueOf = (name: string) => {
    const el = named(name);
    if (!el) return '';
    if (el instanceof HTMLInputElement && el.type === 'radio') return form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked:not(:disabled)`)?.value ?? '';
    return el.value.trim();
  };

  /** Returns the first problem field, after marking every problem. */
  const validate = (): HTMLElement | null => {
    clearErrors();
    const problems: [Element, string][] = [];
    const seen = new Set<string>();
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((el) => {
      if (el.matches(':disabled') || el.type === 'hidden' || el.classList.contains('hp') || el.name === 'Service' || seen.has(el.name)) return;
      seen.add(el.name);
      const v = el instanceof HTMLInputElement && el.type === 'radio' ? valueOf(el.name) : el.value.trim();
      const label = labelOf(el);
      if (el.id === 'f-name') { if (v.length < 2) problems.push([el, 'Please enter your name.']); return; }
      if (el.id === 'f-phone') { const d = v.replace(/\D/g, '').length; if (d < 10 || d > 15) problems.push([el, 'Please enter a mobile number with 10 to 15 digits.']); return; }
      if (!v) { if (el.required) problems.push([el, el.tagName === 'SELECT' || el.type === 'radio' ? `Please choose ${label.toLowerCase()}.` : `Please enter ${label.toLowerCase()}.`]); return; }
      if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) problems.push([el, 'Please enter a valid email address.']);
      if (el.type === 'number') {
        const n = Number(v), i = el as HTMLInputElement;
        if (!Number.isInteger(n)) problems.push([el, 'Please enter a whole number.']);
        else if (i.min !== '' && n < Number(i.min)) problems.push([el, `Please enter ${i.min} or more.`]);
        else if (i.max !== '' && n > Number(i.max)) problems.push([el, `Please enter ${i.max} or less.`]);
      }
      if ((el.type === 'date' || el.type === 'datetime-local') && (el as HTMLInputElement).min && v < (el as HTMLInputElement).min) problems.push([el, 'Please choose a date from today on.']);
    });
    const group = form.querySelector<HTMLElement>('.enq-group:not([hidden])');
    for (const r of JSON.parse(group?.dataset.rules ?? '[]') as Rule[]) {
      if (r.rule === 'sumMin') {
        if (r.fields.reduce((s, f) => s + (Number(valueOf(f)) || 0), 0) < r.min) problems.push([named(r.target)!, r.message]);
      } else if (r.rule === 'lte') {
        const a = valueOf(r.a), b = valueOf(r.b);
        if (a && b && (/^\d+$/.test(a) && /^\d+$/.test(b) ? Number(a) > Number(b) : a > b)) problems.push([named(r.target)!, r.message]);
      } else if (r.rule === 'requiredIf') {
        if (valueOf(r.when) === r.equals && !valueOf(r.field) && named(r.field)) problems.push([named(r.field)!, r.message]);
      }
    }
    const marked = new Set<Element>();
    for (const [el, m] of problems) if (el && !marked.has(boxOf(el) ?? el)) { marked.add(boxOf(el) ?? el); setError(el, m); }
    return (problems.find(([el]) => el)?.[0] as HTMLElement) ?? null;
  };

  const whatsappLink = (data: Record<string, string>) => {
    const lines = Object.entries(data).filter(([k]) => !k.startsWith('_') && k !== 'Page').map(([k, v]) => `${k}: ${v}`);
    return `https://wa.me/919840090644?text=${encodeURIComponent(`Hello VishvYatra Holidays, I have an enquiry.\n${lines.join('\n')}`)}`;
  };

  form.addEventListener('input', (e) => {
    const box = boxOf(e.target as Element);
    if (!box) return;
    box.querySelector('.field-err')?.remove();
    box.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
    delete box.dataset.invalid;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    const bad = validate();
    if (bad) {
      const count = form.querySelectorAll('.field-err').length;
      status.classList.add('err');
      status.textContent = count === 1 ? 'Please correct the highlighted field.' : `Please correct the ${count} highlighted fields.`;
      (bad.closest('.choice')?.querySelector('input') ?? bad).focus();
      return;
    }

    // FormData skips disabled fields, so only the chosen service's questions are sent. Blank optional answers are dropped.
    const data: Record<string, string> = {};
    for (const [k, v] of new FormData(form).entries()) if (String(v).trim()) data[k] = String(v).trim();
    if (data._honey) return; // bot
    delete data._honey;
    if (data.email) data._replyto = data.email;
    data._subject = `Enquiry: ${data.Service} – ${data.Name}`;

    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') {
        // FormSubmit explains failures in json.message (e.g. "This form needs Activation…"); keep it visible in DevTools.
        console.warn('Enquiry not sent:', res.status, json.message ?? json);
        throw new Error('send failed');
      }
      form.reset();
      applyService(form);
      status.classList.add('ok');
      status.textContent = `Thank you, ${data.Name}. We’ve got your enquiry and will call you back soon.`;
    } catch {
      status.classList.add('err');
      status.innerHTML = `We couldn’t send that just now. <a href="${whatsappLink(data)}">Send it on WhatsApp instead</a> or call +91 98400 90644.`;
    } finally {
      button.disabled = false;
    }
  });
}

initMenu();
initBoard();
initReveal();
initPrefill();
initForm();
