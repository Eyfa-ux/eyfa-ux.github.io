/* =====================================================================
   SCRIPT — builds the page from content.js. You normally don't need to
   edit this file; change your text/links/video in content.js instead.
   ===================================================================== */
(function () {
  const C = window.SITE;
  const app = document.getElementById('app');
  document.title = C.pageTitle || document.title;

  /* Tiny helper: h('div', {class:'x', text:'hi'}, child, child...) */
  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return e;
  }

  /* ---------------- Nav ---------------- */
  function buildNav() {
    const links = h('nav', { class: 'nav-links', id: 'navlinks' },
      C.nav.map(n => h('a', { href: n.target, text: n.label })));
    const toggle = h('button', { class: 'menu-toggle', 'aria-label': 'Menu', text: '☰' });
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.addEventListener('click', () => links.classList.remove('open'));
    /* Clicking the logo refreshes the page (and starts again from the top) */
    const brand = h('a', { class: 'brand', href: './', title: 'Refresh', text: C.brand });
    brand.addEventListener('click', e => {
      e.preventDefault();
      history.scrollRestoration = 'manual';
      scrollTo(0, 0);
      location.reload();
    });
    const nav = h('header', { class: 'nav' },
      brand,
      links,
      C.navButton ? h('a', { class: 'btn btn-dark', href: C.navButton.target, text: C.navButton.label }) : null,
      toggle);
    addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });
    return nav;
  }

  /* ---------------- Hero ---------------- */
  function buildHero() {
    const H = C.hero;
    const clip = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    clip.setAttribute('viewBox', '0 0 24 24');
    clip.setAttribute('class', 'paperclip');
    clip.setAttribute('aria-hidden', 'true');
    clip.innerHTML = '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';
    /* little picture frame under the paper clip */
    let frame = null;
    if (H.pictureFrame !== false) {
      const photo = H.framePhoto || C.intro.photo;
      frame = h('div', { class: 'photo-frame' });
      if (photo) frame.append(h('img', { src: photo, alt: '' }));
      else frame.innerHTML = '<svg viewBox="0 0 80 100" aria-hidden="true"><circle cx="40" cy="38" r="15" fill="#fff" opacity=".9"/><path d="M10 100c0-22 13-36 30-36s30 14 30 36z" fill="#fff" opacity=".9"/></svg>';
    }
    const paper = h('div', { class: 'card-paper' },
      frame,
      H.paperClip ? clip : null,
      h('div', { class: 'display yr', text: H.paperYear }),
      h('div', { class: 'display tt', text: H.paperTitle }),
      h('div', { class: 'ln', style: 'top:200px;width:300px' }),
      h('div', { class: 'ln', style: 'top:220px;width:240px' }));
    const folder = h('div', { class: 'card-folder' },
      h('div', { class: 'nm', text: H.folderName }),
      h('div', { class: 'display big', text: H.folderTitle }));
    const art = h('div', { class: 'hero-art' },
      h('div', { class: 'blob' }),
      h('div', { class: 'card-back' }),
      paper,
      folder);
    return h('section', { class: 'hero', id: 'top' },
      art,
      h('p', { class: 'hero-label l', text: H.bottomLeft }),
      h('p', { class: 'hero-label r', text: H.bottomRight }));
  }

  /* ---------------- Download buttons (Resume / Cover Letter) ----------------
     On a normal website this is a plain download link. Inside Claude's
     page viewer, normal downloads are blocked, so the "downloads"
     capability is used instead (it asks you to confirm the save). */
  let saver = null;
  try { if (window.claude && claude.use) claude.use('downloads').then(d => { saver = d; }, () => {}); } catch (e) {}

  const toastEl = h('div', { class: 'toast', role: 'status' });
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  /* Inside Claude's viewer a visitor who is not signed in may not get the downloads
     capability; the button then opens the PDF in a new tab, where it can be saved. */
  const inViewer = !!(window.claude && window.claude.use);
  function downloadButton(cfg) {
    if (!cfg || !cfg.file) return null;
    const name = cfg.file.split('/').pop();
    const a = h('a', { class: 'btn btn-outline', href: cfg.file, text: cfg.label });
    if (inViewer) { a.target = '_blank'; a.rel = 'noopener'; } else a.download = name;
    a.addEventListener('click', async e => {
      if (!saver) return;                       // normal website: the browser downloads it; viewer without downloads: opens in a new tab
      e.preventDefault();
      try {
        const res = await fetch(cfg.file);
        if (!res.ok) throw new Error('missing');
        await saver.save({ filename: name, data: await res.blob() });
      } catch (err) {
        if (err && err.code === 'declined') return;
        toast(err && err.message === 'missing' ? 'That file has not been added yet.' : 'Could not save the file. Please try again.');
      }
    });
    return a;
  }

  /* "View" button: shows the document's page picture in the pop-up (set preview in content.js) */
  function viewButton(cfg) {
    if (!cfg || !cfg.preview) return null;
    const label = cfg.viewLabel || 'View';
    return h('a', { class: 'btn btn-outline', href: '#', text: label,
      onclick: e => { e.preventDefault(); openLightbox(cfg.preview, label); } });
  }

  /* ---------------- Intro ---------------- */
  function buildIntro() {
    const I = C.intro;
    const portrait = h('div', { class: 'portrait reveal' },
      I.photo ? h('img', { src: I.photo, alt: I.greeting + ' ' + I.highlight }) : h('span', { class: 'ph', text: 'YOUR PHOTO · media/me.jpg' }));
    const buttons = h('div', { class: 'btn-row' },
      I.primaryButton ? h('a', { class: 'btn btn-pink', href: I.primaryButton.target, text: I.primaryButton.label }) : null,
      viewButton(I.cvButton),
      downloadButton(I.cvButton),
      viewButton(I.coverLetterButton),
      downloadButton(I.coverLetterButton));
    const text = h('div', { class: 'intro-text reveal' },
      /* the greeting and the small pink tag(s) stay together as a title + subtitle pair */
      h('div', { class: 'intro-head' },
        h('h1', { class: 'intro-hi' }, I.greeting + ' ', h('em', { text: I.highlight }), I.ending),
        I.roles && I.roles.length ? h('div', { class: 'tags' }, I.roles.map(r => h('span', { class: 'tag', text: r }))) : null),
      /* put **double stars** around words in content.js to highlight them in pink */
      h('p', { class: 'intro-p' }, String(I.text).split('**').map((part, i) => i % 2 ? h('mark', { class: 'hl', text: part }) : part)),
      buttons);
    return h('div', { class: 'intro-inner' }, portrait, text);
  }

  /* ---------------- Video helpers ---------------- */
  function parseVideo(src) {
    if (!src) return null;
    let m;
    if ((m = src.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([\w-]{11})/)))
      return { type: 'iframe', url: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0' };
    if ((m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return { type: 'iframe', url: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1' };
    if ((m = src.match(/drive\.google\.com\/file\/d\/([\w-]+)/)))
      return { type: 'iframe', url: 'https://drive.google.com/file/d/' + m[1] + '/preview' };
    return { type: 'file', url: src };
  }
  function fmtTime(s) {
    s = Math.round(s);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function buildVideo() {
    const V = C.about.video;
    const parsed = parseVideo(V.src);
    const box = h('div', { class: 'video reveal' + (parsed ? '' : ' empty') });
    if (V.poster) box.append(h('img', { class: 'poster', src: V.poster, alt: '' }), h('div', { class: 'shade' }));
    if (!parsed) box.append(h('span', { class: 'hint', text: 'REPLACE WITH YOUR VIDEO' }));
    const play = h('button', { class: 'play', 'aria-label': 'Play video' });
    const title = h('span', { class: 'vtitle', text: V.title });
    const dur = h('span', { class: 'dur', text: V.duration || '', hidden: V.duration ? null : '' });
    box.append(play, title, dur);

    if (parsed && parsed.type === 'file' && !V.duration) {
      const probe = document.createElement('video');
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => { dur.textContent = fmtTime(probe.duration); dur.hidden = false; };
      probe.src = parsed.url;
    }
    if (parsed) {
      box.addEventListener('click', function start() {
        box.removeEventListener('click', start);
        box.classList.add('playing');
        if (parsed.type === 'iframe') {
          box.replaceChildren(h('iframe', { src: parsed.url, allow: 'autoplay; fullscreen; picture-in-picture', allowfullscreen: '', title: V.title }));
          return;
        }
        /* If the video file cannot play directly, load it a second way; if that fails too,
           show a "Watch on YouTube" button (set backupLink in content.js). */
        const vid = h('video', { controls: '', autoplay: '', playsinline: '', preload: 'auto', poster: V.poster || null });
        let triedAgain = false;
        vid.addEventListener('error', async () => {
          if (!triedAgain) {
            triedAgain = true;
            try {
              const res = await fetch(parsed.url);
              if (!res.ok) throw new Error('missing');
              vid.src = URL.createObjectURL(await res.blob());
              vid.play().catch(() => {});
              return;
            } catch (e) { /* fall through to the backup button */ }
          }
          box.replaceChildren(h('div', { style: 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;text-align:center;padding:20px' },
            h('span', { text: 'The video could not play here.' }),
            V.backupLink ? h('a', { class: 'btn btn-pink', href: V.backupLink, target: '_blank', rel: 'noopener', text: 'Watch on YouTube' }) : null));
        });
        vid.src = parsed.url;
        box.replaceChildren(vid);
      });
    }
    return box;
  }

  /* ---------------- Intro + About (one section) ---------------- */
  function buildAbout() {
    const A = C.about;
    /* One "file folder" with overlapping tabs. Click a tab to bring its page to the front. */
    const sets = [{ label: A.label, items: A.text }];
    if (A.languages) sets.push({ label: A.languages.label, items: A.languages.items });
    if (A.experience) sets.push({ label: A.experience.label, items: A.experience.items });
    const tabs = [], panels = [];
    const select = (i, focus) => {
      tabs.forEach((t, n) => {
        t.classList.toggle('on', n === i);
        t.setAttribute('aria-selected', n === i ? 'true' : 'false');
        t.tabIndex = n === i ? 0 : -1;
        panels[n].classList.toggle('on', n === i);
        panels[n].setAttribute('aria-hidden', n === i ? 'false' : 'true');
      });
      if (focus) tabs[i].focus();
    };
    sets.forEach((s, i) => {
      tabs.push(h('button', {
        class: 'file-tab', type: 'button', role: 'tab', text: s.label,
        onclick: () => select(i),
        onkeydown: e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % sets.length, true); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + sets.length) % sets.length, true); }
        },
      }));
      panels.push(h('ul', { class: 'about-list file-panel', role: 'tabpanel' }, s.items.map(t => typeof t === 'string'
        ? h('li', { text: t })
        : h('li', { class: 'edu' },
            h('span', { class: 'lv', text: t.level }),
            [].concat(t.title).map(line => h('strong', { text: line })),
            h('span', { class: 'dt', text: t.dates })))));
    });
    select(0);
    const file = h('div', { class: 'file reveal' },
      h('div', { class: 'file-tabs', role: 'tablist' }, tabs),
      h('div', { class: 'file-body' }, panels));
    return h('section', { class: 'intro', id: 'about' },
      h('div', { class: 'about-video' }, buildVideo(),
        A.video.backupLink ? h('a', { href: A.video.backupLink, target: '_blank', rel: 'noopener', text: 'Watch on YouTube ↗',
          style: 'display:inline-block;margin-top:14px;color:inherit;font-weight:600;font-size:15px;text-decoration:underline;text-underline-offset:4px' }) : null),
      buildIntro(),
      h('div', { class: 'about-body' },
        file,
        (A.stats && A.stats.length) ? h('div', { class: 'stats reveal' },
          A.stats.map(s => h('div', { class: 'stat' }, h('b', { text: s.value }), h('span', { text: s.label })))) : null));
  }

  /* ---------------- Skills ---------------- */
  const adobeIcon = (bg, color, letters) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="${bg}"/>` +
    `<rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="24" y="31.5" text-anchor="middle" font-family="'DM Sans','Helvetica Neue',Arial,sans-serif" font-weight="700" font-size="21" fill="${color}">${letters}</text></svg>`;
  const SKILL_LOGOS = {
    'Adobe Illustrator': adobeIcon('#330000', '#FF9A00', 'Ai'),
    'Adobe Photoshop':   adobeIcon('#001E36', '#31A8FF', 'Ps'),
    'Adobe InDesign':    adobeIcon('#49021F', '#FF3366', 'Id'),
    'Figma': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#1E1E1E"/>' +
      '<g transform="translate(14.5 6) scale(.505)">' +
      '<path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>' +
      '<path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>' +
      '<path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/>' +
      '<path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>' +
      '<path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></g></svg>',
    // A value starting with "media/" is a picture file.
    'Canva': 'media/tool-canva.png',
    'Claude': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#D97757"/>' +
      '<g transform="translate(24 24)" stroke="#FBEAE0" stroke-width="3.1" stroke-linecap="round">' +
      [19, 14, 18, 13, 19, 15, 18, 13, 19, 14, 18, 15].map((len, i) =>
        `<line x1="0" y1="-4" x2="0" y2="${-len}" transform="rotate(${i * 30})"/>`).join('') +
      '</g></svg>',
    'ChatGPT': 'media/tool-chatgpt.png',
  };

  function buildSkills() {
    const S = C.skills;
    return h('section', { class: 'skills', id: 'skills' },
      h('h2', { class: 'display reveal', text: S.heading }),
      h('div', { class: 'chips reveal' }, S.items.map(t => {
        if (!SKILL_LOGOS[t]) return h('span', { class: 'chip', text: t });
        const el = document.createElement('div');
        el.className = 'tool';
        el.title = t;
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', t);
        const logo = SKILL_LOGOS[t];
        if (logo.startsWith('media/')) {
          const img = document.createElement('img');
          img.src = logo; img.alt = ''; img.loading = 'lazy';
          el.appendChild(img);
        } else {
          el.innerHTML = logo;
        }
        const cap = document.createElement('span');
        cap.textContent = t;
        el.appendChild(cap);
        return el;
      })));
  }

  /* ---------------- Work rows ---------------- */
  const lightbox = document.getElementById('lightbox');
  const lightImg = lightbox.querySelector('.lb-main');
  const lightPanel = lightbox.querySelector('.lb-panel');
  const lightThumbs = lightbox.querySelector('.lb-thumbs');
  const lightStage = lightbox.querySelector('.lb-stage');
  const lightRow = lightbox.querySelector('.lb-row');
  let lightGallery = [], lightIdx = 0;
  /* show picture number i of the pop-up (the first one is the card's own picture) */
  function showPicture(i) {
    lightIdx = (i + lightGallery.length) % lightGallery.length;
    lightImg.src = lightGallery[lightIdx];
    [...lightThumbs.children].forEach((b, j) => {
      b.classList.toggle('on', j === lightIdx);
      /* keep the chosen thumbnail visible in a long strip (scroll the strip only, not the page) */
      if (j === lightIdx && !lightThumbs.hidden) {
        const t = b.offsetLeft - (lightThumbs.clientWidth - b.offsetWidth) / 2;
        lightThumbs.scrollTo({ left: Math.max(0, t), behavior: 'smooth' });
      }
    });
  }
  /* the text beside the big picture: Title / Description / Skills / Result (from "details" in content.js) */
  const DETAIL_LABELS = [['title', 'Title'], ['description', 'Description'], ['skills', 'Skills'], ['result', 'Result']];
  function openLightbox(src, alt, details, more, layout) {
    lightImg.alt = alt || '';
    /* extra pictures ("images" in content.js) become small thumbnails under the big picture */
    lightGallery = [src, ...(Array.isArray(more) ? more.filter(Boolean) : [])];
    lightThumbs.replaceChildren();
    /* layout: "row" lays all the pictures side by side (e.g. app screens) when the window is wide enough */
    const row = layout === 'row' && lightGallery.length > 1 && matchMedia('(min-width: 1200px)').matches;
    lightRow.replaceChildren(...(row ? lightGallery.map(s => h('img', { src: s, alt: alt || '' })) : []));
    lightRow.hidden = !row;
    lightImg.hidden = row;
    lightStage.classList.toggle('row', row);
    if (lightGallery.length > 1 && !row) {
      lightGallery.forEach((s, j) => lightThumbs.append(
        h('button', { class: 'lb-thumb', type: 'button', 'aria-label': `Picture ${j + 1} of ${lightGallery.length}`,
          onclick: () => showPicture(j) }, h('img', { src: s, alt: '' }))));
    }
    lightThumbs.hidden = lightGallery.length < 2 || row;
    lightStage.classList.toggle('has-thumbs', lightGallery.length > 1 && !row);
    showPicture(0);
    lightPanel.replaceChildren();
    if (details) {
      DETAIL_LABELS.forEach(([key, label]) => {
        const text = key === 'title' ? (details.title || alt) : details[key];
        if (!text) return;
        lightPanel.append(h('section', { class: 'lb-item' },
          h('h4', { text: label }), h('p', { text })));
      });
    }
    lightPanel.hidden = !lightPanel.childElementCount;
    lightbox.hidden = false;
    lightPanel.scrollTop = 0;
  }
  lightbox.addEventListener('click', e => {
    if (e.target.closest('.lb-panel, .lb-thumbs')) return;   /* clicking the text or thumbnails does not close it */
    lightbox.hidden = true; lightImg.removeAttribute('src'); lightThumbs.replaceChildren(); lightRow.replaceChildren();
  });
  addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') lightbox.click();
    else if (lightGallery.length > 1 && e.key === 'ArrowRight') showPicture(lightIdx + 1);
    else if (lightGallery.length > 1 && e.key === 'ArrowLeft') showPicture(lightIdx - 1);
  });

  function buildCard(p, i) {
    const n = String(i + 1).padStart(2, '0');
    const thumb = h('div', { class: 'thumb' + (p.image ? ' has-img' : '') + (p.image && p.wide ? ' wide' : '') },
      p.image ? h('img', { src: p.image, alt: p.title, loading: 'lazy',
        style: (p.focus ? `object-position:${p.focus};` : '') + (p.zoom ? `transform:scale(${p.zoom});transform-origin:${p.focus || '50% 50%'};` : ''),
        /* square / wide pictures are shown whole instead of being cropped to the portrait frame */
        onload: e => {
          const i = e.target;
          if (p.wide) return;   /* wide = always a cropped landscape card */
          if (Math.abs(i.naturalWidth / i.naturalHeight - 0.75) <= 0.08) return;
          i.parentNode.classList.add('fit');
          /* fill the empty bars with the picture's own edge colour so it blends in (falls back to white) */
          try {
            const c = document.createElement('canvas'); c.width = c.height = 1;
            const g = c.getContext('2d');
            g.drawImage(i, Math.min(6, i.naturalWidth - 1), Math.min(6, i.naturalHeight - 1), 1, 1, 0, 0, 1, 1);
            const [r, gr, b, a] = g.getImageData(0, 0, 1, 1).data;
            /* see-through picture (e.g. a phone mockup): sit it on the pink card colour instead */
            if (a < 128) i.parentNode.classList.add('grad');
            else i.parentNode.style.background = `rgb(${r},${gr},${b})`;
          } catch (err) { /* keep white */ }
        } })
        : h('div', { class: 'num', text: n }));
    const kids = [thumb,
      p.category ? h('p', { class: 'cat', text: p.category }) : null,
      h('h3', { text: p.title }),
      p.description ? h('p', { class: 'desc', text: p.description }) : null];
    const cls = 'card g' + ((i % 3) + 1);
    if (p.link) return h('a', { class: cls, href: p.link, target: '_blank', rel: 'noopener', draggable: 'false' }, kids);
    const el = h('div', { class: cls + (p.image ? ' zoomable' : '') }, kids);
    if (p.image) el.addEventListener('click', () => openLightbox(p.image, p.title, p.details, p.images, p.layout));
    return el;
  }

  function buildWork(row) {
    const rail = h('div', { class: 'rail' }, row.projects.map(buildCard));
    /* drag to scroll with the mouse */
    let down = false, startX = 0, startLeft = 0, moved = 0;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; startX = e.clientX; startLeft = rail.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) rail.classList.add('dragging');
      rail.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      setTimeout(() => rail.classList.remove('dragging'), 0);
    });

    return h('section', { class: 'work', id: row.id || null },
      h('div', { class: 'work-head reveal' },
        h('h2', { class: 'display', text: row.title }),
        h('div', { class: 'work-meta' }, h('span', { text: row.years || '' }))),
      rail);
  }

  function buildWorkTitle() {
    if (!C.workTitle) return null;
    return h('section', { class: 'work-title', id: 'artwork' },
      h('h2', { class: 'display reveal', text: C.workTitle }));
  }

  /* ---------------- Contact ---------------- */
  function buildContact() {
    const K = C.contact;
    return h('section', { class: 'contact', id: 'contact' },
      h('div', { class: 'panel reveal' },
        h('h2', { class: 'display' }, K.headline.map(l => h('span', { text: l }))),
        h('a', { class: 'email-btn', href: 'mailto:' + K.email, text: K.email }),
        h('div', { class: 'socials' }, K.socials.map(s => {
          const inner = [h('b', { text: s.label }), s.sub ? h('span', { text: s.sub }) : null];
          return s.url
            ? h('a', { class: 'social', href: s.url, target: '_blank', rel: 'noopener' }, inner)
            : h('div', { class: 'social' }, inner);
        }))),
      h('footer', { class: 'footer' },
        h('p', { class: 'copy', text: K.copyright })));
  }

  /* ---------------- Assemble ---------------- */
  document.body.append(toastEl);
  app.append(buildNav(), buildHero(), buildAbout(), buildSkills(),
    ...[buildWorkTitle()].filter(Boolean), ...C.work.map(buildWork), buildContact());

  /* Fade-in on scroll */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));
})();
