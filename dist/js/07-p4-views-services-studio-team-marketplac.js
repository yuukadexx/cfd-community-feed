/* ==========================================================================
       7. P4 VIEWS: SERVICES, STUDIO, TEAM, MARKETPLACE, START PROJECT
       ========================================================================== */
    function renderServicesPage(sub = null, detailId = null) {
      if (sub === 'team') {
        const steps = [
          { num: '01', title: 'Project Inquiry', desc: 'Submit your project objectives, required capabilities, target deadline, and budget range.' },
          { num: '02', title: 'Requirements Review', desc: 'A CFD Studio Lead evaluates technical feasibility, dependencies, and risk areas.' },
          { num: '03', title: 'Scope Definition', desc: 'Deliverables, milestones, architectural stack, and acceptance criteria are documented clearly.' },
          { num: '04', title: 'Team Formation', desc: 'Specialists are matched based on domain expertise, verified track record, and active availability.' },
          { num: '05', title: 'Proposal & Quotation', desc: 'Receive a transparent milestone breakdown, squad roster, and fixed or phased estimate.' },
          { num: '06', title: 'Agreement', desc: 'Confirm intellectual property terms, communication cadence, and sprint schedule.' },
          { num: '07', title: 'Development', desc: 'Iterative engineering sprints with regular staging demos, code reviews, and QA verification.' },
          { num: '08', title: 'Delivery', desc: 'Production deployment, source repository transfer, documentation, and optional maintenance handover.' }
        ];
        const roles = [
          { role: 'Project Lead', desc: 'Owns technical scoping, sprint cadence, risk management, and stakeholder communication.' },
          { role: 'UI/UX Designer', desc: 'Designs user flows, wireframes, design tokens, and interactive prototypes.' },
          { role: 'Frontend Developer', desc: 'Implements responsive, accessible interfaces and client-side state architecture.' },
          { role: 'Backend Developer', desc: 'Architects APIs, database schemas, integrations, and security controls.' },
          { role: 'QA Engineer', desc: 'Validates cross-device behavior, edge cases, automated tests, and release readiness.' }
        ];
        return `
          ${renderPublicHeader('services')}
          <main class="container section-sm">
            <a href="#services" data-nav="#services" class="btn btn-ghost btn-sm mb-4">← Back to Services</a>
            <div style="max-width:780px;">
              <span class="badge badge-accent mb-2">Development Studio Model</span>
              <h1 class="text-3xl font-bold">Hire a CFD Team</h1>
              <p class="text-secondary text-lg mt-3">
                Coordinated product design, engineering, and QA led by a dedicated Project Lead. Team composition scales dynamically based on your project requirements and member availability.
              </p>
              <div class="mt-6">
                <a href="#start-project?mode=team" data-nav="#start-project?mode=team" class="btn btn-primary btn-lg">Start a Team Project ${Icons.arrowRight}</a>
              </div>
            </div>

            <div class="mt-10">
              <h2 class="text-xl font-bold mb-4">8-Step Team Delivery Process</h2>
              <div class="grid grid-4">
                ${steps.map(s => `
                  <div class="card">
                    <div class="mono text-xs text-accent font-semibold mb-2">STEP ${s.num}</div>
                    <h3 class="font-semibold">${s.title}</h3>
                    <p class="text-secondary text-sm mt-2">${s.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="mt-10">
              <h2 class="text-xl font-bold mb-2">Example Squad Roles</h2>
              <p class="text-secondary text-sm mb-4">Team composition depends on project requirements and specialist availability.</p>
              <div class="grid grid-3">
                ${roles.map(r => `<div class="card-elevated"><div class="font-semibold text-accent">${r.role}</div><p class="text-secondary text-sm mt-1">${r.desc}</p></div>`).join('')}
              </div>
            </div>

            <div class="card mt-10 flex items-center justify-between flex-wrap gap-4" style="background:var(--secondary);">
              <div>
                <h3 class="text-lg font-semibold">Ready to assemble your CFD squad?</h3>
                <p class="text-secondary text-sm mt-1">Submit a project brief to receive a structured scope & team plan.</p>
              </div>
              <a href="#start-project?mode=team" data-nav="#start-project?mode=team" class="btn btn-primary">Start a Team Project</a>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      if (sub === 'marketplace') {
        const specs = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile', 'UI/UX', 'AI/ML', 'Cybersecurity', 'DevOps & Cloud'];
        let marketDevs = State.developers.filter(d => canViewPublicProfile(d) && (d.services || []).some(s => s.published));

        if (State.mktSearch.trim()) {
          const q = State.mktSearch.toLowerCase();
          marketDevs = marketDevs.filter(d =>
            d.name.toLowerCase().includes(q) ||
            d.skills.some(s => s.toLowerCase().includes(q)) ||
            d.services.some(s => s.published && s.title.toLowerCase().includes(q))
          );
        }
        if (State.mktSpecFilter !== 'All') marketDevs = marketDevs.filter(d => d.specialization === State.mktSpecFilter);
        if (State.mktAvailFilter !== 'All') marketDevs = marketDevs.filter(d => d.availability === State.mktAvailFilter);

        return `
          ${renderPublicHeader('services')}
          <main class="container section-sm">
            <a href="#services" data-nav="#services" class="btn btn-ghost btn-sm mb-4">← Back to Services</a>
            <div class="mb-6">
              <span class="badge badge-success mb-2">Developer Marketplace</span>
              <h1 class="text-3xl font-bold">Hire an Individual Developer</h1>
              <p class="text-secondary mt-1">Browse specialists, inspect published services, check availability, and send direct project inquiries.</p>
            </div>

            <div class="card mb-6">
              <div class="grid grid-3 gap-3">
                <div>
                  <label class="form-label">Search Name, Skill, or Service</label>
                  <input class="input" data-input="mkt-search" value="${escapeHTML(State.mktSearch)}" placeholder="Search by name, skill, or service..." />
                </div>
                <div>
                  <label class="form-label">Specialization</label>
                  <select class="select" data-change="mkt-spec">
                    ${specs.map(s => `<option value="${s}" ${State.mktSpecFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="form-label">Availability</label>
                  <select class="select" data-change="mkt-avail">
                    <option value="All" ${State.mktAvailFilter === 'All' ? 'selected' : ''}>All Availability</option>
                    <option value="Available" ${State.mktAvailFilter === 'Available' ? 'selected' : ''}>Available Now</option>
                    <option value="Limited" ${State.mktAvailFilter === 'Limited' ? 'selected' : ''}>Limited Capacity</option>
                  </select>
                </div>
              </div>
            </div>

            ${marketDevs.length === 0 ? `
              <div class="empty-state">
                <h3 class="text-lg font-semibold">No matching marketplace developers</h3>
                <button type="button" class="btn btn-secondary mt-4" data-action="reset-mkt-filters">Reset Filters</button>
              </div>
            ` : `
              <div class="flex flex-col gap-4">
                ${marketDevs.map(dev => {
                  const pubServices = dev.services.filter(s => s.published);
                  const availClass = dev.availability === 'Available' ? 'available' : dev.availability === 'Limited' ? 'limited' : 'booked';
                  return `
                    <div class="card">
                      <div class="flex items-start justify-between flex-wrap gap-4">
                        <div class="flex items-center gap-3">
                          ${renderAvatar(dev.name, dev.color, 48)}
                          <div>
                            <div class="flex items-center gap-2 flex-wrap">
                              <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="text-lg font-semibold">${escapeHTML(dev.name)}</a>
                              <span class="badge badge-accent">${escapeHTML(dev.specialization)}</span>
                              <span class="badge"><span class="status-dot ${availClass}"></span>${escapeHTML(dev.availability)}</span>
                            </div>
                            <div class="text-sm text-secondary">${escapeHTML(dev.title)}</div>
                          </div>
                        </div>
                        <div class="flex gap-2">
                          <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="btn btn-secondary btn-sm">View Portfolio</a>
                          <button type="button" class="btn btn-primary btn-sm" data-action="open-contact-dev" data-id="${dev.id}">Contact Developer</button>
                        </div>
                      </div>
                      <div class="grid grid-2 gap-3 mt-4 pt-4" style="border-top:1px solid var(--border);">
                        ${pubServices.map(srv => `
                          <div class="card-elevated flex flex-col justify-between">
                            <div>
                              <div class="flex items-center justify-between gap-2">
                                <span class="font-semibold text-sm">${escapeHTML(srv.title)}</span>
                                ${srv.priceRange ? `<span class="mono text-xs text-accent">${escapeHTML(srv.priceRange)}</span>` : ''}
                              </div>
                              <p class="text-xs text-secondary mt-1">${escapeHTML(srv.desc)}</p>
                            </div>
                            <div class="flex items-center justify-between mt-3">
                              <span class="text-xs text-muted">Est. Delivery: ${escapeHTML(srv.delivery)}</span>
                              <button type="button" class="btn btn-ghost btn-sm text-accent" data-action="open-contact-dev" data-id="${dev.id}" data-service="${escapeHTML(srv.title)}">Select & Inquire →</button>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </main>
          ${renderPublicFooter()}
        `;
      }

      if (sub === 'studio' && detailId) {
        const srv = STUDIO_SERVICES.find(s => s.id === detailId);
        if (!srv) {
          return `${renderPublicHeader('services')}<main class="container section-sm"><div class="empty-state"><h2 class="text-xl font-semibold">Service Not Found</h2><a href="#services" data-nav="#services" class="btn btn-secondary mt-4">Back to Services</a></div></main>${renderPublicFooter()}`;
        }
        const relProjects = getVisibleProjectsForPublic().filter(p => srv.relatedProjectIds.includes(p.id));
        return `
          ${renderPublicHeader('services')}
          <main class="container section-sm">
            <a href="#services" data-nav="#services" class="btn btn-ghost btn-sm mb-4">← Back to Services</a>
            <div class="card">
              <span class="badge badge-accent mb-2">Development Studio Service</span>
              <h1 class="text-3xl font-bold">${escapeHTML(srv.title)}</h1>
              <p class="text-secondary text-lg mt-2">${escapeHTML(srv.tagline)}</p>
              <p class="text-secondary mt-4">${escapeHTML(srv.overview)}</p>

              <div class="grid grid-2 gap-6 mt-8">
                <div class="card-elevated">
                  <h3 class="font-semibold mb-3">Problems Solved</h3>
                  <ul class="flex flex-col gap-2 text-sm text-secondary" style="padding-left:18px;">
                    ${srv.problemsSolved.map(i => `<li>${escapeHTML(i)}</li>`).join('')}
                  </ul>
                </div>
                <div class="card-elevated">
                  <h3 class="font-semibold mb-3">Capabilities</h3>
                  <ul class="flex flex-col gap-2 text-sm text-secondary" style="padding-left:18px;">
                    ${srv.capabilities.map(i => `<li>${escapeHTML(i)}</li>`).join('')}
                  </ul>
                </div>
                <div class="card-elevated">
                  <h3 class="font-semibold mb-3">Development Process</h3>
                  <ol class="flex flex-col gap-2 text-sm text-secondary" style="padding-left:18px;">
                    ${srv.process.map(i => `<li>${escapeHTML(i)}</li>`).join('')}
                  </ol>
                </div>
                <div class="card-elevated">
                  <h3 class="font-semibold mb-3">Deliverables</h3>
                  <ul class="flex flex-col gap-2 text-sm text-secondary" style="padding-left:18px;">
                    ${srv.deliverables.map(i => `<li>${escapeHTML(i)}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div class="mt-6">
                <h3 class="font-semibold mb-2">Team Capabilities</h3>
                <div class="flex flex-wrap gap-2">${srv.teamRoles.map(r => `<span class="badge badge-accent">${escapeHTML(r)}</span>`).join('')}</div>
              </div>

              <div class="mt-8 pt-6 flex items-center justify-between flex-wrap gap-4" style="border-top:1px solid var(--border);">
                <div>
                  <div class="font-semibold">Ready to scope your ${escapeHTML(srv.title)} project?</div>
                  <div class="text-xs text-secondary">Start a project inquiry to define scope, timeline, and team structure.</div>
                </div>
                <a href="#start-project?service=${encodeURIComponent(srv.title)}&mode=team" data-nav="#start-project?service=${encodeURIComponent(srv.title)}&mode=team" class="btn btn-primary">Start a Project</a>
              </div>
            </div>

            ${relProjects.length ? `
              <div class="mt-8">
                <h2 class="text-xl font-bold mb-4">Related Projects</h2>
                <div class="grid grid-2">${relProjects.map(p => renderProjectCard(p)).join('')}</div>
              </div>
            ` : ''}
          </main>
          ${renderPublicFooter()}
        `;
      }

      const featuredProjects = getVisibleProjectsForPublic().slice(0, 3);
      const featuredDevs = State.developers.filter(canViewPublicProfile).slice(0, 3);
      const featuredCollabs = getVisibleCollaborationsForPublic().slice(0, 2);

      return `
        ${renderPublicHeader('services')}
        <main>
          <section class="hero-section">
            <div class="container">
              <span class="badge badge-accent mb-3">Services & Client Acquisition</span>
              <h1 class="hero-title">Turn Your Ideas Into Digital Products.</h1>
              <p class="hero-desc">
                Engage a managed CFD Development Studio squad or hire an individual specialist from our verified Developer Marketplace.
              </p>
              <div class="grid grid-2 gap-6 mt-8">
                <div class="card">
                  <span class="badge badge-accent mb-2">Model 01 • Development Studio</span>
                  <h2 class="text-xl font-bold">Hire a CFD Team</h2>
                  <p class="text-secondary text-sm mt-2">
                    End-to-end design, engineering, and QA managed through an 8-stage workflow with a dedicated Project Lead.
                  </p>
                  <div class="flex gap-3 mt-5 flex-wrap">
                    <a href="#services/team" data-nav="#services/team" class="btn btn-primary btn-sm">Explore Team Process</a>
                    <a href="#start-project?mode=team" data-nav="#start-project?mode=team" class="btn btn-secondary btn-sm">Start a Team Project</a>
                  </div>
                </div>
                <div class="card">
                  <span class="badge badge-success mb-2">Model 02 • Developer Marketplace</span>
                  <h2 class="text-xl font-bold">Hire an Individual Developer</h2>
                  <p class="text-secondary text-sm mt-2">
                    Browse member portfolios, filter by specialization and live availability, and send direct inquiries.
                  </p>
                  <div class="flex gap-3 mt-5 flex-wrap">
                    <a href="#services/marketplace" data-nav="#services/marketplace" class="btn btn-primary btn-sm">Browse Marketplace</a>
                    <a href="#start-project?mode=individual" data-nav="#start-project?mode=individual" class="btn btn-secondary btn-sm">Select a Developer</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="mb-6">
                <div class="text-xs font-semibold text-accent uppercase mb-1">Development Studio</div>
                <h2 class="text-2xl font-bold">Studio Engineering & Design Services</h2>
              </div>
              <div class="grid grid-3">
                ${STUDIO_SERVICES.map(srv => `
                  <div class="card card-hover flex flex-col justify-between">
                    <div>
                      <h3 class="text-lg font-semibold">${escapeHTML(srv.title)}</h3>
                      <p class="text-secondary text-sm mt-2">${escapeHTML(srv.tagline)}</p>
                      <div class="flex flex-wrap gap-1 mt-3">${srv.capabilities.slice(0, 3).map(c => `<span class="tag">${escapeHTML(c)}</span>`).join('')}</div>
                    </div>
                    <div class="flex items-center justify-between mt-5 pt-3" style="border-top:1px solid var(--border);">
                      <a href="#services/studio/${srv.id}" data-nav="#services/studio/${srv.id}" class="btn btn-secondary btn-sm">Service Details</a>
                      <a href="#start-project?service=${encodeURIComponent(srv.title)}&mode=team" data-nav="#start-project?service=${encodeURIComponent(srv.title)}&mode=team" class="btn btn-ghost btn-sm text-accent">Start →</a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="mb-6">
                <div class="text-xs font-semibold text-accent uppercase mb-1">Proof of Craft</div>
                <h2 class="text-2xl font-bold">Featured Projects, Case Studies & Specialists</h2>
              </div>
              <h3 class="text-lg font-semibold mb-3">Shipped Showcase Projects</h3>
              <div class="grid grid-3 mb-8">${featuredProjects.map(p => renderProjectCard(p)).join('')}</div>

              <h3 class="text-lg font-semibold mb-3">Collaboration Case Studies</h3>
              <div class="grid grid-2 mb-8">${featuredCollabs.map(c => renderCollaborationCard(c)).join('')}</div>

              <h3 class="text-lg font-semibold mb-3">Specialist Profiles</h3>
              <div class="grid grid-3 mb-8">${featuredDevs.map(d => renderDeveloperCard(d)).join('')}</div>

              <div class="card">
                <h3 class="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                <div class="grid grid-2 gap-4">
                  <div class="card-elevated">
                    <div class="font-semibold text-sm">How do I choose between a CFD Team and an Individual Developer?</div>
                    <p class="text-secondary text-xs mt-1">Choose a CFD Team for end-to-end builds requiring UI/UX, frontend, backend, and QA coordination. Choose an Individual Developer for targeted audits, design systems, or specialized modules.</p>
                  </div>
                  <div class="card-elevated">
                    <div class="font-semibold text-sm">How is a CFD Team formed?</div>
                    <p class="text-secondary text-xs mt-1">After reviewing your requirements and scope, a Project Lead assigns specialists based on domain match and real-time availability.</p>
                  </div>
                  <div class="card-elevated">
                    <div class="font-semibold text-sm">Who retains ownership of deliverables?</div>
                    <p class="text-secondary text-xs mt-1">All source repositories, design tokens, and documentation transfer directly to the client upon milestone delivery.</p>
                  </div>
                  <div class="card-elevated">
                    <div class="font-semibold text-sm">Does submitting an inquiry send external emails?</div>
                    <p class="text-secondary text-xs mt-1">No. This frontend prototype validates your inquiry, generates a unique demonstration ID, and stores non-sensitive inquiry records locally.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderStartProjectPage(params = {}) {
      const initialMode = params.mode === 'individual' ? 'individual' : 'team';
      const initialService = params.service || 'Custom Web Applications';
      const preselectedDev = params.devId || '';
      const availableDevs = State.developers.filter(d => canViewPublicProfile(d) && d.availability !== 'Booked');

      return `
        ${renderPublicHeader('services')}
        <main class="container section-sm">
          <div style="max-width:820px;margin:0 auto;">
            <a href="#services" data-nav="#services" class="btn btn-ghost btn-sm mb-4">← Back to Services</a>
            <span class="badge badge-accent mb-2">Client Project Intake</span>
            <h1 class="text-3xl font-bold">Start a Project</h1>
            <p class="text-secondary mt-1">Define your project requirements, choose a service model, and generate a demonstration inquiry.</p>

            <div class="notice warning mt-4 mb-6">
              ${Icons.shield}
              <span><strong>Demonstration Notice:</strong> Submitting this form validates your brief and stores a local demonstration inquiry ID. No real booking or external email is transmitted.</span>
            </div>

            <form class="card" data-form="start-project">
              <h2 class="text-lg font-semibold mb-3">1. Service Selection</h2>
              <div class="grid grid-2 gap-3 mb-4">
                <label class="card-elevated flex items-start gap-3" style="cursor:pointer;">
                  <input type="radio" name="engagementMode" value="team" data-change="project-mode" ${initialMode === 'team' ? 'checked' : ''} style="margin-top:4px;" />
                  <div>
                    <div class="font-semibold text-sm">Hire a CFD Team</div>
                    <div class="text-xs text-secondary mt-1">Managed cross-functional squad with Project Lead, UI/UX, Engineering & QA.</div>
                  </div>
                </label>
                <label class="card-elevated flex items-start gap-3" style="cursor:pointer;">
                  <input type="radio" name="engagementMode" value="individual" data-change="project-mode" ${initialMode === 'individual' ? 'checked' : ''} style="margin-top:4px;" />
                  <div>
                    <div class="font-semibold text-sm">Hire an Individual Developer</div>
                    <div class="text-xs text-secondary mt-1">Direct engagement with a specific specialist from the CFD directory.</div>
                  </div>
                </label>
              </div>

              <div id="team-workflow-note" class="notice info mb-6" style="display:${initialMode === 'team' ? 'flex' : 'none'};">
                <span><strong>CFD Team Workflow:</strong> Inquiry → Requirements Review → Scope Definition → Squad Formation → Proposal & Quotation → Agreement → Development → Delivery.</span>
              </div>

              <div id="individual-dev-selector" class="card-elevated mb-6" style="display:${initialMode === 'individual' ? 'block' : 'none'};">
                <label class="form-label">Search & Select Individual Developer <span class="req">*</span></label>
                <input class="input mb-2" data-input="filter-project-dev" placeholder="Filter developers by name, specialization, or skill..." />
                <select class="select" name="selectedDeveloperId" id="selectedDeveloperId">
                  <option value="">-- Select an available developer --</option>
                  ${availableDevs.map(d => `
                    <option value="${d.id}" ${preselectedDev === d.id ? 'selected' : ''}>
                      ${escapeHTML(d.name)} — ${escapeHTML(d.specialization)} (${escapeHTML(d.availability)})
                    </option>
                  `).join('')}
                </select>
              </div>

              <h2 class="text-lg font-semibold mb-3 pt-4" style="border-top:1px solid var(--border);">2. Project Details</h2>
              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Project Name <span class="req">*</span></label>
                  <input class="input" name="projectName" required placeholder="e.g. Acme Developer Portal" />
                </div>
                <div class="form-group">
                  <label class="form-label">Service Type <span class="req">*</span></label>
                  <select class="select" name="serviceType" required>
                    ${STUDIO_SERVICES.map(s => `<option value="${escapeHTML(s.title)}" ${initialService === s.title ? 'selected' : ''}>${escapeHTML(s.title)}</option>`).join('')}
                    <option value="Mobile Application">Mobile Application</option>
                    <option value="AI/ML Integration">AI/ML Integration</option>
                    <option value="Security Audit">Security Audit</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Description & Objectives <span class="req">*</span></label>
                <textarea class="textarea" name="description" required placeholder="Outline target users, goals, and key problems to solve..."></textarea>
              </div>

              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Required Features</label>
                  <textarea class="textarea" name="requiredFeatures" placeholder="e.g. Role-based permissions, Stripe billing, reporting..."></textarea>
                </div>
                <div class="form-group">
                  <label class="form-label">Technical Preferences</label>
                  <textarea class="textarea" name="techPreferences" placeholder="e.g. TypeScript, PostgreSQL, AWS, or open to recommendation..."></textarea>
                </div>
              </div>

              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Reference Links</label>
                  <input class="input" name="referenceLinks" placeholder="https://figma.com/... or reference site" />
                </div>
                <div class="form-group">
                  <label class="form-label">Optional Attachment Preview</label>
                  <input class="input" type="file" data-change="inquiry-file" accept=".pdf,.md,.txt,.png,.jpg" />
                  <div id="attachment-preview-label" class="form-hint">No file attached</div>
                </div>
              </div>

              <h2 class="text-lg font-semibold mb-3 pt-4" style="border-top:1px solid var(--border);">3. Client Information</h2>
              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Full Name <span class="req">*</span></label>
                  <input class="input" name="clientName" required placeholder="Jordan Taylor" />
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address <span class="req">*</span></label>
                  <input class="input" type="email" name="clientEmail" required placeholder="jordan@company.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">Company</label>
                  <input class="input" name="clientCompany" placeholder="Company or Organization" />
                </div>
                <div class="form-group">
                  <label class="form-label">WhatsApp</label>
                  <input class="input" name="clientWhatsapp" placeholder="+62 812-0000-0000" />
                </div>
              </div>

              <h2 class="text-lg font-semibold mb-3 pt-4" style="border-top:1px solid var(--border);">4. Project Planning</h2>
              <div class="grid grid-3 gap-4">
                <div class="form-group">
                  <label class="form-label">Budget Range <span class="req">*</span></label>
                  <select class="select" name="budget" required>
                    <option value="$1,500 – $3,000">$1,500 – $3,000</option>
                    <option value="$3,000 – $6,000" selected>$3,000 – $6,000</option>
                    <option value="$6,000 – $12,000">$6,000 – $12,000</option>
                    <option value="$12,000+">$12,000+</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Target Deadline <span class="req">*</span></label>
                  <input class="input" type="date" name="deadline" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Urgency</label>
                  <select class="select" name="urgency">
                    <option value="Standard (2–4 weeks start)">Standard (2–4 weeks start)</option>
                    <option value="Priority (Within 7 days)">Priority (Within 7 days)</option>
                    <option value="Exploratory / Planning">Exploratory / Planning</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Additional Notes</label>
                <textarea class="textarea" name="additionalNotes" placeholder="Any extra context or questions..."></textarea>
              </div>

              <div class="flex justify-end gap-3 mt-4">
                <a href="#services" data-nav="#services" class="btn btn-secondary">Cancel</a>
                <button type="submit" class="btn btn-primary btn-lg">Submit Project Inquiry</button>
              </div>
            </form>
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function renderInquiryConfirmationPage(inquiryId) {
      const inq = State.inquiries.find(i => i.id === inquiryId);
      if (!inq) {
        return `${renderPublicHeader('services')}<main class="container section-sm"><div class="empty-state"><h2 class="text-xl font-semibold">Inquiry Not Found</h2><a href="#start-project" data-nav="#start-project" class="btn btn-primary mt-4">Start a Project</a></div></main>${renderPublicFooter()}`;
      }
      const selectedDev = inq.selectedDeveloperId ? getDevById(inq.selectedDeveloperId) : null;
      return `
        ${renderPublicHeader('services')}
        <main class="container section-sm">
          <div class="card" style="max-width:720px;margin:0 auto;">
            <span class="badge badge-success mb-3">Demonstration Inquiry Recorded</span>
            <h1 class="text-2xl font-bold">Project Inquiry Confirmed</h1>
            <p class="text-secondary mt-2">Your inquiry has been validated and saved locally in this prototype.</p>

            <div class="notice warning mt-4">
              ${Icons.shield}
              <span><strong>Disclaimer:</strong> No real booking has been created and no real email or WhatsApp message has been sent.</span>
            </div>

            <div class="card-elevated mt-6">
              <div class="grid grid-2 gap-4 text-sm">
                <div>
                  <div class="text-xs text-muted">Demonstration Inquiry ID</div>
                  <div class="mono font-semibold text-accent mt-1">${escapeHTML(inq.id)}</div>
                </div>
                <div>
                  <div class="text-xs text-muted">Selected Service</div>
                  <div class="font-semibold mt-1">${inq.engagementMode === 'team' ? 'Hire a CFD Team' : 'Hire an Individual Developer'} — ${escapeHTML(inq.serviceType)}</div>
                </div>
                <div>
                  <div class="text-xs text-muted">Project Name</div>
                  <div class="font-medium mt-1">${escapeHTML(inq.projectName)}</div>
                </div>
                <div>
                  <div class="text-xs text-muted">Client</div>
                  <div class="font-medium mt-1">${escapeHTML(inq.clientName)} (${escapeHTML(inq.clientEmail)})</div>
                </div>
                ${selectedDev ? `
                  <div>
                    <div class="text-xs text-muted">Selected Specialist</div>
                    <div class="font-medium mt-1">${escapeHTML(selectedDev.name)} (${escapeHTML(selectedDev.specialization)})</div>
                  </div>
                ` : ''}
                <div>
                  <div class="text-xs text-muted">Budget & Deadline</div>
                  <div class="font-medium mt-1">${escapeHTML(inq.budget)} • ${escapeHTML(inq.deadline)}</div>
                </div>
              </div>
            </div>

            <div class="flex gap-3 mt-6">
              <a href="#home" data-nav="#home" class="btn btn-primary">Return Home</a>
              <a href="#services" data-nav="#services" class="btn btn-secondary">Back to Services</a>
            </div>
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }

    function openContactDeveloperModal(devId, preselectedService = '') {
      const dev = getDevById(devId);
      if (!dev) return;
      const pubServices = (dev.services || []).filter(s => s.published);
      openModal(`
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            ${renderAvatar(dev.name, dev.color, 40)}
            <div>
              <h2 class="text-lg font-bold">Contact ${escapeHTML(dev.name)}</h2>
              <div class="text-xs text-secondary">${escapeHTML(dev.title)} • ${escapeHTML(dev.availability)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-ghost btn-icon" data-action="close-modal">${Icons.close}</button>
        </div>

        <div class="notice warning mb-4">
          <span>Demonstration form — stores your inquiry locally without transmitting external emails.</span>
        </div>

        <form data-form="contact-dev" data-id="${dev.id}">
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Client Name <span class="req">*</span></label>
              <input class="input" name="clientName" required placeholder="Alex Morgan" />
            </div>
            <div class="form-group">
              <label class="form-label">Email <span class="req">*</span></label>
              <input class="input" type="email" name="email" required placeholder="alex@company.com" />
            </div>
          </div>
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Company</label>
              <input class="input" name="company" placeholder="Company or Studio" />
            </div>
            <div class="form-group">
              <label class="form-label">Required Service <span class="req">*</span></label>
              <select class="select" name="requiredService" required>
                ${pubServices.map(s => `<option value="${escapeHTML(s.title)}" ${preselectedService === s.title ? 'selected' : ''}>${escapeHTML(s.title)}</option>`).join('')}
                <option value="Custom Consultation">Custom Consultation</option>
              </select>
            </div>
          </div>
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Budget <span class="req">*</span></label>
              <input class="input" name="budget" required placeholder="e.g. $2,500 – $4,000" />
            </div>
            <div class="form-group">
              <label class="form-label">Deadline <span class="req">*</span></label>
              <input class="input" type="date" name="deadline" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Project Description <span class="req">*</span></label>
            <textarea class="textarea" name="description" required placeholder="Describe goals, stack, and expected deliverables..."></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Additional Information</label>
            <input class="input" name="notes" placeholder="Optional links or timezone preferences" />
          </div>
          <div class="flex justify-end gap-2 mt-4">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Submit Demonstration Inquiry</button>
          </div>
        </form>
      `);
    }
