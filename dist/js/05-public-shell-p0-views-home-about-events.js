/* ==========================================================================
       5. PUBLIC SHELL & P0 VIEWS (HOME, ABOUT, EVENTS)
       ========================================================================== */
    function renderPublicHeader(activeKey) {
      const user = getCurrentUser();
      const navLinks = [
        { key: 'home', label: 'Home', hash: '#home' },
        { key: 'about', label: 'About', hash: '#about' },
        { key: 'developers', label: 'Developers', hash: '#developers' },
        { key: 'projects', label: 'Projects', hash: '#projects' },
        { key: 'collaborations', label: 'Collaborations', hash: '#collaborations' },
        { key: 'services', label: 'Services', hash: '#services' },
        { key: 'events', label: 'Events', hash: '#events' }
      ];

      return `
        <header class="pub-header">
          <div class="container pub-header-inner">
            <a href="#home" data-nav="#home" class="brand">
              <span class="brand-mark">&lt;/&gt;</span>
              <span>CFD</span>
            </a>

            <nav class="pub-nav desktop-only" aria-label="Main Navigation">
              ${navLinks.map(n => `
                <a href="${n.hash}" data-nav="${n.hash}" class="pub-nav-link ${activeKey === n.key ? 'active' : ''}">${n.label}</a>
              `).join('')}
            </nav>

            <div class="flex items-center gap-2 desktop-only">
              ${user ? `
                <a href="#ws/overview" data-nav="#ws/overview" class="btn btn-secondary btn-sm">
                  ${renderAvatar(user.name, user.color, 20)}
                  <span>Workspace</span>
                </a>
              ` : `
                <a href="#login" data-nav="#login" class="btn btn-ghost btn-sm ${activeKey === 'login' ? 'active' : ''}">Login</a>
                <a href="#join" data-nav="#join" class="btn btn-primary btn-sm">Join Community</a>
              `}
            </div>

            <button type="button" class="btn btn-secondary btn-icon mobile-only" data-action="toggle-mobile-menu" aria-label="Open Navigation Menu">
              ${Icons.menu}
            </button>
          </div>
        </header>
        ${State.mobileMenuOpen ? `
          <div class="drawer-overlay" data-action="toggle-mobile-menu"></div>
          <aside class="drawer-panel" aria-label="Mobile Navigation">
            <div class="flex items-center justify-between">
              <a href="#home" data-nav="#home" class="brand">
                <span class="brand-mark">&lt;/&gt;</span>
                <span>CFD</span>
              </a>
              <button type="button" class="btn btn-ghost btn-icon" data-action="toggle-mobile-menu">${Icons.close}</button>
            </div>
            <div class="flex flex-col gap-1">
              ${navLinks.map(n => `
                <a href="${n.hash}" data-nav="${n.hash}" class="pub-nav-link ${activeKey === n.key ? 'active' : ''}">${n.label}</a>
              `).join('')}
            </div>
            <div style="border-top:1px solid var(--border);padding-top:14px;" class="flex flex-col gap-2">
              ${user ? `
                <a href="#ws/overview" data-nav="#ws/overview" class="btn btn-primary">Open Private Workspace</a>
              ` : `
                <a href="#login" data-nav="#login" class="btn btn-secondary">Login</a>
                <a href="#join" data-nav="#join" class="btn btn-primary">Join Community</a>
              `}
            </div>
          </aside>
        ` : ''}
      `;
    }

    function renderPublicFooter() {
      return `
        <footer class="pub-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="#home" data-nav="#home" class="brand">
                  <span class="brand-mark">&lt;/&gt;</span>
                  <span>CFD</span>
                </a>
                <p class="text-secondary text-sm mt-3" style="max-width:340px;">
                  A Space Where Developers Connect, Create, and Grow. Curated engineering community, project showcase, and software studio.
                </p>
                <p class="text-muted text-xs mt-4">
                  Frontend Prototype — Demonstration data persists in localStorage. No real backend, payments, or external emails are sent.
                </p>
              </div>
              <div>
                <div class="font-semibold text-sm">Platform</div>
                <div class="footer-links">
                  <a href="#developers" data-nav="#developers">Developer Directory</a>
                  <a href="#projects" data-nav="#projects">Projects Showcase</a>
                  <a href="#collaborations" data-nav="#collaborations">Collaborations</a>
                  <a href="#events" data-nav="#events">Community Events</a>
                </div>
              </div>
              <div>
                <div class="font-semibold text-sm">Services</div>
                <div class="footer-links">
                  <a href="#services" data-nav="#services">Development Studio</a>
                  <a href="#services/team" data-nav="#services/team">Hire a CFD Team</a>
                  <a href="#services/marketplace" data-nav="#services/marketplace">Developer Marketplace</a>
                  <a href="#start-project" data-nav="#start-project">Start a Project</a>
                </div>
              </div>
              <div>
                <div class="font-semibold text-sm">Community</div>
                <div class="footer-links">
                  <a href="#about" data-nav="#about">About CFD</a>
                  <a href="#join" data-nav="#join">Join Community</a>
                  <a href="#login" data-nav="#login">Member Login</a>
                  <a href="#ws/feed" data-nav="#ws/feed">Public Community Feed</a>
                </div>
              </div>
            </div>
            <div class="flex items-center justify-between flex-wrap gap-3 mt-8 pt-6" style="border-top:1px solid var(--border);">
              <span class="text-xs text-muted">© 2026 CFD Prototype. Built with HTML5, CSS3 & Vanilla ES6+.</span>
              <button type="button" class="btn btn-ghost btn-sm text-xs" data-action="reset-demo-data">Reset Demo Data</button>
            </div>
          </div>
        </footer>
      `;
    }

    function renderHomePage() {
      const publicDevs = State.developers.filter(canViewPublicProfile).slice(0, 4);
      const featuredProjects = getVisibleProjectsForPublic().slice(0, 3);
      const featuredCollabs = getVisibleCollaborationsForPublic().slice(0, 2);
      const upcomingEvents = State.events.slice(0, 3);

      return `
        ${renderPublicHeader('home')}
        <main>
          <section class="hero-section">
            <div class="container">
              <div class="badge badge-accent mb-4">
                <span>CFD</span>
                <span>•</span>
                <span>Developer Community & Digital Development Platform</span>
              </div>
              <h1 class="hero-title">Build Together. Grow Together.</h1>
              <p class="hero-desc">
                A space where developers connect, collaborate, showcase their work, and turn ideas into digital products.
              </p>
              <div class="flex items-center flex-wrap gap-3 mt-8">
                <a href="#developers" data-nav="#developers" class="btn btn-primary btn-lg">Explore Developers ${Icons.arrowRight}</a>
                <a href="#start-project" data-nav="#start-project" class="btn btn-secondary btn-lg">Start a Project</a>
                <a href="#ws/feed" data-nav="#ws/feed" class="btn btn-ghost btn-lg">Browse Public Feed</a>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="grid grid-2 items-center gap-8">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-2">Community Introduction</div>
                  <h2 class="text-2xl font-bold">Engineered for technical depth, peer craft, and real collaboration.</h2>
                  <p class="text-secondary mt-3">
                    CFD brings together software engineers, product designers, security researchers, and cloud architects in a focused environment. Members share architectural insights, form cross-discipline squads, and ship production software.
                  </p>
                  <div class="flex gap-3 mt-6 flex-wrap">
                    <a href="#about" data-nav="#about" class="btn btn-secondary">About Our Philosophy</a>
                    <a href="#join" data-nav="#join" class="btn btn-ghost">Join with Invitation Code</a>
                  </div>
                </div>
                <div class="grid grid-2 gap-3">
                  <div class="card">
                    <div class="text-accent mb-2">${Icons.users}</div>
                    <div class="font-semibold">Curated Membership</div>
                    <p class="text-secondary text-sm mt-1">Invitation-backed onboarding sustains high-signal discussions and peer code reviews.</p>
                  </div>
                  <div class="card">
                    <div class="text-success mb-2">${Icons.layers}</div>
                    <div class="font-semibold">Squad Formation</div>
                    <p class="text-secondary text-sm mt-1">Multi-discipline squads assemble around open-source tools and client products.</p>
                  </div>
                  <div class="card">
                    <div class="text-warning mb-2">${Icons.shield}</div>
                    <div class="font-semibold">Visibility Controls</div>
                    <p class="text-secondary text-sm mt-1">Granular Public, Community Only, Private, and Unlisted rules per profile item.</p>
                  </div>
                  <div class="card">
                    <div class="text-accent mb-2">${Icons.briefcase}</div>
                    <div class="font-semibold">Studio & Marketplace</div>
                    <p class="text-secondary text-sm mt-1">Clients can hire a managed CFD Team or engage an individual specialist.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Developer Disciplines</div>
                  <h2 class="text-2xl font-bold">Eight Core Engineering & Design Specialties</h2>
                </div>
                <a href="#developers" data-nav="#developers" class="btn btn-ghost btn-sm">Filter Directory ${Icons.arrowRight}</a>
              </div>
              <div class="grid grid-4">
                ${SEED_DISCIPLINES.map(d => `
                  <button type="button" class="card card-hover text-left" data-action="filter-dev-spec" data-spec="${escapeHTML(d.id)}" style="text-align:left;">
                    <div class="flex items-center justify-between mb-2">
                      <span class="font-semibold">${escapeHTML(d.name)}</span>
                      <span class="text-muted">${Icons.code}</span>
                    </div>
                    <p class="text-secondary text-sm">${escapeHTML(d.desc)}</p>
                  </button>
                `).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Featured Developers</div>
                  <h2 class="text-2xl font-bold">Meet Community Specialists</h2>
                </div>
                <a href="#developers" data-nav="#developers" class="btn btn-secondary btn-sm">View All ${State.developers.filter(canViewPublicProfile).length} Developers</a>
              </div>
              <div class="grid grid-4">
                ${publicDevs.map(dev => renderDeveloperCard(dev)).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Featured Projects</div>
                  <h2 class="text-2xl font-bold">Approved Public Showcase</h2>
                </div>
                <a href="#projects" data-nav="#projects" class="btn btn-secondary btn-sm">Explore All Projects</a>
              </div>
              <div class="grid grid-3">
                ${featuredProjects.map(p => renderProjectCard(p)).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Collaboration Highlights</div>
                  <h2 class="text-2xl font-bold">Cross-Functional Engineering Case Studies</h2>
                </div>
                <a href="#collaborations" data-nav="#collaborations" class="btn btn-secondary btn-sm">View All Collaborations</a>
              </div>
              <div class="grid grid-2">
                ${featuredCollabs.map(c => renderCollaborationCard(c)).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Development Services</div>
                  <h2 class="text-2xl font-bold">Turn Your Ideas Into Digital Products</h2>
                </div>
                <a href="#services" data-nav="#services" class="btn btn-secondary btn-sm">Explore Services</a>
              </div>
              <div class="grid grid-2">
                <div class="card">
                  <span class="badge badge-accent mb-3">Development Studio</span>
                  <h3 class="text-xl font-semibold">Hire a CFD Team</h3>
                  <p class="text-secondary text-sm mt-2">
                    Managed product delivery led by a Project Lead alongside UI/UX, Frontend, Backend, and QA specialists matched to your project scope.
                  </p>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="tag">Website Development</span>
                    <span class="tag">E-Commerce</span>
                    <span class="tag">Custom Web Apps</span>
                    <span class="tag">Redesign & Support</span>
                  </div>
                  <div class="mt-6">
                    <a href="#services/team" data-nav="#services/team" class="btn btn-primary btn-sm">How Studio Teams Work</a>
                  </div>
                </div>
                <div class="card">
                  <span class="badge badge-success mb-3">Developer Marketplace</span>
                  <h3 class="text-xl font-semibold">Hire an Individual Developer</h3>
                  <p class="text-secondary text-sm mt-2">
                    Inspect verified member portfolios, filter by technical stack and live availability, and initiate direct inquiries with individual engineers.
                  </p>
                  <div class="flex flex-wrap gap-2 mt-4">
                    <span class="tag">Architecture Audits</span>
                    <span class="tag">Design Systems</span>
                    <span class="tag">API & Cloud</span>
                    <span class="tag">Security Reviews</span>
                  </div>
                  <div class="mt-6">
                    <a href="#services/marketplace" data-nav="#services/marketplace" class="btn btn-secondary btn-sm">Browse Marketplace</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div class="text-xs font-semibold text-accent uppercase mb-1">Community Activities</div>
                  <h2 class="text-2xl font-bold">Upcoming Clinics & Build Sprints</h2>
                </div>
                <a href="#events" data-nav="#events" class="btn btn-secondary btn-sm">All Events</a>
              </div>
              <div class="grid grid-3">
                ${upcomingEvents.map(ev => renderEventCard(ev)).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="card" style="padding:36px;background-color:var(--secondary);">
                <div class="flex items-center justify-between flex-wrap gap-6">
                  <div style="max-width:620px;">
                    <h2 class="text-2xl font-bold">Ready to connect, create, and grow with CFD?</h2>
                    <p class="text-secondary mt-2">
                      Sign in with an instant demo account or register with an invitation code to explore the private workspace, discussions, and project boards.
                    </p>
                  </div>
                  <div class="flex items-center gap-3 flex-wrap">
                    <a href="#join" data-nav="#join" class="btn btn-primary btn-lg">Join Community</a>
                    <a href="#start-project" data-nav="#start-project" class="btn btn-secondary btn-lg">Start a Project</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderAboutPage() {
      return `
        ${renderPublicHeader('about')}
        <main class="container section-sm">
          <div style="max-width:820px;">
            <span class="badge badge-accent mb-3">About CFD</span>
            <h1 class="text-3xl font-bold">A focused digital commons for builders, architects, and product engineers.</h1>
            <p class="text-secondary text-lg mt-4">
              CFD bridges the gap between isolated freelance work and noisy social networks—giving developers a structured environment to collaborate on real software.
            </p>
          </div>

          <div class="grid grid-3 mt-8">
            <div class="card">
              <div class="text-xs font-semibold text-accent uppercase mb-2">Vision</div>
              <h3 class="text-lg font-semibold">Craft Over Noise</h3>
              <p class="text-secondary text-sm mt-2">
                To foster a trusted engineering ecosystem where reputation is earned through shipped systems, peer code reviews, and documented collaborations.
              </p>
            </div>
            <div class="card">
              <div class="text-xs font-semibold text-success uppercase mb-2">Mission</div>
              <h3 class="text-lg font-semibold">Connect, Create, Grow</h3>
              <p class="text-secondary text-sm mt-2">
                Equip developers with collaborative project workspaces, peer mentorship, and transparent pathways to build open-source and commercial products.
              </p>
            </div>
            <div class="card">
              <div class="text-xs font-semibold text-warning uppercase mb-2">Core Values</div>
              <h3 class="text-lg font-semibold">Clarity, Privacy & Ownership</h3>
              <p class="text-secondary text-sm mt-2">
                Members control their own visibility settings, portfolio artifacts, and client engagements without algorithmic distortion.
              </p>
            </div>
          </div>

          <div class="card mt-8">
            <h2 class="text-xl font-bold">Collaboration Philosophy</h2>
            <p class="text-secondary mt-2">
              Great software is built by multidisciplinary teams with clear communication. Inside CFD, frontend, backend, mobile, UI/UX, AI/ML, security, and cloud specialists pair up in dedicated project workspaces—recording architectural decisions, trade-offs, and verified outcomes.
            </p>
            <div class="grid grid-4 mt-6">
              ${SEED_DISCIPLINES.map(d => `
                <div class="card-elevated">
                  <div class="font-semibold text-sm">${escapeHTML(d.name)}</div>
                  <div class="text-xs text-secondary mt-1">${escapeHTML(d.desc)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card mt-8 flex items-center justify-between flex-wrap gap-4" style="background:var(--secondary);">
            <div>
              <h3 class="text-lg font-semibold">Join the CFD Engineering Community</h3>
              <p class="text-secondary text-sm mt-1">Explore using instant demo member accounts or register with invitation code CFD-2026.</p>
            </div>
            <div class="flex gap-3">
              <a href="#join" data-nav="#join" class="btn btn-primary">Apply for Membership</a>
              <a href="#login" data-nav="#login" class="btn btn-secondary">Demo Accounts</a>
            </div>
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderEventCard(ev) {
      const host = getDevById(ev.hostId);
      const isReg = State.registeredEventIds.includes(ev.id);
      return `
        <div class="card card-hover flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="badge badge-accent">${escapeHTML(ev.category)}</span>
              ${isReg ? '<span class="badge badge-success">Registered</span>' : ''}
            </div>
            <h3 class="text-lg font-semibold">${escapeHTML(ev.title)}</h3>
            <div class="flex items-center gap-2 text-xs text-secondary mt-2">
              ${Icons.calendar} <span>${escapeHTML(ev.date)} • ${escapeHTML(ev.time)}</span>
            </div>
            <p class="text-secondary text-sm mt-3">${escapeHTML(ev.summary)}</p>
          </div>
          <div class="flex items-center justify-between mt-5 pt-4" style="border-top:1px solid var(--border);">
            <span class="text-xs text-muted">Host: ${host ? escapeHTML(host.name) : 'CFD'}</span>
            <a href="#events/${ev.id}" data-nav="#events/${ev.id}" class="btn btn-secondary btn-sm">Details & RSVP</a>
          </div>
        </div>
      `;
    }

    function renderEventsPage(eventId = null) {
      if (eventId) {
        const ev = State.events.find(e => e.id === eventId);
        if (!ev) {
          return `${renderPublicHeader('events')}<main class="container section-sm"><div class="empty-state"><h2 class="text-xl font-semibold">Event Not Found</h2><a href="#events" data-nav="#events" class="btn btn-secondary mt-4">Back to Events</a></div></main>${renderPublicFooter()}`;
        }
        const host = getDevById(ev.hostId);
        const isReg = State.registeredEventIds.includes(ev.id);
        return `
          ${renderPublicHeader('events')}
          <main class="container section-sm">
            <a href="#events" data-nav="#events" class="btn btn-ghost btn-sm mb-4">← Back to All Events</a>
            <div class="grid grid-3 gap-6">
              <div class="card" style="grid-column: span 2;">
                <span class="badge badge-accent mb-3">${escapeHTML(ev.category)}</span>
                <h1 class="text-2xl font-bold">${escapeHTML(ev.title)}</h1>
                <div class="flex flex-wrap gap-4 text-sm text-secondary mt-3">
                  <span class="flex items-center gap-1">${Icons.calendar} ${escapeHTML(ev.date)}</span>
                  <span class="flex items-center gap-1">${Icons.clock} ${escapeHTML(ev.time)}</span>
                  <span>Format: ${escapeHTML(ev.format)}</span>
                </div>
                <p class="text-secondary mt-5">${escapeHTML(ev.description)}</p>
                <h3 class="text-lg font-semibold mt-6 mb-3">Session Agenda</h3>
                <div class="flex flex-col gap-2">
                  ${ev.agenda.map(item => `<div class="card-elevated text-sm">${escapeHTML(item)}</div>`).join('')}
                </div>
              </div>
              <div class="card">
                <h3 class="text-lg font-semibold">Event Registration</h3>
                <p class="text-xs text-muted mt-1">Demonstration RSVP stored locally in your browser.</p>
                ${host ? `
                  <div class="flex items-center gap-3 mt-4 p-3 rounded" style="background:var(--secondary);border:1px solid var(--border);">
                    ${renderAvatar(host.name, host.color, 36)}
                    <div>
                      <div class="text-sm font-medium">${escapeHTML(host.name)}</div>
                      <div class="text-xs text-secondary">${escapeHTML(host.title)}</div>
                    </div>
                  </div>
                ` : ''}
                <div class="mt-5">
                  ${isReg ? `
                    <div class="notice info mb-3">
                      <span>You are registered for this event (Demo RSVP active).</span>
                    </div>
                    <button type="button" class="btn btn-danger w-full" data-action="cancel-event-rsvp" data-id="${ev.id}">Cancel Registration</button>
                  ` : `
                    <form data-form="event-rsvp" data-id="${ev.id}">
                      <div class="form-group">
                        <label class="form-label">Full Name <span class="req">*</span></label>
                        <input class="input" name="rsvpName" required value="${escapeHTML(getCurrentUser() ? getCurrentUser().name : '')}" placeholder="e.g. Alex Rivera" />
                      </div>
                      <div class="form-group">
                        <label class="form-label">Email Address <span class="req">*</span></label>
                        <input class="input" type="email" name="rsvpEmail" required placeholder="alex@example.com" />
                      </div>
                      <button type="submit" class="btn btn-primary w-full">Confirm Demo Registration</button>
                    </form>
                  `}
                </div>
              </div>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      const categories = ['All', ...new Set(State.events.map(e => e.category))];
      const filtered = State.events.filter(e => State.eventCatFilter === 'All' || e.category === State.eventCatFilter);

      return `
        ${renderPublicHeader('events')}
        <main class="container section-sm">
          <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <span class="badge badge-accent mb-2">Community Calendar</span>
              <h1 class="text-3xl font-bold">Events, Clinics & Build Sprints</h1>
              <p class="text-secondary mt-1">Technical workshops, architecture reviews, and collaborative sprints.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${categories.map(cat => `
                <button type="button" class="btn btn-sm ${State.eventCatFilter === cat ? 'btn-primary' : 'btn-secondary'}"
                  data-action="set-event-cat" data-cat="${escapeHTML(cat)}">${escapeHTML(cat)}</button>
              `).join('')}
            </div>
          </div>
          <div class="grid grid-2">
            ${filtered.map(ev => renderEventCard(ev)).join('')}
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }
