/* Nova engine v3 - kit. NOVA() expands short [en, ar] content into the full site + CRM shape. KIT.feat() builds an interactive feature. */
const P = a => a ? (Array.isArray(a) ? { en: a[0], ar: a[1] ?? a[0] } : a) : undefined;
const G = m => typeof m === 'number' ? { img: 'media/g' + m + '.webp' } : /\.(jpg|png)$/.test(m) ? { img: 'media/' + m } : { v: m };
function NOVA(o) {
 const X = o.crm, tr = { en: {}, ar: {} }, ctr = { en: {}, ar: {} };
 const put = (t, k, v) => { t.en[k] = v[0]; t.ar[k] = v[1] ?? v[0]; };
 Object.entries(o.t).forEach(([k, v]) => put(tr, k, v));
 put(tr, 'demoNote', o.note || [`A private demo by Nova Digital Foundry for ${o.name[0]}. Photos come from the business's public Google profile (enhanced), videos are free Pexels clips for display only, and reviews are real Google reviews.`, `نموذج تجريبي خاص من Nova Digital Foundry لصالح ${o.name[1]}. الصور من صفحة النشاط العامة على جوجل (بعد تحسينها)، ومقاطع الفيديو لقطات مجانية من Pexels للعرض فقط، والتقييمات حقيقية من جوجل.`]);
 Object.entries(X.w || {}).forEach(([k, v]) => put(ctr, k, v));
 const opt = a => a.map(x => ({ v: x[0], en: x[1], ar: x[2] ?? x[1] }));
 const TY = { s: 'select', n: 'number', d: 'date', t: 'text', a: 'textarea', h: 'times' };
 const fld = f => { const [k, ty, n, e = {}] = f, r = Object.assign({ k, type: TY[ty] }, P(n), e); if (ty === 's') r.opts = opt(e.opts); if (ty === 't') delete r.type; if (e.ph) r.ph = P(e.ph); return r; };
 const fill = (s, j, h) => s.replace(/\{(\w+)\}/g, (_, k) => k === 'name' ? j.name.split(' ')[0] : k === 'date' ? h.fmtD(j.date) : k === 'time' ? (j.time || '') : k === 'svc' ? h.svN(j) : k === 'id' ? j.id : k === 'left' ? h.money((+j.total || 0) - (+j.paid || 0)) : (h.fv(j, k) || '')).replace(/ +([,.،])/g, '$1');
 const L = h => h.lang === 'ar' ? 1 : 0;
 return {
  key: o.key, lang: 'en', name: P(o.name), sub: P(o.sub), title: P(o.title), look: o.look || {}, order: o.order,
  phone: o.phone, phoneShow: o.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'), wa: '2' + o.phone,
  soc: o.soc, rating: o.rating, ratingTxt: { en: o.count + ' Google reviews', ar: o.count + ' تقييمًا على جوجل' },
  stats: o.stats.map(s => ({ v: s[0], va: ARV[s[0]] || s[0], en: s[1], ar: s[2] })), marquee: { en: o.marquee[0].split('|'), ar: o.marquee[1].split('|') },
  hero: Object.assign({ mode: 'cine' }, o.hero), big: o.big,
  cats: o.cats.map(c => Object.assign({ id: c[0] }, P(c[1]))),
  services: o.services.map(s => Object.assign({ id: s[0], cat: s[1] }, G(s[2]), P(s[3]), { dEn: s[4][0], dAr: s[4][1], meta: s[5] ? [P(s[5])] : null, incEn: s[6][0].split('|'), incAr: s[6][1].split('|') })),
  works: o.works.map(w => Object.assign({ v: w[0] }, P(w[1]), { sEn: w[2][0], sAr: w[2][1] })),
  wall: o.wall.map(w => Array.isArray(w) ? Object.assign(G(w[0]), P(w[1])) : G(w)),
  why: o.why.map(w => Object.assign(P(w[0]), { dEn: w[1][0], dAr: w[1][1] })),
  reviews: o.reviews.map(r => ({ n: r[0], en: r[1], ar: r[2] })),
  visit: { addr: P(o.visit.addr), hours: P(o.visit.hours), note: P(o.visit.note), q: o.visit.q, map: 'https://www.google.com/maps/search/?api=1&query=' + (o.visit.mapq ? encodeURIComponent(o.visit.mapq) : o.visit.q) },
  form: { svcLabel: P(o.form.label), svcReq: o.form.req, fields: o.form.fields.map(fld) },
  T: tr,
  crm: {
   prefix: X.prefix, start: X.start, money: X.money !== false, item: P(X.item), flow: X.flow.map(f => ({ id: f[0], en: f[1], ar: f[2] })), doneId: X.done, lostId: 'lost', lost: P(X.lost || ['Cancelled', 'ملغي']),
   kpi: X.kpi, kpiExtra: X.extra ? (I, h) => X.extra.map(([l, f]) => [l[L(h)], f(I)]) : null,
   sources: X.sources.split(' '), fields: X.fields.map(fld), blank: X.blank || {}, custCol: X.custCol,
   line: (j, h) => X.line ? X.line.map(k => k === 'svc' ? h.svN(j) : h.fv(j, k)).filter(Boolean).join(' · ') : h.svN(j),
   msgs: (j, h) => X.msgs.map(m => Object.assign({}, P(m[0]), { text: fill(m[1 + L(h)], j, h) })),
   follow: Object.assign({ days: X.follow[0] }, P(X.follow[1]), { msg: (j, h) => fill(X.follow[2 + L(h)], j, h) }),
   print: P(X.print), T: ctr,
   seed: X.seed.map(s => Object.assign({ name: s[0], phone: s[1], services: s[2].split('|').filter(Boolean), d: s[3], time: s[4], status: s[5], source: s[6], total: s[8] || 0, paid: s[9] || 0 }, s[7]))
  }
 };
}
const ARV = {"24 h": "24 ساعة", "A/C": "مكيّفة", "By hand": "يدوي", "1 of 1": "قطعة واحدة", "Eng. Yasser": "م. ياسر", "1870s": "1870", "Zamalek": "الزمالك", "Your name": "اسمك", "One": "واحد", "On": "التزام", "Two brothers": "شقيقان", "Open air": "هواء طلق", "One team": "فريق واحد", "Made": "تفصيل", "Villa 152": "فيلا 152", "Family": "عائلة", "Korba": "الكوربة", "Vet": "بيطري", "Dog cab": "تاكسي", "Private": "خاص", "Dokki": "الدقي", "Fri": "الجمعة", "Ahmed Orabi": "أحمد عرابي", "18K": "عيار 18", "9 PM": "9 م", "2 AM": "2 ص", "11 PM": "11 م", "12–11 PM": "12–11 م", "10 AM": "10 ص", "3 AM": "3 ص", "2–10 PM": "2–10 م", "12 AM": "12 ص", "4–9 PM": "4–9 م", "8 AM": "8 ص"};
const KIT = {
 feat(F) {
  const st = F.st || {};
  const mk = ctx => {
   const i = ctx.lang === 'ar' ? 1 : 0, tx = a => Array.isArray(a) ? (a[i] ?? a[0]) : a;
   const on = (k, v) => Array.isArray(st[k]) ? st[k].includes(v) : String(st[k]) === String(v);
   return { ctx, st, i, tx, $: ctx.$, $$: ctx.$$,
    lab: a => `<p class="k-l">${tx(a)}</p>`,
    seg: (k, opts) => `<div class="k-seg" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}">${tx(o[1])}</button>`).join('')}</div>`,
    thumbs: (k, opts, cls = '') => `<div class="k-th ${cls}" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}"><img src="media/${o[2]}" alt="" loading="lazy"><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    sw: (k, opts) => `<div class="k-sw" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}" title="${tx(o[1])}"><i style="background:${o[2]}"></i><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    num: (k, min, max, step = 1) => `<div class="k-num" data-num="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><button type="button" data-d="-1" aria-label="-">−</button><b>${st[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div>`,
    form: o => `<div class="k-form"><div class="k-2"><label><span>${tx(['Name', 'الاسم'])}</span><input id="kN" autocomplete="name"></label><label><span>${tx(['WhatsApp', 'واتساب'])}</span><input id="kP" dir="ltr" inputmode="tel" autocomplete="tel"></label></div>
     ${o.day !== false ? `<div class="k-2"><label><span>${tx(o.day || ['Day', 'اليوم'])}</span><input id="kD" type="date" min="${ctx.DB.off(0)}" value="${ctx.DB.off(o.def ?? 1)}"></label>${o.times ? `<label><span>${tx(['Time', 'الساعة'])}</span><select id="kT">${o.times.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}</div>` : ''}
     <button type="button" class="btn pri wide" id="kB">${tx(o.btn)}</button><p class="err" id="kE" hidden>${tx(['Please add your name and number.', 'يرجى كتابة الاسم ورقم الهاتف.'])}</p><div class="k-ok" id="kO" hidden></div></div>`
   };
  };
  return {
   render(ctx) { const k = mk(ctx); return `<div class="feat"><div class="head"><p class="kick">${k.tx(F.head[0])}</p><h2>${k.tx(F.head[1])}</h2><p class="lead">${k.tx(F.head[2])}</p></div>${F.html(k)}</div>`; },
   after(ctx) {
    const k = mk(ctx), root = ctx.$('#feature'), $ = ctx.$;
    const mark = key => ctx.$$('[data-k="' + key + '"]', root).forEach(b => { const v = b.dataset.v, y = Array.isArray(st[key]) ? st[key].includes(v) : String(st[key]) === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
    const draw = key => { F.draw && F.draw(k, key); };
    k.draw = draw; k.mark = mark;
    root.onclick = e => {
     const b = e.target.closest('[data-k]'), n = e.target.closest('[data-num] [data-d]');
     if (b) { const key = b.dataset.k, v = b.dataset.v; if (Array.isArray(st[key])) st[key] = st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v].slice(-(F.max?.[key] || 99)); else st[key] = v; mark(key); draw(key); }
     if (n) { const w = n.parentNode, key = w.dataset.num; st[key] = Math.max(+w.dataset.min, Math.min(+w.dataset.max, st[key] + n.dataset.d * w.dataset.step)); w.querySelector('b').textContent = st[key]; draw(key); }
    };
    F.bind && F.bind(k); draw();
    ctx.watch(root);
    const B = $('#kB'); if (B) B.onclick = () => {
     const n = $('#kN').value.trim(), ph = $('#kP').value.replace(/\D/g, ''), okN = n.length > 1, okP = ph.length >= 8;
     $('#kN').classList.toggle('bad', !okN); $('#kP').classList.toggle('bad', !okP); $('#kE').hidden = okN && okP; if (!okN || !okP) return;
     const it = ctx.DB.add(Object.assign({ name: n, phone: ph, date: $('#kD')?.value || ctx.DB.off(0), time: $('#kT')?.value || '', status: C.crm.flow[0].id, source: 'website' }, F.rec(k)));
     const m = `${k.tx(C.name.en ? [C.name.en, C.name.ar] : '')} · ${it.id}\n${n}\n${F.msg(k)}${$('#kD') ? '\n' + it.date + (it.time ? ' ' + it.time : '') : ''}`;
     $('#kO').hidden = false; $('#kO').innerHTML = `<b>✓ ${k.tx(['Received. Your reference is', 'تم الاستلام. رقم الطلب'])} <bdi>${it.id}</bdi></b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(m)}">${k.tx(['Send on WhatsApp', 'إرسال على واتساب'])}</a>`;
    };
   }
  };
 }
};
/* Nova Lux: the short data shape for the bespoke sites */
const LX = o => Object.assign(NOVA(Object.assign({ stats: [], marquee: ['', ''], cats: [], works: [], wall: [], why: [], reviews: [], soc: [], t: {}, big: null }, o, { services: o.services.map(s => [s[0], 'x', 'x.webp', s[1], ['', ''], null, ['', '']]) })), { say: o.say });
const lxSay = (c, o) => { o.services.forEach((s, i) => { if (s[2]) c.services[i].say = P(s[2]); }); return c; };

