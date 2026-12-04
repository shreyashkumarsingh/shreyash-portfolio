// Builds the story pages and the résumé dialog from content.js.
import { profile, internships, projects, skills, education } from './content.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const a = (href, text, cls = '') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const list = items => '<ul class="points">' + items.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
const chips = items => '<ul class="chips">' + items.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
const links = items => '<div class="links">' + items.map(([t, u]) => a(u, t, 'btn')).join('') + '</div>';
const phone = () => profile.phone ? '<button class="btn phone" type="button">Show phone number</button>' : '';

// Order matters: index = particle shape number in shapes.js
export const ORDER = ['', 'isro', 'nic', 'focusflow', 'supportdesk', 'nexthire', 'skills', 'contact'];
export const SIDE = [0, 1, -1, 1, -1, 1, -1, 0]; // where the shape sits on desktop: 1 right, -1 left

const work = Object.fromEntries([...internships, ...projects].map(w => [w.id, w]));
export const label = id => work[id]?.short ?? ({ skills: 'Skills and education', contact: 'Contact' })[id];

function story(id) {
  const side = SIDE[ORDER.indexOf(id)] === 1 ? 'left' : 'right';
  const w = work[id];
  let body;
  if (w) {
    body = `<p class="meta">${esc(w.meta)}</p><h2>${esc(w.title)}</h2><p>${esc(w.blurb)}</p>${chips(w.stack)}${links(w.links)}
      <details><summary>All details</summary>${w.role ? `<p><b>${esc(w.role)}</b><br>${esc(w.when)}, ${esc(w.where)}</p>` : ''}${list(w.points)}</details>`;
  } else if (id === 'skills') {
    body = `<p class="meta">The toolkit</p><h2>One galaxy of tools</h2>
      <p>B.Tech in Computer Science &amp; Communication Engineering, KIIT University. CGPA 8.10, class of 2027.</p>
      <dl>${skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      <details><summary>Education</summary>${education.map(([s, v]) => `<p><b>${esc(s)}</b><br>${esc(v)}</p>`).join('')}</details>`;
  } else {
    body = `<h2 class="sr">Say hi</h2><div class="links">${a('mailto:' + profile.email, profile.email, 'btn solid')}
      ${a(profile.linkedin, 'LinkedIn', 'btn')}${a(profile.github, 'GitHub', 'btn')}${phone()}</div>`;
  }
  return `<section id="story-${id}" class="${id === 'contact' ? 'hero' : side}"><div class="c">${body}</div></section>`;
}

function resume() {
  const job = w => `<h4>${esc(w.org ?? w.title)}</h4>
    <p class="s">${w.role ? `${esc(w.role)}. ${esc(w.when)}, ${esc(w.where)}` : esc(w.stack.join(', '))}</p>${links(w.links)}${list(w.points)}`;
  return `<div class="sheet"><div class="sheethead"><a class="btn" href="${profile.resume}" download>Download PDF</a><button class="btn" id="cvclose" type="button">Close</button></div>
    <h2>${esc(profile.name)}</h2>
    <div class="links">${a('mailto:' + profile.email, profile.email)}${a(profile.linkedin, 'LinkedIn')}${a(profile.github, 'GitHub')}${phone()}</div>
    <p>${esc(profile.summary)}</p>
    <h3>Internships</h3>${internships.map(job).join('')}
    <h3>Projects</h3>${projects.map(job).join('')}
    <h3>Technical skills</h3>${skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('')}
    <h3>Education</h3>${education.map(([s, v]) => `<h4>${esc(s)}</h4><p>${esc(v)}</p>`).join('')}</div>`;
}

export function renderPages() {
  document.querySelector('#brand').textContent = profile.name;
  document.querySelector('#srname').textContent = `${profile.name}, full stack engineer`;
  document.querySelector('#stories').innerHTML = ORDER.slice(1).map(story).join('');
  const dialog = document.querySelector('#cv');
  dialog.innerHTML = resume();
  const open = () => { dialog.showModal(); dialog.querySelector('.sheet').scrollTop = 0; };
  document.querySelector('#cvbtn').onclick = open;
  dialog.querySelector('#cvclose').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  document.querySelectorAll('.phone').forEach(b => (b.onclick = () => (b.textContent = profile.phone)));
}

// ---------- the question menu ----------
const choice = (name, hint, view, go) => ({ name, hint, view, go });
export const MENUS = {
  '': { q: 'What would you like to see about me?', items: [
    choice('My projects', 'Three AI products', 'focusflow', 'projects'),
    choice('My internships', 'ISRO and NIC', 'isro', 'internships'),
    choice('Skills and education', 'The toolkit', 'skills', 'skills'),
    choice('Contact me', 'Say hi', 'contact', 'contact')] },
  projects: { q: 'Which project?', items: projects.map(p => choice(p.short, p.choice, p.id, p.id)) },
  internships: { q: 'Which internship?', items: internships.map(p => choice(p.short, p.choice, p.id, p.id)) }
};
export const GROUPS = [internships.map(w => w.id), projects.map(w => w.id)];
