(() => {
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
