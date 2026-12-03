/* ==========================================================================
       8. P2 AUTHENTICATION & ONBOARDING DEMONSTRATION
       ========================================================================== */
    function renderAuthPage(mode = 'login') {
      const user = getCurrentUser();

      if (user && user.role === 'pending_member') {
        return `
          ${renderPublicHeader(mode)}
          <main class="container section-sm">
            <div class="card" style="max-width:540px;margin:0 auto;">
              <span class="badge badge-warning mb-3">Pending Membership Approval</span>
              <h1 class="text-2xl font-bold">Application Under Community Review</h1>
              <p class="text-secondary text-sm mt-2">
                Welcome, <strong>${escapeHTML(user.name)}</strong>. Your email OTP verification is complete, and your membership is in the <strong>Pending Approval</strong> state.
              </p>
              <div class="card-elevated mt-4 text-sm">
                <div><strong>Discipline:</strong> ${escapeHTML(user.specialization)}</div>
                <div class="mt-1"><strong>Access Level:</strong> Read-only public views until approved by a community moderator.</div>
              </div>
              <div class="flex flex-wrap gap-3 mt-6">
                <button type="button" class="btn btn-primary" data-action="approve-pending-user">Simulate Moderator Approval</button>
                <a href="#ws/feed" data-nav="#ws/feed" class="btn btn-secondary">Browse Public Feed</a>
                <button type="button" class="btn btn-ghost text-danger" data-action="logout">Logout</button>
              </div>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      if (State.authStep === 'otp' && State.pendingRegData) {
        return `
          ${renderPublicHeader('join')}
          <main class="container section-sm">
            <div class="card" style="max-width:480px;margin:0 auto;">
              <span class="badge badge-accent mb-3">Step 2 of 2 • Simulated Email OTP</span>
              <h1 class="text-2xl font-bold">Verify Your Email</h1>
              <p class="text-secondary text-sm mt-2">
                Simulated verification code sent to <strong>${escapeHTML(State.pendingRegData.email)}</strong>.
              </p>
              <div class="notice info mt-4 mb-4">
                <span>Demonstration OTP Code: <strong class="mono">482910</strong> (No real email sent).</span>
              </div>
              <form data-form="verify-otp">
                <div class="form-group">
                  <label class="form-label">6-Digit Demonstration OTP <span class="req">*</span></label>
                  <input class="input mono" name="otpCode" value="482910" maxlength="6" required />
                </div>
                <div class="flex gap-2">
                  <button type="submit" class="btn btn-primary" style="flex:1;">Verify OTP</button>
                  <button type="button" class="btn btn-secondary" data-action="cancel-otp">Cancel</button>
                </div>
              </form>
            </div>
          </main>
          ${renderPublicFooter()}
        `;
      }

      return `
        ${renderPublicHeader(mode)}
        <main class="container section-sm">
          <div style="max-width:560px;margin:0 auto;">
            <div class="notice warning mb-5">
              ${Icons.shield}
              <span><strong>Security Notice:</strong> Real authentication and authorization require a secure backend. This prototype uses simulated local accounts and never stores real passwords or tokens.</span>
            </div>

            <div class="card mb-6">
              <div class="text-xs font-semibold text-accent uppercase mb-2">Instant Demonstration Accounts</div>
              <p class="text-secondary text-xs mb-3">Click any account below to test approved member, project lead, or pending states immediately:</p>
              <div class="flex flex-col gap-2">
                <button type="button" class="btn btn-secondary justify-between" data-action="demo-login" data-id="dev-1">
                  <span><strong>Nadia Pramudita</strong> — Approved Member (Principal Frontend)</span>
                  <span class="badge badge-success">Approved</span>
                </button>
                <button type="button" class="btn btn-secondary justify-between" data-action="demo-login" data-id="dev-2">
                  <span><strong>Raka Mahendra</strong> — Project Lead (Staff Backend)</span>
                  <span class="badge badge-accent">Project Lead</span>
                </button>
                <button type="button" class="btn btn-secondary justify-between" data-action="demo-login" data-id="dev-12">
                  <span><strong>Hana Watanabe</strong> — Pending Approval State</span>
                  <span class="badge badge-warning">Pending</span>
                </button>
              </div>
            </div>

            ${mode === 'login' ? `
              <div class="card">
                <h1 class="text-2xl font-bold">Member Login</h1>
                <p class="text-secondary text-sm mt-1">Sign in using any seeded member handle (e.g. nadia, raka, claire).</p>
                <form class="mt-4" data-form="demo-login">
                  <div class="form-group">
                    <label class="form-label">Member Handle or Name <span class="req">*</span></label>
                    <input class="input" name="identifier" required value="nadia" placeholder="e.g. nadia" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Simulated Session Passphrase (Not Stored)</label>
                    <input class="input" type="password" value="demo-session" required />
                  </div>
                  <button type="submit" class="btn btn-primary w-full">Sign In to Workspace</button>
                </form>
                <div class="text-sm text-secondary mt-4 text-center">
                  New to CFD? <a href="#join" data-nav="#join" class="text-accent font-medium">Join with Invitation Code</a>
                </div>
              </div>
            ` : `
              <div class="card">
                <h1 class="text-2xl font-bold">Join CFD Community</h1>
                <p class="text-secondary text-sm mt-1">Register using an invitation code to start OTP verification.</p>
                <form class="mt-4" data-form="demo-register">
                  <div class="form-group">
                    <label class="form-label">Invitation Code <span class="req">*</span></label>
                    <input class="input mono" name="inviteCode" required value="CFD-2026" />
                    <span class="form-hint">Demonstration Invitation Code: <strong class="mono text-primary">CFD-2026</strong></span>
                  </div>
                  <div class="grid grid-2 gap-3">
                    <div class="form-group">
                      <label class="form-label">Full Name <span class="req">*</span></label>
                      <input class="input" name="fullName" required placeholder="Jordan Vance" />
                    </div>
                    <div class="form-group">
                      <label class="form-label">Handle <span class="req">*</span></label>
                      <input class="input mono" name="handle" required placeholder="jordanv" />
                    </div>
                  </div>
                  <div class="grid grid-2 gap-3">
                    <div class="form-group">
                      <label class="form-label">Email <span class="req">*</span></label>
                      <input class="input" type="email" name="email" required placeholder="jordan@example.dev" />
                    </div>
                    <div class="form-group">
                      <label class="form-label">Discipline</label>
                      <select class="select" name="specialization">
                        ${SEED_DISCIPLINES.map(d => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.name)}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Professional Title <span class="req">*</span></label>
                    <input class="input" name="title" required placeholder="e.g. Fullstack Software Engineer" />
                  </div>
                  <button type="submit" class="btn btn-primary w-full">Continue to Email OTP</button>
                </form>
                <div class="text-sm text-secondary mt-4 text-center">
                  Already a member? <a href="#login" data-nav="#login" class="text-accent font-medium">Login here</a>
                </div>
              </div>
            `}
          </div>
        </main>
        ${renderPublicFooter()}
      `;
    }
