/* ==========================================================================
       6. P1 VIEWS: DEVELOPERS, PROFILE, PROJECTS, COLLABORATIONS
       ========================================================================== */
    function renderDeveloperCard(dev) {
      const publicProjCount = getVisibleProjectsForPublic().filter(p => p.contributors.some(c => c.devId === dev.id)).length;
      const availClass = dev.availability === 'Available' ? 'available' : dev.availability === 'Limited' ? 'limited' : 'booked';
      const showSkills = ((dev.visibility && dev.visibility.skills) || 'Public') === 'Public';

      return `
        <div class="card card-hover flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3">
              ${renderAvatar(dev.name, dev.color, 44)}
              <div>
                <h3 class="font-semibold text-base">${escapeHTML(dev.name)}</h3>
                <div class="text-xs text-secondary">${escapeHTML(dev.title)}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 mt-3 flex-wrap">
              <span class="badge badge-accent">${escapeHTML(dev.specialization)}</span>
              <span class="badge"><span class="status-dot ${availClass}"></span>${escapeHTML(dev.availability)}</span>
            </div>
            <p class="text-secondary text-sm mt-3" style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">
              ${escapeHTML(dev.bio)}
            </p>
            ${showSkills ? `
              <div class="flex flex-wrap gap-1 mt-3">
                ${dev.skills.slice(0, 4).map(s => `<span class="tag">${escapeHTML(s)}</span>`).join('')}
                ${dev.skills.length > 4 ? `<span class="tag">+${dev.skills.length - 4}</span>` : ''}
              </div>
            ` : `<div class="text-xs text-muted mt-3">Skills restricted by member visibility settings</div>`}
          </div>
          <div class="flex items-center justify-between mt-5 pt-3" style="border-top:1px solid var(--border);">
            <span class="text-xs text-muted">${publicProjCount} Public Project${publicProjCount === 1 ? '' : 's'}</span>
            <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="btn btn-secondary btn-sm">View Profile</a>
          </div>
        </div>
      `;
    }

    function renderDevelopersPage() {
      const specFilters = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile', 'UI/UX', 'AI Engineer', 'Cybersecurity', 'DevOps'];
      let list = State.developers.filter(canViewPublicProfile);

      if (State.devSearch.trim()) {
        const q = State.devSearch.toLowerCase();
        list = list.filter(d =>
          d.name.toLowerCase().includes(q) ||
          d.title.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q) ||
          d.skills.some(s => s.toLowerCase().includes(q)) ||
          (d.languages || []).some(l => l.toLowerCase().includes(q))
        );
      }

      if (State.devSpecFilter !== 'All') {
        list = list.filter(d => d.disciplineFilter === State.devSpecFilter || d.specialization === State.devSpecFilter);
      }

      if (State.devAvailFilter !== 'All') {
        list = list.filter(d => d.availability === State.devAvailFilter);
      }

      if (State.devPortfolioOnly) {
        list = list.filter(d => d.portfolio && ((d.visibility && d.visibility.portfolio) || 'Public') === 'Public');
      }

      if (State.devSort === 'alpha') {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        list.sort((a, b) => (a.activeDaysAgo ?? 99) - (b.activeDaysAgo ?? 99));
      }

      return `
        ${renderPublicHeader('developers')}
        <main class="container section-sm">
          <div class="mb-6">
            <span class="badge badge-accent mb-2">Member Directory</span>
            <h1 class="text-3xl font-bold">Explore Developers</h1>
            <p class="text-secondary mt-1">Search community specialists by name, language, skill, specialization, or availability.</p>
          </div>

          <div class="card mb-6">
            <div class="grid grid-3 gap-3">
              <div>
                <label class="form-label">Search Name, Skill, or Language</label>
                <input class="input" data-input="dev-search" value="${escapeHTML(State.devSearch)}" placeholder="e.g. Nadia, Rust, PostgreSQL, Figma..." />
              </div>
              <div>
                <label class="form-label">Availability</label>
                <select class="select" data-change="dev-avail">
                  <option value="All" ${State.devAvailFilter === 'All' ? 'selected' : ''}>All Availability States</option>
                  <option value="Available" ${State.devAvailFilter === 'Available' ? 'selected' : ''}>Available Now</option>
                  <option value="Limited" ${State.devAvailFilter === 'Limited' ? 'selected' : ''}>Limited Capacity</option>
                  <option value="Booked" ${State.devAvailFilter === 'Booked' ? 'selected' : ''}>Currently Booked</option>
                </select>
              </div>
              <div>
                <label class="form-label">Sort Order</label>
                <select class="select" data-change="dev-sort">
                  <option value="alpha" ${State.devSort === 'alpha' ? 'selected' : ''}>Alphabetical (A–Z)</option>
                  <option value="recent" ${State.devSort === 'recent' ? 'selected' : ''}>Recently Active</option>
                </select>
              </div>
            </div>

            <div class="flex items-center justify-between flex-wrap gap-3 mt-4 pt-4" style="border-top:1px solid var(--border);">
              <div class="flex flex-wrap gap-1">
                ${specFilters.map(sp => `
                  <button type="button" class="btn btn-sm ${State.devSpecFilter === sp ? 'btn-primary' : 'btn-secondary'}"
                    data-action="set-dev-spec" data-spec="${sp}">${sp}</button>
                `).join('')}
              </div>
              <label class="flex items-center gap-2 text-sm text-secondary" style="cursor:pointer;">
                <input type="checkbox" data-change="dev-portfolio-only" ${State.devPortfolioOnly ? 'checked' : ''} />
                <span>Public Portfolio Only</span>
              </label>
            </div>
          </div>

          <div class="flex items-center justify-between mb-4">
            <span class="text-sm text-secondary">Showing <strong>${list.length}</strong> developer${list.length === 1 ? '' : 's'}</span>
            ${(State.devSearch || State.devSpecFilter !== 'All' || State.devAvailFilter !== 'All' || State.devPortfolioOnly) ? `
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-dev-filters">Clear Filters</button>
            ` : ''}
          </div>

          ${list.length === 0 ? `
            <div class="empty-state">
              <div class="empty-state-icon">${Icons.users}</div>
              <h3 class="text-lg font-semibold">No developers match your filters</h3>
              <p class="text-secondary text-sm mt-1">Adjust your search keywords or reset specialization filters.</p>
              <button type="button" class="btn btn-secondary mt-4" data-action="reset-dev-filters">Reset Filters</button>
            </div>
          ` : `
            <div class="grid grid-3">
              ${list.map(dev => renderDeveloperCard(dev)).join('')}
            </div>
          `}
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderDeveloperProfilePage(handle) {
      const dev = getDevByHandle(handle);
      if (!dev || !canViewPublicProfile(dev)) {
        return `
          ${renderPublicHeader('developers')}
          <main class="container section-sm">
            <div class="empty-state">
              <div class="empty-state-icon">${Icons.lock}</div>
              <h2 class="text-xl font-semibold">Developer Profile Unavailable</h2>
              <p class="text-secondary text-sm mt-1">This profile does not exist or is restricted by member visibility settings.</p>
              <a href="#developers" data-nav="#developers" class="btn btn-secondary mt-4">Back to Directory</a>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      const me = getCurrentUser();
      const isOwner = me && me.id === dev.id;
      const vis = dev.visibility || {};
      const canSee = (field) => isOwner || (vis[field] || 'Public') === 'Public' || (vis[field] === 'Community Only' && isApprovedMember());

      const devProjects = getVisibleProjectsForPublic().filter(p => p.contributors.some(c => c.devId === dev.id));
      const devCollabs = getVisibleCollaborationsForPublic().filter(c => c.team.some(t => t.devId === dev.id));
      const publishedServices = (dev.services || []).filter(s => s.published);
      const availClass = dev.availability === 'Available' ? 'available' : dev.availability === 'Limited' ? 'limited' : 'booked';

      return `
        ${renderPublicHeader('developers')}
        <main class="container section-sm">
          <a href="#developers" data-nav="#developers" class="btn btn-ghost btn-sm mb-4">← Back to Developers</a>

          <div class="card" style="padding:0;overflow:hidden;">
            <div style="height:124px;background:linear-gradient(120deg, #161922 0%, #1F2433 60%, rgba(124,140,255,0.18) 100%);border-bottom:1px solid var(--border);position:relative;">
              ${isOwner ? `<a href="#ws/settings" data-nav="#ws/settings" class="btn btn-secondary btn-sm" style="position:absolute;top:14px;right:14px;">Manage Visibility</a>` : ''}
            </div>
            <div style="padding:24px;">
              <div class="flex items-start justify-between flex-wrap gap-4">
                <div class="flex items-center gap-4">
                  ${renderAvatar(dev.name, dev.color, 64)}
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <h1 class="text-2xl font-bold">${escapeHTML(dev.name)}</h1>
                      <span class="badge badge-accent">${escapeHTML(dev.specialization)}</span>
                      <span class="badge"><span class="status-dot ${availClass}"></span>${escapeHTML(dev.availability)}</span>
                    </div>
                    <div class="text-secondary mt-1">${escapeHTML(dev.title)}</div>
                    <div class="text-xs text-muted mt-1">${escapeHTML(dev.experience)}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  ${canSee('github') && dev.github ? `<a href="${escapeHTML(dev.github)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${Icons.github} GitHub</a>` : ''}
                  ${canSee('portfolio') && dev.portfolio ? `<a href="${escapeHTML(dev.portfolio)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${Icons.external} Portfolio</a>` : ''}
                  <button type="button" class="btn btn-primary btn-sm" data-action="open-contact-dev" data-id="${dev.id}">Contact Developer</button>
                </div>
              </div>

              <p class="text-secondary mt-5" style="max-width:780px;">${escapeHTML(dev.bio)}</p>

              ${canSee('skills') ? `
                <div class="mt-5">
                  <div class="text-xs font-semibold text-muted uppercase mb-2">Technical Skills</div>
                  <div class="flex flex-wrap gap-2">
                    ${dev.skills.map(s => `<span class="tag">${escapeHTML(s)}</span>`).join('')}
                  </div>
                </div>
              ` : `
                <div class="notice mt-5">${Icons.lock} <span>Skills visibility is set to <strong>${escapeHTML(vis.skills)}</strong> by the member.</span></div>
              `}
            </div>
          </div>

          <div class="mt-8">
            <h2 class="text-xl font-bold mb-4">Published Services</h2>
            ${publishedServices.length === 0 ? `<div class="card text-secondary text-sm">No public services published currently.</div>` : `
              <div class="grid grid-2">
                ${publishedServices.map(srv => `
                  <div class="card flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between gap-2">
                        <h3 class="font-semibold text-lg">${escapeHTML(srv.title)}</h3>
                        ${srv.priceRange ? `<span class="badge badge-accent mono">${escapeHTML(srv.priceRange)}</span>` : ''}
                      </div>
                      <p class="text-secondary text-sm mt-2">${escapeHTML(srv.desc)}</p>
                    </div>
                    <div class="flex items-center justify-between mt-4 pt-3" style="border-top:1px solid var(--border);">
                      <span class="text-xs text-muted">Est. Delivery: ${escapeHTML(srv.delivery || 'Flexible')}</span>
                      <button type="button" class="btn btn-primary btn-sm" data-action="open-contact-dev" data-id="${dev.id}" data-service="${escapeHTML(srv.title)}">Inquire</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="mt-8">
            <h2 class="text-xl font-bold mb-4">Public Projects</h2>
            ${!canSee('projects') ? `<div class="notice">${Icons.lock} <span>Projects visibility is restricted by the member.</span></div>` :
              devProjects.length === 0 ? `<div class="card text-secondary text-sm">No public showcase projects linked yet.</div>` : `
              <div class="grid grid-3">${devProjects.map(p => renderProjectCard(p)).join('')}</div>
            `}
          </div>

          <div class="mt-8">
            <h2 class="text-xl font-bold mb-4">Approved Collaboration History</h2>
            ${!canSee('collaborations') ? `<div class="notice">${Icons.lock} <span>Collaboration history visibility is restricted by the member.</span></div>` :
              devCollabs.length === 0 ? `<div class="card text-secondary text-sm">No approved public collaborations yet.</div>` : `
              <div class="grid grid-2">${devCollabs.map(c => renderCollaborationCard(c)).join('')}</div>
            `}
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderProjectCard(p) {
      const statusBadge = p.status === 'Completed' ? 'badge-success' : p.status === 'In Progress' ? 'badge-accent' : 'badge-warning';
      return `
        <div class="card card-hover flex flex-col justify-between" style="padding:0;overflow:hidden;">
          <div>
            ${renderProjectThumb(p.title, p.accent, p.category)}
            <div style="padding:18px;">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="badge">${escapeHTML(p.category)}</span>
                <span class="badge ${statusBadge}">${escapeHTML(p.status)}</span>
              </div>
              <h3 class="text-lg font-semibold">${escapeHTML(p.title)}</h3>
              <p class="text-secondary text-sm mt-2">${escapeHTML(p.summary)}</p>
              <div class="flex flex-wrap gap-1 mt-3">
                ${p.technologies.slice(0, 4).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between" style="padding:12px 18px;border-top:1px solid var(--border);background:var(--secondary);">
            <span class="text-xs text-muted">${p.contributors.length} Contributor${p.contributors.length === 1 ? '' : 's'}</span>
            <a href="#projects/${p.id}" data-nav="#projects/${p.id}" class="btn btn-secondary btn-sm">Project Details</a>
          </div>
        </div>
      `;
    }

    function renderProjectsPage() {
      const publicProjects = getVisibleProjectsForPublic();
      const categories = ['All', 'Website', 'E-Commerce', 'Web Application', 'Mobile Application', 'UI/UX', 'AI/ML', 'Open Source', 'Other'];
      const allTech = ['All', ...new Set(publicProjects.flatMap(p => p.technologies))];
      const statuses = ['All', 'Completed', 'In Progress', 'Review'];

      let filtered = publicProjects;
      if (State.projSearch.trim()) {
        const q = State.projSearch.toLowerCase();
        filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) || p.technologies.some(t => t.toLowerCase().includes(q)));
      }
      if (State.projCatFilter !== 'All') filtered = filtered.filter(p => p.category === State.projCatFilter);
      if (State.projTechFilter !== 'All') filtered = filtered.filter(p => p.technologies.includes(State.projTechFilter));
      if (State.projStatusFilter !== 'All') filtered = filtered.filter(p => p.status === State.projStatusFilter);

      return `
        ${renderPublicHeader('projects')}
        <main class="container section-sm">
          <div class="mb-6">
            <span class="badge badge-accent mb-2">Showcase</span>
            <h1 class="text-3xl font-bold">Projects Showcase</h1>
            <p class="text-secondary mt-1">Approved public applications, open-source tools, and digital products built by CFD members.</p>
          </div>

          <div class="card mb-6">
            <div class="grid grid-3 gap-3">
              <div>
                <label class="form-label">Search Projects</label>
                <input class="input" data-input="proj-search" value="${escapeHTML(State.projSearch)}" placeholder="Search title, stack, description..." />
              </div>
              <div>
                <label class="form-label">Technology</label>
                <select class="select" data-change="proj-tech">
                  ${allTech.map(t => `<option value="${escapeHTML(t)}" ${State.projTechFilter === t ? 'selected' : ''}>${escapeHTML(t)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="form-label">Status</label>
                <select class="select" data-change="proj-status">
                  ${statuses.map(s => `<option value="${s}" ${State.projStatusFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="flex flex-wrap gap-1 mt-4 pt-4" style="border-top:1px solid var(--border);">
              ${categories.map(cat => `
                <button type="button" class="btn btn-sm ${State.projCatFilter === cat ? 'btn-primary' : 'btn-secondary'}"
                  data-action="set-proj-cat" data-cat="${cat}">${cat}</button>
              `).join('')}
            </div>
          </div>

          ${filtered.length === 0 ? `
            <div class="empty-state">
              <div class="empty-state-icon">${Icons.folder}</div>
              <h3 class="text-lg font-semibold">No showcase projects match your filter</h3>
              <button type="button" class="btn btn-secondary mt-4" data-action="reset-proj-filters">Reset Filters</button>
            </div>
          ` : `
            <div class="grid grid-3">${filtered.map(p => renderProjectCard(p)).join('')}</div>
          `}
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderProjectDetailPage(projectId) {
      const p = State.projects.find(item => item.id === projectId);
      const me = getCurrentUser();
      const canAccess = p && ((p.visibility === 'Public' && p.showcaseApproved) || (me && (p.ownerId === me.id || p.contributors.some(c => c.devId === me.id))));

      if (!canAccess) {
        return `
          ${renderPublicHeader('projects')}
          <main class="container section-sm">
            <div class="empty-state">
              <div class="empty-state-icon">${Icons.lock}</div>
              <h2 class="text-xl font-semibold">Project Not Publicly Available</h2>
              <p class="text-secondary text-sm mt-1">This project is private, unlisted, or awaiting public showcase approval.</p>
              <a href="#projects" data-nav="#projects" class="btn btn-secondary mt-4">Back to Projects</a>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      return `
        ${renderPublicHeader('projects')}
        <main class="container section-sm">
          <a href="#projects" data-nav="#projects" class="btn btn-ghost btn-sm mb-4">← Back to Projects Showcase</a>
          <div class="card" style="padding:0;overflow:hidden;">
            ${renderProjectThumb(p.title, p.accent, p.category)}
            <div style="padding:28px;">
              <div class="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div class="flex items-center gap-2 mb-2">
                    <span class="badge badge-accent">${escapeHTML(p.category)}</span>
                    <span class="badge badge-success">${escapeHTML(p.status)}</span>
                    <span class="text-xs text-muted">Timeline: ${escapeHTML(p.timeline)}</span>
                  </div>
                  <h1 class="text-3xl font-bold">${escapeHTML(p.title)}</h1>
                  <p class="text-secondary text-lg mt-2">${escapeHTML(p.summary)}</p>
                </div>
                <div class="flex gap-2 flex-wrap">
                  ${p.liveDemo ? `<a href="${escapeHTML(p.liveDemo)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${Icons.external} Live Demo</a>` : ''}
                  ${p.githubUrl ? `<a href="${escapeHTML(p.githubUrl)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${Icons.github} Source Repo</a>` : ''}
                </div>
              </div>

              <div class="grid grid-2 gap-6 mt-8">
                <div class="card-elevated">
                  <h3 class="font-semibold mb-2">Overview & Objectives</h3>
                  <p class="text-secondary text-sm">${escapeHTML(p.overview)}</p>
                  <p class="text-secondary text-sm mt-2"><strong>Objectives:</strong> ${escapeHTML(p.objectives)}</p>
                </div>
                <div class="card-elevated">
                  <h3 class="font-semibold mb-2">Problems & Development Approach</h3>
                  <p class="text-secondary text-sm"><strong>Problem:</strong> ${escapeHTML(p.problems)}</p>
                  <p class="text-secondary text-sm mt-2"><strong>Approach:</strong> ${escapeHTML(p.approach)}</p>
                </div>
              </div>

              <div class="card-elevated mt-6">
                <h3 class="font-semibold mb-2">Results & Outcomes</h3>
                <p class="text-secondary text-sm">${escapeHTML(p.results)}</p>
              </div>

              <div class="grid grid-2 gap-6 mt-6">
                <div>
                  <h3 class="font-semibold mb-3">Technology Stack</h3>
                  <div class="flex flex-wrap gap-2">${p.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
                </div>
                <div>
                  <h3 class="font-semibold mb-3">Contributors & Roles</h3>
                  <div class="flex flex-col gap-2">
                    ${p.contributors.map(c => {
                      const dev = getDevById(c.devId);
                      if (!dev) return '';
                      return `
                        <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="flex items-center justify-between p-2 rounded card-hover" style="background:var(--secondary);border:1px solid var(--border);">
                          <div class="flex items-center gap-2">
                            ${renderAvatar(dev.name, dev.color, 30)}
                            <span class="text-sm font-medium">${escapeHTML(dev.name)}</span>
                          </div>
                          <span class="text-xs text-secondary">${escapeHTML(c.role)}</span>
                        </a>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderCollaborationCard(c) {
      return `
        <div class="card card-hover flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="badge badge-success">Approved Case Study</span>
              <span class="text-xs text-muted">Duration: ${escapeHTML(c.duration)}</span>
            </div>
            <h3 class="text-lg font-semibold">${escapeHTML(c.title)}</h3>
            <p class="text-secondary text-sm mt-2">${escapeHTML(c.summary)}</p>
            <div class="flex flex-wrap gap-1 mt-3">${c.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
          </div>
          <div class="flex items-center justify-between mt-5 pt-3" style="border-top:1px solid var(--border);">
            <span class="text-xs text-muted">${c.team.length} Collaborating Members</span>
            <a href="#collaborations/${c.id}" data-nav="#collaborations/${c.id}" class="btn btn-secondary btn-sm">Read Case Study</a>
          </div>
        </div>
      `;
    }

    function renderCollaborationsPage(collabId = null) {
      const approved = getVisibleCollaborationsForPublic();
      if (collabId) {
        const c = approved.find(item => item.id === collabId);
        if (!c) {
          return `${renderPublicHeader('collaborations')}<main class="container section-sm"><div class="empty-state"><h2 class="text-xl font-semibold">Case Study Not Available</h2><a href="#collaborations" data-nav="#collaborations" class="btn btn-secondary mt-4">Back to Collaborations</a></div></main>${renderPublicFooter()}`;
        }
        const relatedProjects = getVisibleProjectsForPublic().filter(p => (c.relatedProjectIds || []).includes(p.id));
        return `
          ${renderPublicHeader('collaborations')}
          <main class="container section-sm">
            <a href="#collaborations" data-nav="#collaborations" class="btn btn-ghost btn-sm mb-4">← Back to Collaborations</a>
            <div class="card">
              <div class="flex items-center gap-2 mb-2">
                <span class="badge badge-success">Approved Collaboration</span>
                <span class="badge">Duration: ${escapeHTML(c.duration)}</span>
              </div>
              <h1 class="text-3xl font-bold">${escapeHTML(c.title)}</h1>
              <p class="text-secondary text-lg mt-3">${escapeHTML(c.overview)}</p>

              <div class="grid grid-2 gap-6 mt-8">
                <div class="card-elevated"><h3 class="font-semibold mb-2">Development Process</h3><p class="text-secondary text-sm">${escapeHTML(c.process)}</p></div>
                <div class="card-elevated"><h3 class="font-semibold mb-2">Results & Outcomes</h3><p class="text-secondary text-sm">${escapeHTML(c.results)}</p></div>
                <div class="card-elevated"><h3 class="font-semibold mb-2">Challenges</h3><p class="text-secondary text-sm">${escapeHTML(c.challenges)}</p></div>
                <div class="card-elevated"><h3 class="font-semibold mb-2">Solutions</h3><p class="text-secondary text-sm">${escapeHTML(c.solutions)}</p></div>
              </div>

              <div class="mt-8">
                <h3 class="font-semibold mb-3">Team Members & Roles</h3>
                <div class="grid grid-3">
                  ${c.team.map(m => {
                    const dev = getDevById(m.devId);
                    if (!dev) return '';
                    return `
                      <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="card-elevated card-hover flex items-center gap-3">
                        ${renderAvatar(dev.name, dev.color, 40)}
                        <div>
                          <div class="font-medium text-sm">${escapeHTML(dev.name)}</div>
                          <div class="text-xs text-accent">${escapeHTML(m.role)}</div>
                        </div>
                      </a>
                    `;
                  }).join('')}
                </div>
              </div>

              <div class="mt-6">
                <h3 class="font-semibold mb-2">Technologies</h3>
                <div class="flex flex-wrap gap-2">${c.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
              </div>

              ${relatedProjects.length ? `
                <div class="mt-8 pt-6" style="border-top:1px solid var(--border);">
                  <h3 class="font-semibold mb-4">Related Projects</h3>
                  <div class="grid grid-2">${relatedProjects.map(p => renderProjectCard(p)).join('')}</div>
                </div>
              ` : ''}
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      return `
        ${renderPublicHeader('collaborations')}
        <main class="container section-sm">
          <div class="mb-6">
            <span class="badge badge-accent mb-2">Case Studies</span>
            <h1 class="text-3xl font-bold">Collaborations</h1>
            <p class="text-secondary mt-1">Approved multi-specialist engineering case studies from the CFD community.</p>
          </div>
          <div class="grid grid-2">${approved.map(c => renderCollaborationCard(c)).join('')}</div>
        </main>
        ${renderPublicFooter()}
      `;
    }
