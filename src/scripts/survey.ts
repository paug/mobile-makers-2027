// Survey stepper: one section at a time, conditional sections/questions, draft kept in localStorage, JSON submit.
type ShowIf = { id: string; anyOf: string[] };
type Answers = Record<string, string | string[]>;

const DRAFT_KEY = 'state-of-mobile-2027:draft';
const form = document.getElementById('survey') as HTMLFormElement | null;

if (form) init(form);

// The sticky "under review" banner wraps to more lines on narrow screens; the progress bar and menu stick below it.
const wip = document.getElementById('sv-wip');
if (wip) new ResizeObserver(() => document.documentElement.style.setProperty('--sv-wip-h', `${wip.offsetHeight}px`)).observe(wip);

function init(form: HTMLFormElement) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const questions = [...form.querySelectorAll<HTMLElement>('[data-q]')];
  const back = $<HTMLButtonElement>('sv-back');
  const next = $<HTMLButtonElement>('sv-next');
  const submit = $<HTMLButtonElement>('sv-submit');
  const error = $('sv-error');
  const menu = $('sv-menu');
  const menuItems = [...menu.querySelectorAll<HTMLButtonElement>('[data-goto]')];
  const intro = $('sv-intro');
  const introItem = $<HTMLButtonElement>('sv-menu-intro');
  let onIntro = true;
  let current = 0;
  // Nothing is saved until the respondent leaves the intro, so a visit that only reads it leaves no draft.
  let started = false;

  const values = (name: string) =>
    [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)]
      .filter((el) => (el instanceof HTMLInputElement && (el.type === 'radio' || el.type === 'checkbox') ? el.checked : true))
      .map((el) => el.value.trim())
      .filter(Boolean);

  const shown = (el: HTMLElement) => {
    const rule = el.dataset.showIf;
    if (!rule) return true;
    const { id, anyOf } = JSON.parse(rule) as ShowIf;
    return values(id).some((v) => anyOf.includes(v));
  };

  const visibleSteps = () => steps.filter(shown);

  function refresh() {
    for (const q of questions) {
      if (q.dataset.showIf) q.hidden = !shown(q);
      // "Other" free text appears only when Other is picked.
      const other = q.querySelector<HTMLInputElement>('.sv-other');
      if (other) other.hidden = !values(q.dataset.q!).includes('Other');
      // Once the maximum is reached, the remaining boxes are disabled.
      const max = Number(q.dataset.max);
      if (max) {
        const boxes = [...q.querySelectorAll<HTMLInputElement>('input[type=checkbox]')];
        const full = boxes.filter((b) => b.checked).length >= max;
        for (const b of boxes) b.disabled = full && !b.checked;
      }
    }
    const visible = visibleSteps();
    const pos = Math.max(0, visible.indexOf(steps[current]));
    // The progress bar counts main sections only: a framework sub-section keeps the position of the section before it.
    const main = steps.filter((s) => !s.dataset.showIf);
    const mainPos = main.indexOf(steps.slice(0, current + 1).filter((s) => !s.dataset.showIf).pop()!);
    $('sv-count').textContent = `Section ${mainPos + 1} of ${main.length}`;
    $('sv-section').textContent = steps[current].querySelector('h2')!.textContent;
    $('sv-bar').style.width = `${((mainPos + 1) / main.length) * 100}%`;
    back.hidden = pos === 0;
    next.hidden = pos === visible.length - 1;
    submit.hidden = !next.hidden;
    // Left bar: current section marked, sections that do not apply (framework not selected) left out.
    for (const b of menuItems) {
      const step = steps[+b.dataset.goto!];
      b.parentElement!.hidden = !visible.includes(step);
      if (!onIntro && step === steps[current]) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
      // Answered / total, counting only the questions currently shown in that section.
      const qs = [...step.querySelectorAll<HTMLElement>('[data-q]')].filter((q) => !q.hidden);
      const answered = qs.filter((q) => values(q.dataset.q!).length > 0).length;
      const count = b.querySelector('.sv-menu__count')!;
      count.textContent = `${answered}/${qs.length}`;
      count.classList.toggle('is-complete', answered === qs.length);
      b.querySelector('.mm-sr-only')!.textContent = `, ${answered} of ${qs.length} answered`;
    }
    if (onIntro) introItem.setAttribute('aria-current', 'step');
    else introItem.removeAttribute('aria-current');
    for (const subs of menu.querySelectorAll<HTMLElement>('.sv-menu__subs')) {
      subs.hidden = ![...subs.children].some((li) => !(li as HTMLElement).hidden);
    }
  }

  function go(index: number, focus = true) {
    started = true;
    onIntro = false;
    intro.hidden = true;
    form.hidden = false;
    current = index;
    steps.forEach((s, i) => (s.hidden = i !== index));
    refresh();
    saveDraft();
    if (focus) {
      form.scrollIntoView({ block: 'start' });
      steps[index].querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
    }
  }

  const move = (dir: 1 | -1) => {
    const visible = visibleSteps();
    const target = visible[visible.indexOf(steps[current]) + dir];
    if (target) go(steps.indexOf(target));
  };

  function collect(): Answers {
    const answers: Answers = {};
    for (const q of questions) {
      if (q.hidden || q.closest<HTMLElement>('[data-step]')!.dataset.showIf && !shown(q.closest('[data-step]')!)) continue;
      const id = q.dataset.q!;
      // Emails are sent next to the answers, never inside them, so the answers stay anonymous.
      if (q.dataset.type === 'email') continue;
      const v = values(id);
      if (!v.length) continue;
      answers[id] = q.dataset.type === 'multi' ? v : v[0];
      const other = values(`${id}__other`);
      if (v.includes('Other') && other.length) answers[`${id}__other`] = other[0];
    }
    return answers;
  }

  function saveDraft() {
    if (!started) return;
    const entries = [...new FormData(form).entries()].map(([k, v]) => [k, String(v)]);
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ step: current, entries })); } catch { /* storage full or disabled */ }
  }

  function restoreDraft() {
    let draft: { step: number; entries: [string, string][] } | null = null;
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null'); } catch { /* ignore a corrupt draft */ }
    if (!draft) return null;
    for (const [name, value] of draft.entries) {
      for (const el of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)) {
        if (el instanceof HTMLInputElement && (el.type === 'radio' || el.type === 'checkbox')) el.checked ||= el.value === value;
        else el.value = value;
      }
    }
    return steps[draft.step] ? draft.step : 0;
  }

  function showIntro() {
    onIntro = true;
    form.hidden = true;
    intro.hidden = false;
    refresh();
    scrollTo({ top: 0 });
    intro.focus({ preventScroll: true });
  }

  $('sv-start').addEventListener('click', () => go(0));
  introItem.addEventListener('click', showIntro);
  for (const b of menuItems) b.addEventListener('click', () => go(Number(b.dataset.goto)));
  back.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  form.addEventListener('input', () => { refresh(); saveDraft(); });
  // Enter in a text field must not submit the whole survey from an early step.
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement && (e.target.type === 'text' || e.target.type === 'email')) e.preventDefault();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    error.hidden = true;
    // Submissions not open yet (see submissionsOpen in the page): explain, keep the draft.
    if (form.dataset.open !== 'true') {
      $<HTMLDialogElement>('sv-closed').showModal();
      return;
    }
    const email = form.querySelector<HTMLInputElement>('input[type=email]');
    if (email && !email.checkValidity()) {
      error.textContent = 'This email address does not look right. Please fix it or leave it empty.';
      error.hidden = false;
      email.focus();
      return;
    }
    const notifyEmail = email?.value.trim() || undefined;
    const payload = { survey: 'state-of-mobile-2027', submittedAt: new Date().toISOString(), answers: collect(), notifyEmail };
    const endpoint = form.dataset.endpoint;
    if (endpoint) {
      submit.disabled = true;
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch {
        submit.disabled = false;
        error.textContent = 'Sorry, your answers could not be sent. Please try again in a moment; they are saved in this browser.';
        error.hidden = false;
        return;
      }
    } else {
      $('sv-payload').textContent = JSON.stringify(payload, null, 2);
      $('sv-preview').hidden = false;
    }
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    form.hidden = true;
    menu.hidden = true;
    const done = $('sv-done');
    done.hidden = false;
    done.scrollIntoView({ block: 'start' });
    done.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
  });

  // A saved draft skips the intro and returns to the section the respondent was on.
  const saved = restoreDraft();
  if (saved !== null) go(saved, false);
  else refresh();
}