;const O = {
 key: 'qa', name: ['Atelier Qamaraya', 'أتيليه قمراية'], sub: ['Wedding dresses', 'فساتين زفاف'], title: ['Atelier Qamaraya | Wedding dresses', 'أتيليه قمراية | فساتين زفاف'], phone: '01005554588', rating: 4.9, count: 909,
 services: [['fit', ['Gown fitting', 'بروفة فستان'], ['to try gowns', 'تجربة الفساتين']], ['hold', ['Hold a date', 'حجز تاريخ'], ['to hold my date', 'حجز تاريخي']], ['veil', ['Veils', 'الطرح'], ['to choose a veil', 'اختيار طرحة']], ['alter', ['Adjustments', 'تعديلات'], ['an adjustment', 'تعديل فستان']]],
 visit: { addr: ['Burj Al Bait 2, Teraat Al Shabouri, Shubra El Kheima', 'برج البيت 2، ترعة الشابوري، شبرا الخيمة'], hours: ['Every day until 10 PM', 'يوميًا حتى 10 مساءً'], note: ['', ''], q: '30.1314938,31.281' },
 say: ['I am {name}. My wedding is on {wed} and I would like {svc}. I can come {date} at {time}. My number is {phone}.', 'أنا {name}. زفافي يوم {wed} وأرغب في {svc}. أستطيع الحضور {date}، {time}. رقمي {phone}.'],
 form: { label: ['Request', 'الطلب'], req: true, fields: [['wed', 'd', ['Wedding date', 'تاريخ الزفاف'], { def: 90 }], ['date', 'd', ['Visit', 'الزيارة'], { def: 2, days: 30 }], ['time', 'h', ['Time', 'الساعة'], { list: ['12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '21:00'] }]] },
 crm: {
  prefix: 'QA', start: 1480, item: ['bride', 'عروس'], done: 'back', kpi: ['new', 'fit', 'held', 'out'],
  flow: [['new', 'New bride', 'عروس جديدة'], ['fit', 'Fitting booked', 'موعد بروفة'], ['held', 'Gown held', 'الفستان محجوز'], ['out', 'With the bride', 'مع العروس'], ['back', 'Returned', 'عاد الفستان']],
  sources: 'website instagram facebook referral walkin repeat google', custCol: 'gown', line: ['gown', 'svc'],
  fields: [['wed', 'd', ['Wedding date', 'تاريخ الزفاف'], { card: 1 }], ['gown', 't', ['Gown', 'الفستان'], { card: 1 }], ['meas', 't', ['Bust / waist / hips / height', 'صدر / وسط / أرداف / طول']], ['heel', 't', ['Heel height', 'ارتفاع الكعب']], ['alt', 't', ['Adjustments', 'التعديلات']], ['clean', 's', ['Cleaning', 'التنظيف'], { opts: [['', '—'], ['w', 'At the cleaner', 'في التنظيف'], ['r', 'Ready', 'جاهز']] }], ['dep', 's', ['Security deposit', 'مبلغ التأمين'], { opts: [['', '—'], ['y', 'Received', 'تم الاستلام'], ['b', 'Given back', 'تم رده']] }], ['pick', 't', ['Chosen on the website', 'اختيار الموقع']]],
  w: { v_board: ['Brides', 'العرائس'], newItem: ['+ New bride', '+ عروس جديدة'], v_agenda: ['Fittings', 'البروفات'], v_cust: ['Brides', 'العرائس'] },
  extra: [[['Weddings in the next 30 days', 'أفراح خلال 30 يومًا'], I => I.filter(j => j.wed && j.wed >= DB.off(0) && j.wed <= DB.off(30) && j.status !== 'back').length]],
  msgs: [[['Confirm the fitting', 'تأكيد البروفة'], 'Hello {name}, your fitting at Atelier Qamaraya is {date} at {time}. Please bring the shoes you will wear on the day.', 'أهلًا {name}، موعد البروفة في أتيليه قمراية {date} الساعة {time}. من فضلك أحضري حذاء يوم الزفاف.'], [['Your gown is held', 'الفستان محجوز'], 'Hello {name}, {gown} is now held for your wedding on {wed}. Remaining: {left}.', 'أهلًا {name}، {gown} محجوز الآن لزفافك يوم {wed}. الباقي: {left}.']],
  follow: [7, ['Congratulate her', 'تهنئة العروس'], 'Hello {name}, congratulations again from all of us at Qamaraya. If you have a photograph you love, we would be so happy to see it.', 'أهلًا {name}، ألف مبروك من كل فريق قمراية. لو عندك صورة تحبينها يسعدنا أن نراها.'], print: ['Gown card', 'بطاقة الفستان'],
  seed: [['Aya Samir', '01055505101', 'fit', 1, '18:00', 'fit', 'instagram', { gown: 'Gown I', w: 60 }, 0, 0], ['Menna Hossam', '01055505102', 'hold', 0, '16:30', 'new', 'website', { gown: 'Gown II', w: 95 }, 0, 0], ['Esraa Gamal', '01055505103', 'fit', 3, '19:30', 'new', 'facebook', { w: 120 }, 0, 0], ['Shahd Ashraf', '01055505104', 'hold', -9, '15:00', 'held', 'referral', { gown: 'Gown IV', meas: '92 / 70 / 98 / 163', heel: '7 cm', alt: 'Hem 3 cm', dep: 'y', w: 18 }, 14000, 7000], ['Nourhan Ali', '01055505105', 'hold', -14, '13:30', 'held', 'google', { gown: 'Gown III', meas: '88 / 66 / 94 / 168', dep: 'y', w: 27 }, 16000, 10000], ['Rahma Yasser', '01055505106', 'hold', -30, '12:00', 'out', 'instagram', { gown: 'Gown V', meas: '96 / 76 / 102 / 160', dep: 'y', w: 1 }, 12500, 12500], ['Habiba Osama', '01055505107', 'veil', 2, '15:00', 'fit', 'referral', { gown: 'Cathedral veil', w: 40 }, 2500, 1000], ['Doaa Mahmoud', '01055505108', 'hold', -8, '18:00', 'back', 'repeat', { gown: 'Gown I', clean: 'w', dep: 'b', w: -9 }, 15000, 15000], ['Sara Khaled', '01055505109', 'hold', -30, '16:30', 'back', 'facebook', { gown: 'Gown II', clean: 'r', dep: 'b', w: -31, fu: 1 }, 13500, 13500]]
 }
};
O.crm.seed.forEach(s => { const e = s[7]; if (e.w !== undefined) { const x = new Date(Date.now() + e.w * 864e5); e.wed = new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); delete e.w; } });
const C = lxSay(LX(O), O);

;/* Nova engine v2 - demo store in the browser (localStorage). Website requests land in the CRM at once. */
const DB = (() => {
 const K = (C.key || 'demo') + '2_', day = 864e5;
 const iso = d => { const x = new Date(d); return new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
 const off = n => iso(Date.now() + n * day);
 const get = k => { try { return JSON.parse(localStorage.getItem(K + k)) || []; } catch (e) { return []; } };
 const put = (k, v) => localStorage.setItem(K + k, JSON.stringify(v));
 const P = C.crm.prefix || 'B', N0 = C.crm.start || 1200;
 function seed() {
  if (localStorage.getItem(K + 'seeded')) return;
  const items = (C.crm.seed || []).map((r, i) => {
   const o = Object.assign({ services: [], status: C.crm.flow[0].id, source: 'walkin', notes: '', total: 0, paid: 0, time: '' }, r);
   o.id = P + (N0 + i); o.date = off(r.d || 0); o.created = off((r.d || 0) - (r.c ?? 2)); delete o.d; delete o.c;
   if (o.status === C.crm.doneId) o.doneOn = o.date;
   if (r.fu) { o.followed = o.date; delete o.fu; }
   return o;
  });
  put('items', items); localStorage.setItem(K + 'seeded', '1');
 }
 seed();
 return {
  iso, off,
  items: () => get('items'),
  save: v => put('items', v),
  add(o) { const a = get('items'); const n = Object.assign({ id: P + (N0 + a.length + 40 + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: C.crm.flow[0].id, total: 0, paid: 0, notes: '', services: [] }, o); a.unshift(n); put('items', a); return n; },
  reset() { Object.keys(localStorage).filter(k => k.startsWith(K)).forEach(k => localStorage.removeItem(k)); seed(); }
 };
})();

;/* Nova Lux core. Page text is English in the HTML with its Arabic beside it in data-ar. Everything specific to a site is in page.js and data.js */
document.documentElement.classList.add('js');
const LUX = (() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, LK = C.key + '_lang', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || 'en'; if (lang !== 'ar') lang = 'en';
const hooks = [], scenes = [], tx = a => Array.isArray(a) ? a[lang === 'ar' ? 1 : 0] : a, nm = o => o ? (lang === 'ar' ? o.ar ?? o.en : o.en) : '';
const U = {
 svc: ['a visit', 'زيارة'], fPick: ['Your choice', 'اختيارك'], bad: ['Please add your name and a number we can reach.', 'من فضلك اكتب اسمك ورقمًا نصل إليك عليه.'],
 send: ['Send request', 'إرسال الطلب'], fine: ['We reply on WhatsApp or by phone. Nothing is paid online.', 'نرد على واتساب أو بالهاتف. لا يوجد دفع إلكتروني.'], notes: ['Anything we should know? (optional)', 'هل هناك ما نحتاج أن نعرفه؟ (اختياري)'],
 okT: ['Thank you. It is with us.', 'شكرًا لك. وصلنا طلبك.'], okP: ['We will confirm with you shortly. For a faster answer, send the same request on WhatsApp.', 'سنؤكد معك قريبًا. وللرد الأسرع أرسل الطلب نفسه على واتساب.'], okW: ['Send on WhatsApp', 'إرسال على واتساب'], again: ['Make another request', 'طلب آخر'], ref: ['Reference', 'رقم الطلب'], hello: ['Hello, a new request from the website', 'السلام عليكم، طلب جديد من الموقع'], name: ['your name', 'اسمك'], phone: ['mobile number', 'رقم الهاتف'], any: ['any time', 'أي وقت'], nameL: ['Name', 'الاسم'], choice: ['Request', 'الطلب']
};
const wa = m => `https://wa.me/${C.wa}?text=${encodeURIComponent(m)}`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* language */
function split(el) {
 let i = 0; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.append(' '); return; } const s = document.createElement('span'), t = document.createElement('i'); s.className = 'w'; t.style.setProperty('--i', i++); t.textContent = w; s.append(t); f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SVG') walk(c); }); };
 walk(el);
}
function setLang(l) {
 lang = l; H.lang = l; H.dir = l === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(LK, l);
 $$('[data-ar]').forEach(e => { if (e._en === undefined) e._en = e.innerHTML; e.innerHTML = l === 'ar' ? e.dataset.ar : e._en; if (e.hasAttribute('data-split')) split(e); });
 [['alt', 'arAlt'], ['aria-label', 'arLabel']].forEach(([a, d]) => $$(`[data-${d.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}]`).forEach(e => { const k = '_' + d; if (e[k] === undefined) e[k] = e.getAttribute(a) || ''; e.setAttribute(a, l === 'ar' ? e.dataset[d] : e[k]); }));
 $$('[data-lang]').forEach(b => { b.textContent = l === 'ar' ? 'English' : 'العربية'; b.lang = l === 'ar' ? 'en' : 'ar'; });
 document.title = nm(C.title); $$('[data-crm]').forEach(a => a.href = 'crm.html?lang=' + l); $$('[data-wa]').forEach(a => a.href = wa(tx(a.dataset.wa ? JSON.parse(a.dataset.wa) : ['Hello, I have a question.', 'السلام عليكم، لدي سؤال.'])));
 booking(); hooks.forEach(f => f(l)); requestAnimationFrame(tick);
}

/* reveals and films */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .05 });
const watch = (r = document) => $$('[data-rv],[data-split],[data-img],[data-line]', r).forEach(e => seen.observe(e));
const film = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = innerWidth < 900 ? v.dataset.src.replace('.mp4', '-m.mp4') : v.dataset.src; if (!still) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '220px 0px' });
const films = (r = document) => $$('video[data-src]', r).forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; film.observe(v); });

