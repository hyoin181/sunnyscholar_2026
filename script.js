document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderAbout();
  renderCareer();
  renderProjects();
  renderBlog();

  // Parse hash to load initial tab, default to about
  handleRoute(window.location.hash);
});

window.addEventListener('hashchange', () => {
  handleRoute(window.location.hash);
});

function handleRoute(hashString) {
  const hash = hashString.replace('#', '') || 'about';
  
  if (hash.startsWith('post-')) {
    const postId = parseInt(hash.split('-')[1]);
    renderPost(postId);
    activateTab('post');
  } else if (hash.startsWith('project-')) {
    const projectId = parseInt(hash.split('-')[1]);
    renderProjectDetail(projectId);
    activateTab('project-detail');
  } else {
    activateTab(hash);
  }
}

function initNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      // e.preventDefault(); Let hashchange event handle it
    });
  });

  const logo = document.getElementById('logo');
  logo.addEventListener('click', (e) => {
    // e.preventDefault();
  });
}

function activateTab(targetId) {
  // Update nav tabs (post/project view doesn't have a specific nav tab, but we can highlight parent if we want)
  let navTarget = targetId;
  if (targetId === 'post') navTarget = 'blog';
  if (targetId === 'project-detail') navTarget = 'project';
  
  document.querySelectorAll('.nav-tab').forEach(tab => {
    if (tab.getAttribute('data-target') === navTarget) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  // Update views
  document.querySelectorAll('.view-section').forEach(section => {
    if (section.id === `view-${targetId}`) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });
  
  window.scrollTo(0, 0);
}

function renderAbout() {
  const container = document.getElementById('about-content');
  const { name, role, bio, skills, avatar } = portfolioData.profile;
  
  container.innerHTML = `
    <img src="${avatar || 'profile.jpg'}" alt="${name}" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 24px; border: 1px solid var(--color-slate-200); box-shadow: var(--shadow-hover);" onerror="this.style.display='none'">
    <h1 class="text-display" style="margin-bottom: 8px;">안녕하세요, ${name}입니다.</h1>
    <p class="text-title text-slate-500" style="margin-bottom: 32px;">${role}</p>
    
    <h2>소개</h2>
    <p>${bio}</p>
    
    <h2>기술 스택</h2>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${skills.map(skill => `<span class="badge active">${skill}</span>`).join('')}
    </div>
  `;
}

function renderCareer() {
  const container = document.getElementById('career-content');
  if(!container) return; // safe check
  
  const html = portfolioData.career.map(item => `
    <div class="timeline-item">
      <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;">
        <h3 class="text-heading">${item.company}</h3>
        <span class="text-caption text-slate-500">${item.period}</span>
      </div>
      <p class="text-title text-slate-600" style="margin-bottom: 12px;">${item.role}</p>
      <p class="text-body" style="margin-bottom: 16px;">${item.description}</p>
      <div style="display: flex; gap: 6px;">
        ${item.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = html;
}

function renderProjects() {
  const container = document.getElementById('project-content');
  
  const html = portfolioData.projects.map(project => `
    <a href="#project-${project.id}" class="card interactive" style="text-decoration: none; display: block;">
      <img src="${project.cover}" alt="${project.title}" class="cover" />
      <h3 class="text-title" style="color: var(--color-ink); margin-bottom: 8px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${project.title}</h3>
      <p class="text-body text-slate-600">${project.summary}</p>
    </a>
  `).join('');
  
  container.innerHTML = html;
}

function renderBlog() {
  const container = document.getElementById('blog-content');
  
  const html = portfolioData.blog.map(post => `
    <a href="#post-${post.id}" class="card interactive" style="text-decoration: none; display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span class="badge">${post.category}</span>
        <span class="text-caption text-slate-500">${post.date} · ${post.readTime}</span>
      </div>
      <h3 class="text-heading" style="color: var(--color-ink);">${post.title}</h3>
      <p class="text-body text-slate-600">${post.summary}</p>
    </a>
  `).join('');
  
  container.innerHTML = html;
}

function renderPost(postId) {
  const container = document.getElementById('post-content');
  const post = portfolioData.blog.find(p => p.id === postId);
  
  if (!post) {
    container.innerHTML = `<p>포스트를 찾을 수 없습니다.</p>`;
    return;
  }
  
  container.innerHTML = `
    <div style="margin-bottom: 32px;">
      <span class="badge" style="margin-bottom: 12px;">${post.category}</span>
      <h1 class="text-display" style="margin-bottom: 12px;">${post.title}</h1>
      <p class="text-caption text-slate-500">${post.date} · ${post.readTime}</p>
    </div>
    <div class="markdown-body">
      ${post.content || post.summary}
    </div>
  `;
}

function renderProjectDetail(projectId) {
  const container = document.getElementById('project-detail-content');
  const project = portfolioData.projects.find(p => p.id === projectId);
  
  if (!project) {
    container.innerHTML = `<p>프로젝트를 찾을 수 없습니다.</p>`;
    return;
  }
  
  container.innerHTML = `
    <div style="margin-bottom: 32px;">
      <img src="${project.cover}" alt="${project.title}" style="width: 100%; max-height: 400px; object-fit: cover; border-radius: var(--radius-lg); margin-bottom: 24px; border: 1px solid var(--color-slate-200);" />
      <h1 class="text-display" style="margin-bottom: 12px;">${project.title}</h1>
      <p class="text-body-lg text-slate-600">${project.summary}</p>
    </div>
    <div class="markdown-body">
      ${project.content || '<p>상세 내용이 없습니다.</p>'}
    </div>
    ${project.link !== '#' ? `<a href="${project.link}" target="_blank" class="btn btn-primary" style="margin-top: 32px;">프로젝트 링크 보기</a>` : ''}
  `;
}
