import fs from 'node:fs';
import { chromium } from 'playwright';
import { contacts, resumes } from './content.mjs';

const dir = new URL('.', import.meta.url);
const font = (file) => `data:font/woff2;base64,${fs.readFileSync(new URL(`fonts/${file}`, dir)).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `
@font-face { font-family: "Source Sans 3"; font-weight: 200 900; src: url(${font('latin.woff2')}) format("woff2") }
@font-face { font-family: "Source Sans 3"; font-style: italic; font-weight: 200 900; src: url(${font('latin-italic.woff2')}) format("woff2") }
@page { size: A4; margin: 14mm 16mm }
body { margin: 0; color: #252525; font-family: "Source Sans 3", "Segoe UI", Arial, sans-serif; font-size: 10.5pt; line-height: 1.32; -webkit-font-smoothing: antialiased }
h1, h2, h3 { font-weight: 600; line-height: 1.25; color: #171717; break-after: avoid }
p { margin: 0; orphans: 3; widows: 3 }
p + p { margin-top: 4pt }
b { font-weight: 600 }
a { color: inherit; text-decoration: none }
header { text-align: center; margin-bottom: 10pt }
h1 { margin: 0; font-size: 25pt; letter-spacing: -0.02em }
.role { color: #555; font-size: 12pt; margin: 3pt 0 5pt }
.contact { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px 20px; list-style: none; padding: 0; margin: 2pt 0; font-size: 9.5pt }
section { margin-top: 12pt }
h2 { margin: 0 0 6pt; font-size: 13pt }
.entries { list-style: none; padding: 0; margin: 0 }
.entry { display: grid; grid-template-columns: 62pt minmax(0, 1fr); gap: 12pt; break-inside: avoid }
.entry + .entry { margin-top: 8pt }
.dates { text-align: right; color: #555; font-size: 9.5pt; font-variant-numeric: tabular-nums }
.period { font-weight: 600 }
.period span { display: block }
h3 { font-size: 11pt; margin: 0 0 4pt }
h3 small { font-size: inherit; font-weight: 400 }
.institution { color: #555; font-size: 9.5pt }
.skills { margin: 0; padding-left: 12pt }
.skills li + li { margin-top: 2pt }
footer { margin-top: 8pt; text-align: right; color: #666; font-size: 8.5pt }
`;

function html(r) {
  return `<!doctype html><html lang="${r.lang}"><head><meta charset="utf-8">
<title>${esc(r.name)} - ${esc(r.role)}</title><style>${css}</style></head><body>
<header>
  <h1>${esc(r.name)}</h1>
  <p class="role">${esc(r.role)}</p>
  <ul class="contact">${contacts.map((c) => `<li><a href="${c.href}">${esc(c.text)}</a></li>`).join('')}</ul>
</header>
<section>${r.about.map((p) => `<p>${p}</p>`).join('')}</section>
<section>
  <h2>${esc(r.experienceName)}</h2>
  <ul class="entries">${r.experiences
    .map(
      (e) => `<li class="entry">
    <div class="dates"><div class="period"><span>${esc(e.start)}</span><span>${esc(e.end)}</span></div></div>
    <div><h3>${e.title}</h3>${e.about.map((p) => `<p>${p}</p>`).join('')}</div>
  </li>`
    )
    .join('')}</ul>
</section>
<section><h2>${esc(r.projectsName)}</h2>${r.projects.map((p) => `<p>${p}</p>`).join('')}</section>
<section><h2>${esc(r.skillsName)}</h2><ul class="skills">${r.skills
    .map((s) => `<li><b>${esc(s.area)}:</b> ${esc(s.items)}</li>`)
    .join('')}</ul></section>
<section>
  <h2>${esc(r.educationName)}</h2>
  <ul class="entries">${r.education
    .map(
      (e) => `<li class="entry">
    <div class="dates">${esc(e.date)}</div>
    <div><h3>${esc(e.title)}</h3><p class="institution">${esc(e.institution)}</p></div>
  </li>`
    )
    .join('')}</ul>
</section>
<footer>${esc(r.updated)}</footer>
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const r of Object.values(resumes)) {
  await page.setContent(html(r), { waitUntil: 'load' });
  await page.pdf({ path: new URL(`../public/${r.file}`, dir).pathname, format: 'A4', preferCSSPageSize: true });
  console.log(`public/${r.file}`);
}
await browser.close();