/* scroll scenes: smoothed progress, no hijacked scrolling */
function scene(el, fn, { pin = true } = {}) { if (typeof el === 'string') el = $(el); if (!el) return; scenes.push({ el, fn, pin, p: -1 }); }
let run = false, lastY = -1;
const goal = s => { const r = s.el.getBoundingClientRect(), v = innerHeight; return s.pin ? Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - v))) : Math.min(1, Math.max(0, (v - r.top) / (v + r.height))); };
function tick() {
 let busy = false; for (const s of scenes) { const g = goal(s); if (s.p < 0 || still) s.p = g; else { const d = g - s.p; if (Math.abs(d) > .0004) { s.p += d * .11; busy = true; } else s.p = g; } if (s.l !== s.p) { s.l = s.p; s.fn(s.p); } }
 run = busy; if (busy) requestAnimationFrame(tick);
}
const kick = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
$$('[data-par]').forEach(e => scene(e.parentElement, p => { e.style.transform = `translate3d(0,${((p - .5) * -100 * e.dataset.par).toFixed(2)}%,0) scale(${1 + Math.abs(e.dataset.par)})`; }, { pin: false }));
const top = $('.top'), bar = $('.pbar');
addEventListener('scroll', () => { const y = scrollY; if (top) { top.classList.toggle('solid', y > innerHeight * .7); top.classList.toggle('hide', y > lastY + 4 && y > 300 && !H.classList.contains('menu-on')); if (y < lastY - 4) top.classList.remove('hide'); } if (bar) bar.classList.toggle('on', y > innerHeight * .8 && !nearBook()); lastY = y; kick(); }, { passive: true });
const nearBook = () => { const b = $('#book'); if (!b) return false; const r = b.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > 120; };
addEventListener('resize', () => { scenes.forEach(s => s.l = undefined); kick(); });
const to = s => { const e = typeof s === 'string' ? $(s) : s; if (e) e.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };

