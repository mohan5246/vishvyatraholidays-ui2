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

/* ---------- Enquiry: links with data-need preselect the service and note the topic ---------- */
function initPrefill() {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
  if (!form) return;
  document.querySelectorAll<HTMLElement>('[data-need]').forEach((link) =>
    link.addEventListener('click', () => {
      const need = link.dataset.need;
      const radio = form.querySelector<HTMLInputElement>(`input[name="Service"][value="${need}"]`);
      if (radio) radio.checked = true;
      const msg = form.querySelector<HTMLTextAreaElement>('#f-msg');
      if (msg && link.dataset.topic && !msg.value.trim()) msg.value = `I'm interested in: ${link.dataset.topic}\n`;
      setTimeout(() => form.querySelector<HTMLInputElement>('#f-name')?.focus({ preventScroll: true }), 500);
    }),
  );
}

/* ---------- Enquiry form: FormSubmit (email to ceo@) with a WhatsApp fallback ---------- */
function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const name = form.querySelector<HTMLInputElement>('#f-name')!;
  const phone = form.querySelector<HTMLInputElement>('#f-phone')!;

  const whatsappLink = (data: Record<string, string>) => {
    const text = `Hello VishvYatra Holidays, I have an enquiry.\nService: ${data.Service}\nName: ${data.Name}\nPhone: ${data.Phone}\n${data.Message ?? ''}`;
    return `https://wa.me/919840090644?text=${encodeURIComponent(text)}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    let bad: HTMLInputElement | null = null;
    for (const f of [name, phone]) {
      const ok = f === phone ? f.value.replace(/\D/g, '').length >= 10 : f.value.trim().length > 1;
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok && !bad) bad = f;
    }
    if (bad) {
      status.classList.add('err');
      status.textContent = bad === phone ? 'Please enter a phone number with at least 10 digits.' : 'Please enter your name.';
      bad.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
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
