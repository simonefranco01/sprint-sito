// Modulo preventivo: passaggi, validazione accessibile, file, parametri dell'URL, memoria della sessione.
import { track } from './track';

const form = document.getElementById('quote-form') as HTMLFormElement | null;

if (form) initQuoteForm(form);

function initQuoteForm(form: HTMLFormElement) {
  form.noValidate = true;

  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('.qf-step')];
  const total = steps.length;
  const labels = ['Da dove parte', 'Il pezzo', 'Foto e file', 'Contatti'];
  const progressLabel = form.querySelector<HTMLElement>('[data-progress-label]');
  const progressFill = form.querySelector<HTMLElement>('[data-progress-fill]');
  const progressSteps = [...form.querySelectorAll<HTMLElement>('[data-progress-step]')];
  const backBtn = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const nextBtn = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const statusBox = form.querySelector<HTMLElement>('[data-status]')!;
  const endpoint = form.dataset.endpoint ?? '';
  const STORAGE_KEY = 'sprint-preventivo';

  let current = 1;
  let submitted = false;
  let maxReached = 1;

  /* ---------- Passaggi ---------- */

  function show(step: number, focus = true) {
    current = Math.min(Math.max(step, 1), total);
    maxReached = Math.max(maxReached, current);
    steps.forEach((el, i) => (el.hidden = i + 1 !== current));
    backBtn.hidden = current === 1;
    nextBtn.hidden = current === total;
    if (progressLabel) progressLabel.textContent = `Passaggio ${current} di ${total}: ${labels[current - 1]}`;
    if (progressFill) progressFill.style.transform = `scaleX(${current / total})`;
    progressSteps.forEach((li, i) => {
      li.toggleAttribute('aria-current', false);
      if (i + 1 === current) li.setAttribute('aria-current', 'step');
      li.classList.toggle('is-done', i + 1 < current);
    });
    if (focus) {
      const title = steps[current - 1].querySelector<HTMLElement>('.qf-step__title');
      title?.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
    track('form_step_view', { step: current });
  }

  nextBtn.addEventListener('click', () => {
    if (validateStep(current)) show(current + 1);
  });
  backBtn.addEventListener('click', () => show(current - 1));

  // Passaggio 1: un clic e si va avanti.
  form.querySelectorAll<HTMLInputElement>('input[name="partenza"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      clearError('partenza');
      track('form_path_chosen', { partenza: radio.value });
      if (current === 1) setTimeout(() => show(2), 220);
    });
  });

  /* ---------- Validazione ---------- */

  const messages: Record<string, (el?: HTMLInputElement | HTMLTextAreaElement) => string> = {
    partenza: () => 'Scelga da dove parte.',
    descrizione: () => 'Descriva il problema in poche righe.',
    quantita: () => 'Indichi quanti pezzi servono.',
    link_file: () => 'Il link non sembra valido: deve iniziare con https://',
    nome: () => 'Scriva nome e cognome.',
    email: (el) => (el?.value ? "L'indirizzo email non sembra corretto." : "Scriva l'indirizzo email."),
    telefono: () => 'Per essere ricontattato al telefono o su WhatsApp serve il numero.',
    privacy: () => "Per inviare la richiesta serve il consenso all'informativa privacy.",
  };

  function errorEl(name: string) {
    return form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  }
  function fieldsOf(name: string) {
    return [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)];
  }
  function setError(name: string, text: string) {
    const err = errorEl(name);
    if (err) {
      err.textContent = text;
      err.hidden = false;
    }
    fieldsOf(name).forEach((f) => f.setAttribute('aria-invalid', 'true'));
  }
  function clearError(name: string) {
    const err = errorEl(name);
    if (err) {
      err.hidden = true;
      err.textContent = '';
    }
    fieldsOf(name).forEach((f) => f.removeAttribute('aria-invalid'));
  }

  function checkField(name: string): boolean {
    const fields = fieldsOf(name);
    const first = fields[0];
    if (!first) return true;
    let ok = true;

    if (first.type === 'radio') {
      ok = !first.required || fields.some((f) => (f as HTMLInputElement).checked);
    } else if (first.type === 'checkbox') {
      ok = !first.required || (first as HTMLInputElement).checked;
    } else {
      first.value = first.value.trim() === '' ? '' : first.value;
      ok = first.checkValidity();
      // Il browser accetta anche "nome@dominio" senza estensione: serve almeno un punto dopo la @.
      if (ok && name === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(first.value.trim());
    }

    // Telefono obbligatorio se si sceglie telefono o WhatsApp.
    if (name === 'telefono') {
      const pref = (form.querySelector('input[name="contatto"]:checked') as HTMLInputElement | null)?.value;
      ok = !(pref === 'telefono' || pref === 'whatsapp') || first.value.trim().length >= 6;
    }

    if (ok) clearError(name);
    else setError(name, messages[name]?.(first) ?? 'Controlli questo campo.');
    return ok;
  }

  const required: Record<number, string[]> = {
    1: ['partenza'],
    2: ['descrizione', 'quantita'],
    3: ['link_file'],
    4: ['nome', 'email', 'telefono', 'privacy'],
  };

  function validateStep(step: number): boolean {
    const results = required[step].map((name) => ({ name, ok: checkField(name) }));
    const firstBad = results.find((r) => !r.ok);
    if (firstBad) {
      fieldsOf(firstBad.name)[0]?.focus();
      return false;
    }
    return true;
  }

  // Ricontrollo mentre si corregge, solo per i campi già segnalati.
  form.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name && t.getAttribute('aria-invalid') === 'true') checkField(t.name);
  });
  form.addEventListener(
    'blur',
    (e) => {
      const t = e.target as HTMLInputElement;
      if (['email', 'link_file'].includes(t.name) && t.value) checkField(t.name);
    },
    true,
  );
  form.querySelectorAll<HTMLInputElement>('input[name="contatto"]').forEach((r) =>
    r.addEventListener('change', () => {
      const needs = r.value !== 'email';
      const flag = form.querySelector<HTMLElement>('[data-phone-flag]');
      if (flag) {
        flag.textContent = needs ? 'obbligatorio' : 'facoltativo';
        flag.className = needs ? 'qf-req' : 'qf-opt';
      }
      if (!needs) clearError('telefono');
    }),
  );

  /* ---------- File ---------- */

  const fileInput = form.querySelector<HTMLInputElement>('#allegati')!;
  const drop = form.querySelector<HTMLElement>('[data-drop]')!;
  const list = form.querySelector<HTMLUListElement>('[data-file-list]')!;
  const allowed = (fileInput.accept || '').split(',').map((s) => s.trim().toLowerCase());
  let files: File[] = [];

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
  }

  function syncInput() {
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    fileInput.files = dt.files;
  }

  function renderFiles() {
    list.replaceChildren(
      ...files.map((f, i) => {
        const li = document.createElement('li');
        const name = document.createElement('span');
        name.className = 'qf-file__name';
        name.textContent = f.name;
        const size = document.createElement('span');
        size.className = 'qf-file__size';
        size.textContent = formatSize(f.size);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Rimuovi';
        btn.setAttribute('aria-label', `Rimuovi ${f.name}`);
        btn.addEventListener('click', () => {
          files.splice(i, 1);
          syncInput();
          renderFiles();
          fileInput.focus();
        });
        li.append(name, size, btn);
        return li;
      }),
    );
  }

  function addFiles(incoming: FileList | File[]) {
    const rejected: string[] = [];
    for (const f of incoming) {
      const ext = '.' + (f.name.split('.').pop() ?? '').toLowerCase();
      if (!allowed.includes(ext)) {
        rejected.push(f.name);
        continue;
      }
      if (!files.some((x) => x.name === f.name && x.size === f.size)) files.push(f);
    }
    // TODO: controllo della dimensione massima quando sarà scelto il servizio del modulo.
    syncInput();
    renderFiles();
    if (rejected.length) {
      setError(
        'allegati',
        `Formato non accettato: ${rejected.join(', ')}. Formati possibili: ${fileInput.dataset.acceptLabel ?? 'immagini, PDF, disegni CAD e file 3D'}.`,
      );
    } else {
      clearError('allegati');
    }
  }

  fileInput.addEventListener('change', () => {
    if (fileInput.files) addFiles([...fileInput.files]);
  });
  ['dragenter', 'dragover'].forEach((type) =>
    drop.addEventListener(type, (e) => {
      e.preventDefault();
      drop.classList.add('is-over');
    }),
  );
  ['dragleave', 'drop'].forEach((type) =>
    drop.addEventListener(type, () => drop.classList.remove('is-over')),
  );
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    if (e.dataTransfer?.files) addFiles([...e.dataTransfer.files]);
  });

  /* ---------- Servizio preselezionato ---------- */

  const services: Record<string, string> = JSON.parse(form.dataset.services ?? '{}');
  const serviceBox = form.querySelector<HTMLElement>('[data-service-box]')!;
  const serviceInput = form.querySelector<HTMLInputElement>('[data-service-input]')!;
  const serviceLabel = form.querySelector<HTMLElement>('[data-service-label]')!;
  function setService(id: string | null) {
    const title = id ? services[id] : undefined;
    serviceInput.value = title ? id! : '';
    serviceLabel.textContent = title ?? '';
    serviceBox.hidden = !title;
  }
  form.querySelector('[data-service-clear]')?.addEventListener('click', () => {
    setService(null);
    saveState();
  });

  /* ---------- Memoria della sessione ----------
     I campi di testo e le scelte restano se si ricarica la pagina.
     sessionStorage si svuota alla chiusura della scheda; i file non vengono salvati. */

  function saveState() {
    const data: Record<string, string | string[]> = {};
    for (const el of form.elements) {
      const f = el as HTMLInputElement;
      if (!f.name || f.type === 'file' || f.name === 'privacy') continue;
      if (f.type === 'radio') {
        if (f.checked) data[f.name] = f.value;
      } else if (f.type === 'checkbox') {
        if (f.checked) data[f.name] = [...((data[f.name] as string[]) ?? []), f.value];
      } else if (f.value) {
        data[f.name] = f.value;
      }
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* memoria non disponibile: nessun problema */
    }
  }

  function restoreState() {
    let data: Record<string, string | string[]> = {};
    try {
      data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}');
    } catch {
      return;
    }
    for (const el of form.elements) {
      const f = el as HTMLInputElement;
      if (!f.name || !(f.name in data) || f.type === 'file') continue;
      const v = data[f.name];
      if (f.type === 'radio') f.checked = f.value === v;
      else if (f.type === 'checkbox') f.checked = Array.isArray(v) && v.includes(f.value);
      else if (typeof v === 'string') f.value = v;
    }
    if (data.servizio) setService(String(data.servizio));
    if (data.contatto) form.querySelector<HTMLInputElement>(`input[name="contatto"][value="${data.contatto}"]`)?.dispatchEvent(new Event('change'));
  }

  form.addEventListener('input', saveState);
  form.addEventListener('change', saveState);

  /* ---------- Avvio: memoria, poi parametri dell'URL ---------- */

  restoreState();
  const params = new URLSearchParams(location.search);
  const servizio = params.get('servizio');
  if (servizio) setService(servizio);
  const da = params.get('da');
  const daRadio = da ? form.querySelector<HTMLInputElement>(`input[name="partenza"][value="${CSS.escape(da)}"]`) : null;
  if (daRadio) {
    daRadio.checked = true;
    saveState();
    show(2, false);
  } else {
    show(1, false);
  }
  form.classList.add('is-ready');

  /* ---------- Abbandono ---------- */

  addEventListener('pagehide', () => {
    if (!submitted) track('form_abandon', { step: current, max_step: maxReached });
  });

  /* ---------- Invio ---------- */

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Ricontrolla tutti i passaggi: torna al primo con un errore.
    for (let s = 1; s <= total; s++) {
      if (!required[s].every((n) => checkField(n))) {
        if (s !== current) show(s);
        validateStep(s);
        return;
      }
    }

    if (!endpoint) {
      statusBox.hidden = false;
      statusBox.textContent =
        'Anteprima: il modulo non è ancora collegato a un servizio di invio. Nessun dato è stato inviato.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Invio in corso…';
    statusBox.hidden = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      submitted = true;
      track('form_submit', { partenza: (form.querySelector('input[name="partenza"]:checked') as HTMLInputElement)?.value });
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {}
      location.href = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/grazie`;
    } catch {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Invii la richiesta';
      statusBox.hidden = false;
      statusBox.textContent =
        "Non siamo riusciti a inviare la richiesta. Riprovi tra poco, oppure mandi le foto su WhatsApp: i dati scritti non sono andati persi.";
    }
  });
}