/* menu */
const mb = $('#menuBtn'), setMenu = o => { H.classList.toggle('menu-on', o); mb.setAttribute('aria-expanded', o); };
if (mb) { mb.onclick = () => setMenu(!H.classList.contains('menu-on')); $$('.menu a[href^="#"]').forEach((a, i) => { a.style.setProperty('--n', i); }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1) { e.preventDefault(); if (mb) setMenu(false); to(a.getAttribute('href')); } const l = e.target.closest('[data-lang]'); if (l) { setLang(lang === 'ar' ? 'en' : 'ar'); watch(); } const v = e.target.closest('[data-view]'); if (v) openView(v); });

/* viewer */
let V, set = [], at = 0;
function openView(el) {
 if (!V) { V = document.createElement('div'); V.className = 'view'; V.setAttribute('role', 'dialog'); V.innerHTML = '<img alt=""><p></p><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">←</button><button class="n" aria-label="Next">→</button>'; document.body.append(V); V.onclick = e => { const c = e.target.className; if (c === 'p') show(-1); else if (c === 'n') show(1); else if (e.target.tagName !== 'IMG') V.classList.remove('on'); }; let sx = 0; V.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); V.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show((d < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1)); }); }
 set = $$(`[data-view="${el.dataset.view}"]`); at = set.indexOf(el); V.classList.add('on'); show(0);
}
function show(d) { at = (at + d + set.length) % set.length; const e = set[at], im = e.tagName === 'IMG' ? e : $('img', e), i = $('img', V); i.classList.add('sw'); setTimeout(() => { i.src = e.dataset.full || im.currentSrc || im.src; i.alt = im.alt; $('p', V).textContent = im.alt; i.onload = () => i.classList.remove('sw'); }, d ? 260 : 0); }
addEventListener('keydown', e => { if (e.key === 'Escape') { V?.classList.remove('on'); if (mb) setMenu(false); } if (V?.classList.contains('on')) { if (e.key === 'ArrowRight') show(lang === 'ar' ? -1 : 1); if (e.key === 'ArrowLeft') show(lang === 'ar' ? 1 : -1); } });

