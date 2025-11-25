// Navigation
function navigateTo(sectionId) {
    // Update active section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick').includes(sectionId)) {
            link.classList.add('active');
        }
    });

    window.scrollTo(0, 0);
}

// Render Content
document.addEventListener('DOMContentLoaded', () => {
    renderProfile();
    renderEducation();
    renderProjects();
    renderExperience();
    renderBooks();
});

function renderProfile() {
    document.getElementById('profile-summary').textContent = resumeData.profile.summary;
}

function renderEducation() {
    const container = document.getElementById('education-list');
    resumeData.education.forEach(edu => {
        const div = document.createElement('div');
        div.className = 'detail-item';
        div.innerHTML = `
            <div class="detail-title">${edu.school}</div>
            <div class="detail-meta">${edu.period}</div>
            <div class="detail-desc">${edu.degree}</div>
            ${edu.note ? `<div class="detail-desc" style="color: var(--text-gray); font-size: 14px;">${edu.note}</div>` : ''}
        `;
        container.appendChild(div);
    });
}

function renderProjects() {
    const container = document.getElementById('projects-list');
    resumeData.projects.forEach(project => {
        const div = document.createElement('div');
        div.className = 'detail-item';
        div.innerHTML = `
            <div class="detail-title">${project.name}</div>
            <div class="detail-desc">${project.description}</div>
            <span class="tag">${project.stack}</span>
        `;
        container.appendChild(div);
    });
}

function renderExperience() {
    const container = document.getElementById('experience-list');
    resumeData.experience.forEach(exp => {
        const div = document.createElement('div');
        div.className = 'detail-item';
        div.innerHTML = `
            <div class="detail-title">${exp.role} <span style="font-weight: 400; color: var(--text-gray);">at ${exp.company}</span></div>
            <div class="detail-meta">${exp.period}</div>
            <div class="detail-desc">${exp.description}</div>
        `;
        container.appendChild(div);
    });
}

function renderBooks() {
    renderBookList('authored-list', resumeData.books.authored);
    renderBookList('translated-list', resumeData.books.translated);
    renderBookList('reviewed-list', resumeData.books.reviewed);
}

function renderBookList(containerId, books) {
    const container = document.getElementById(containerId);
    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'detail-item';
        // Parse book string if possible (Title (Publisher, Date))
        // Regex to separate title and meta
        const match = book.match(/(.*)\s\((.*)\)$/);
        let title = book;
        let meta = '';

        if (match) {
            title = match[1];
            meta = match[2];
        }

        div.innerHTML = `
            <div class="detail-title">${title}</div>
            ${meta ? `<div class="detail-meta">${meta}</div>` : ''}
        `;
        container.appendChild(div);
    });
}
