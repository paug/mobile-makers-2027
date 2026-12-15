// Survey stepper: one section at a time, conditional sections/questions, draft kept in localStorage, JSON submit.
type ShowIf = { id: string; anyOf: string[] };
type Answers = Record<string, string | string[]>;

const DRAFT_KEY = 'state-of-mobile-2027:draft';
const form = document.getElementById('survey') as HTMLFormElement | null;

if (form) init(form);

function init(form: HTMLFormElement) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const questions = [...form.querySelectorAll<HTMLElement>('[data-q]')];
  const back = $<HTMLButtonElement>('sv-back');
  const next = $<HTMLButtonElement>('sv-next');
  const submit = $<HTMLButtonElement>('sv-submit');
  const error = $('sv-error');
  let current = 0;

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
    $('sv-count').textContent = `Section ${pos + 1} of ${visible.length}`;
    $('sv-section').textContent = steps[current].querySelector('h2')!.textContent;
    $('sv-bar').style.width = `${((pos + 1) / visible.length) * 100}%`;
    back.hidden = pos === 0;
    next.hidden = pos === visible.length - 1;
    submit.hidden = !next.hidden;
  }

  function go(index: number, focus = true) {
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
      const v = values(id);
      if (!v.length) continue;
      answers[id] = q.dataset.type === 'multi' ? v : v[0];
      const other = values(`${id}__other`);
      if (v.includes('Other') && other.length) answers[`${id}__other`] = other[0];
    }
    return answers;
  }

  function saveDraft() {
    const entries = [...new FormData(form).entries()].map(([k, v]) => [k, String(v)]);
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ step: current, entries })); } catch { /* storage full or disabled */ }
  }

  function restoreDraft() {
    let draft: { step: number; entries: [string, string][] } | null = null;
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null'); } catch { /* ignore a corrupt draft */ }
    if (!draft) return 0;
    for (const [name, value] of draft.entries) {
      for (const el of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)) {
        if (el instanceof HTMLInputElement && (el.type === 'radio' || el.type === 'checkbox')) el.checked ||= el.value === value;
        else el.value = value;
      }
    }
    return steps[draft.step] ? draft.step : 0;
  }

  back.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  form.addEventListener('input', () => { refresh(); saveDraft(); });
  // Enter in a text field must not submit the whole survey from an early step.
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type === 'text') e.preventDefault();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    error.hidden = true;
    const payload = { survey: 'state-of-mobile-2027', submittedAt: new Date().toISOString(), answers: collect() };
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
    const done = $('sv-done');
    done.hidden = false;
    done.scrollIntoView({ block: 'start' });
    done.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
  });

  go(restoreDraft(), false);
}