/* booking, written as a sentence */
const long = d => d ? new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '…';
const day = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => d === DB.off(0) ? tx(['today', 'اليوم']) : d === DB.off(1) ? tx(['tomorrow', 'غدًا']) : new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', o);
let pick = null;
const F = () => $('#bookForm');
function control(k, old) {
 if (k === 'name') return `<input type="text" name="name" autocomplete="name" aria-label="${tx(U.nameL)}" placeholder="${tx(U.name)}" value="${esc(old.name)}">`;
 if (k === 'phone') return `<input type="tel" name="phone" autocomplete="tel" inputmode="tel" dir="ltr" aria-label="${tx(U.phone)}" placeholder="${tx(U.phone)}" value="${esc(old.phone)}">`;
 if (k === 'svc') return `<select name="svc" aria-label="${nm(C.form.svcLabel)}">${C.services.map(s => `<option value="${s.id}" ${old.svc === s.id ? 'selected' : ''}>${nm(s.say || s)}</option>`).join('')}</select>`;
 const f = C.form.fields.find(x => x.k === k); if (!f) return ''; const v = old[k] ?? (f.type === 'date' ? DB.off(f.def ?? 1) : f.def ?? '');
 if (f.type === 'date' && f.days) return `<select name="${k}" aria-label="${nm(f)}">${Array.from({ length: f.days }, (_, i) => DB.off(i + (f.from || 0))).map(x => `<option value="${x}" ${x === v ? 'selected' : ''}>${day(x)}</option>`).join('')}</select>`;
 if (f.type === 'date') return `<span class="dt"><b>${long(v)}</b><input type="date" name="${k}" aria-label="${nm(f)}" min="${DB.off(0)}" value="${v}"></span>`;
 if (f.type === 'select' || f.type === 'times') { const O = f.type === 'times' ? [{ v: '', en: U.any[0], ar: U.any[1] }, ...f.list.map(t => ({ v: t, en: t, ar: t }))] : f.opts; return `<select name="${k}" aria-label="${nm(f)}">${O.map(o => `<option value="${o.v}" ${String(v) === String(o.v) ? 'selected' : ''}>${nm(o)}</option>`).join('')}</select>`; }
 return `<input type="${f.type || 'text'}" name="${k}" aria-label="${nm(f)}" ${f.type === 'date' ? `min="${DB.off(0)}"` : ''} placeholder="${esc(nm(f.ph) || nm(f))}" value="${esc(v)}">`;
}
function booking() {
 const f = F(); if (!f) return; const old = {}; if (f.elements.name) new FormData(f).forEach((v, k) => old[k] = v);
 f.noValidate = true; f.innerHTML = `<div class="picked" hidden><span></span><button type="button" aria-label="×">×</button></div><p class="say">${tx(C.say).replace(/\{(\w+)\}/g, (_, k) => control(k, old))}</p>
 <label class="say-n"><span>${tx(U.notes)}</span><textarea name="notes" rows="1">${esc(old.notes)}</textarea></label><p class="err" hidden>${tx(U.bad)}</p><button class="send" type="submit">${tx(U.send)}</button><p class="fine">${tx(U.fine)}</p>`;
 $('.picked button', f).onclick = () => { pick = null; showPick(); }; showPick();
 $$('.dt input', f).forEach(i => { i.onchange = () => { i.previousElementSibling.textContent = long(i.value); }; i.onclick = () => { try { i.showPicker(); } catch {} }; });
 f.onsubmit = e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(f)), n = (d.name || '').trim(), ph = (d.phone || '').replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g, ''); const a = n.length > 1, b = ph.length >= 8;
  f.elements.name.classList.toggle('bad', !a); f.elements.phone.classList.toggle('bad', !b); $('.err', f).hidden = a && b; if (!a || !b) { (a ? f.elements.phone : f.elements.name).focus({ preventScroll: false }); return; }
  const r = { name: n, phone: ph, services: d.svc ? [d.svc] : [], source: 'website', notes: (d.notes || '').trim(), pick: pick ? pick.text[0] : '' }; C.form.fields.forEach(x => r[x.k] = x.type === 'number' ? +d[x.k] || 0 : d[x.k] ?? ''); if (pick?.rec) Object.assign(r, pick.rec);
  const it = DB.add(r), L = [`${tx(U.hello)} (${it.id})`, `${tx(U.nameL)}: ${n}`]; if (d.svc) L.push(`${tx(U.choice)}: ${nm(C.services.find(s => s.id === d.svc))}`); C.form.fields.forEach(x => { const v = d[x.k]; if (v) L.push(`${nm(x)}: ${x.opts ? nm(x.opts.find(o => o.v === v)) : x.type === 'date' ? new Date(v + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : v}`); }); if (pick) L.push(`${tx(U.fPick)}: ${tx(pick.text)}`); if (r.notes) L.push(r.notes);
  const o = $('#bookDone'); o.innerHTML = `<h3>${tx(U.okT)}</h3><p>${tx(U.okP)}</p><p class="ref">${tx(U.ref)} <bdi>${it.id}</bdi></p><div class="row"><a class="send" id="okWa" target="_blank" rel="noopener" href="${wa(L.join('\n'))}">${tx(U.okW)}</a><button type="button" class="go" id="okAgain">${tx(U.again)}</button></div>`; o.hidden = false; f.hidden = true; pick = null;
  $('#okAgain').onclick = () => { o.hidden = true; f.reset(); f.hidden = false; f.elements.name.value = ''; f.elements.phone.value = ''; showPick(); };
 };
}
function showPick() { const p = $('.picked', F()); if (!p) return; p.hidden = !pick; if (pick) $('span', p).textContent = `${tx(U.fPick)}: ${tx(pick.text)}`; }
/* send a choice made anywhere on the page to the booking sentence */
function reserve(vals = {}, text, rec) { const f = F(); if (f.hidden) $('#okAgain')?.click(); Object.entries(vals).forEach(([k, v]) => { const e = f.elements[k]; if (e) { e.value = v; e.onchange?.(); } }); if (text) { pick = { text, rec }; showPick(); } to('#book'); }

