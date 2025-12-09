const form = document.getElementById('resumeForm');
const preview = document.getElementById('resumePreview');
const downloadBtn = document.getElementById('downloadBtn');

const placeholder = {
    fullName: 'Your Name',
    headline: 'Professional Title',
    summary: 'Create a concise paragraph that highlights your focus, the scale of work you handle, and the measurable outcomes you deliver.',
    location: 'City, Country · portfolio.com',
};

const toList = (value = '') =>
    value.split(/\n|,/)
        .map(item => item.replace(/^[-\u2022\u2023\u25E6\u2043\s]+/, '').trim())
        .filter(Boolean);

const renderListSection = (label, items) => {
    if (!items.length) return '';
    const lis = items.map(item => `<li>${item}</li>`).join('');
    return `<section><h3>${label}</h3><ul>${lis}</ul></section>`;
};

const collectExperience = data => [0, 1, 2].map(idx => ({
    role: data.get(`role${idx}`) || '',
    company: data.get(`company${idx}`) || '',
    period: data.get(`period${idx}`) || '',
    summary: data.get(`summary${idx}`) || '',
    bullets: toList(data.get(`bullets${idx}`) || ''),
})).filter(block => block.role || block.company || block.summary || block.bullets.length);

const renderExperience = entries => {
    if (!entries.length) {
        return `<section><h3>Experience</h3><p>Outline your key roles to showcase impact.</p></section>`;
    }

    return `<section>
        <h3>Experience</h3>
        ${entries.map(entry => `
            <div class="experience-entry">
                <header>
                    <div>
                        <div>${entry.role || ''}</div>
                        <span>${entry.company || ''}</span>
                    </div>
                    <span>${entry.period || ''}</span>
                </header>
                <p>${entry.summary || ''}</p>
                ${entry.bullets.length ? `<ul>${entry.bullets.map(bullet => `<li>${bullet}</li>`).join('')}</ul>` : ''}
            </div>
        `).join('')}
    </section>`;
};

function renderResume() {
    if (!form || !preview) return;
    const data = new FormData(form);
    const experience = collectExperience(data);

    preview.innerHTML = `
        <header class="resume-header">
            <div>
                <h1>${data.get('fullName') || placeholder.fullName}</h1>
                <p class="resume-role">${data.get('headline') || placeholder.headline}</p>
            </div>
            <div class="contact">
                <div>${data.get('email') || ''}</div>
                <div>${data.get('phone') || ''}</div>
                <div>${data.get('location') || placeholder.location}</div>
            </div>
        </header>
        <div class="resume-columns">
            <aside class="resume-left">
                <section>
                    <h3>Profile</h3>
                    <p>${data.get('summary') || placeholder.summary}</p>
                </section>
                ${renderListSection('Core Skills', toList(data.get('skills') || ''))}
                ${renderListSection('Education', toList(data.get('education') || ''))}
                ${renderListSection('Certifications', toList(data.get('certifications') || ''))}
                ${renderListSection('Languages', toList(data.get('languages') || ''))}
            </aside>
            <section class="resume-right">
                ${renderExperience(experience)}
                ${renderListSection('Projects', toList(data.get('projects') || ''))}
            </section>
        </div>
    `;
}

form?.addEventListener('input', renderResume);
form?.addEventListener('submit', event => event.preventDefault());

downloadBtn?.addEventListener('click', () => {
    window.print();
});

renderResume();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-shell nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            nav.classList.remove('open');
        }
    });
}