/* map waits until it is near, then fades in */
const mp = $('.map iframe'); if (mp) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); mp.onload = () => mp.classList.add('on'); mp.src = `https://www.google.com/maps?q=${C.visit.q}&z=16&output=embed&hl=${lang}`; } }, { rootMargin: '400px' }).observe(mp);

function start() {
 setLang(lang); films();
 const first = !H.classList.contains('seen'), hold = first && !still ? 1700 : 0; try { sessionStorage.setItem(C.key + '_in', 1); } catch {}
 let gone = false; const go = () => { if (gone) return; gone = true; H.classList.add('ready'); watch(); tick(); };
 if (!first) return go();
 /* the intro stays until the first photograph is ready, but never longer than about three seconds after this file arrives */
 const im = $('main img'), later = () => setTimeout(go, Math.max(0, hold - performance.now())); (im?.decode ? im.decode() : Promise.resolve()).then(later, later); setTimeout(go, Math.max(hold - performance.now(), 3200));
}
return { $, $$, day, tx, nm, wa, esc, scene, hooks, reserve, to, watch, films, start, still, tick: kick, get lang() { return lang; } };
})();

;(() => {
const { $, $$, tx, day, scene, reserve, to, start, hooks } = LUX;
const im = $('.train img'), t1 = $('.t1'), t2 = $('.t2');
scene('.train', p => { const h = im.getBoundingClientRect(), vh = $('.train .stage').clientHeight, e = Math.min(1, p / .92), span = Math.max(0, im.offsetHeight - vh), x = im.offsetWidth - innerWidth; im.style.transform = `translate3d(${(-x * .42).toFixed(1)}px,${(-span * e).toFixed(1)}px,0)`; t1.style.opacity = Math.max(0, 1 - p * 3.4); t2.classList.toggle('on', p > .58); });
const run = $('#run'); scene('.gowns', p => { if (innerWidth < 900) return; const x = Math.max(0, run.scrollWidth - innerWidth); run.style.transform = `translate3d(${(LUX.lang === 'ar' ? 1 : -1) * x * p}px,0,0)`; $('.pr').style.transform = `scaleX(${p.toFixed(4)})`; });
/* wedding date */
const G = ['I', 'II', 'III', 'IV', 'V'], iso = d => { const x = new Date(d); return new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }, add = (s, n) => iso(new Date(s + 'T12:00').getTime() + n * 864e5);
let g = 'I', w = DB.off(90), m = w.slice(0, 7) + '-01'; const now = DB.off(0), full = { weekday: 'long', day: 'numeric', month: 'long' };
const steps = () => [['Fitting', 'البروفة', -21], ['Collect the gown', 'استلام الفستان', -2], ['The wedding', 'الزفاف', 0], ['Bring it back', 'إعادة الفستان', 2]].map(s => ({ n: [s[0], s[1]], d: add(w, s[2]), big: !s[2] })).filter(s => s.d >= now);
function cal() {
 const lc = LUX.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', a = new Date(m + 'T12:00'), first = (a.getDay() + 1) % 7, n = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), marks = steps().map(s => s.d); $('#cn').textContent = a.toLocaleDateString(lc, { month: 'long', year: 'numeric' });
 $('#cw').innerHTML = [6, 0, 1, 2, 3, 4, 5].map(i => `<span>${new Date(2026, 0, 4 + i).toLocaleDateString(lc, { weekday: 'short' })}</span>`).join('');
 $('#cd').innerHTML = '<i></i>'.repeat(first) + Array.from({ length: n }, (_, i) => { const d = m.slice(0, 8) + String(i + 1).padStart(2, '0'); return `<button type="button" data-d="${d}" ${d <= now ? 'disabled' : ''} class="${d === w ? 'w' : marks.includes(d) ? 'm' : ''}" ${d === w ? 'aria-current="date"' : ''}>${i + 1}</button>`; }).join(''); $('#cp').disabled = m.slice(0, 7) <= now.slice(0, 7); $('#cp').style.opacity = $('#cp').disabled ? .25 : 1;
 $('#gs').innerHTML = G.map(x => `<button type="button" data-gs="${x}" class="${x === g ? 'on' : ''}" aria-pressed="${x === g}" aria-label="Gown ${x}">${x}</button>`).join('');
 $('#plan').innerHTML = steps().map(s => `<li class="${s.big ? 'big' : ''}"><span>${tx(s.n)}</span><b>${day(s.d, full)}</b></li>`).join('');
}
const move = n => { const a = new Date(m + 'T12:00'); a.setMonth(a.getMonth() + n); m = iso(a).slice(0, 7) + '-01'; cal(); }; $('#cp').onclick = () => move(-1); $('#cx').onclick = () => move(1);
$('#cd').onclick = e => { const b = e.target.closest('[data-d]'); if (b && !b.disabled) { w = b.dataset.d; cal(); } }; $('#gs').onclick = e => { const b = e.target.closest('[data-gs]'); if (b) { g = b.dataset.gs; cal(); } };
$$('[data-g]').forEach(b => b.onclick = () => { g = b.dataset.g; cal(); to('#date'); });
$('#dB').onclick = () => reserve({ svc: 'hold', wed: w }, ['Gown ' + g + ', held for the wedding', 'الفستان ' + g + '، محجوز ليوم الزفاف'], { gown: 'Gown ' + g });
hooks.push(cal); start();
})();
