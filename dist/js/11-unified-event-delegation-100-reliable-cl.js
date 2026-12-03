/* ==========================================================================
       11. UNIFIED EVENT DELEGATION (100% RELIABLE CLICKS, INPUTS, FORMS)
       ========================================================================== */
    document.body.addEventListener('click', (e) => {
      // 1. Handle [data-nav] links smoothly
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        const target = navEl.getAttribute('data-nav');
        if (target) navigate(target);
        return;
      }

      // 2. Close account dropdown if clicking outside
      const dropdown = document.getElementById('account-dropdown-menu');
      if (dropdown && !e.target.closest('.dropdown-wrap')) {
        dropdown.style.display = 'none';
      }

      // 3. Handle [data-action] buttons & interactive triggers
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-action');

      if (action === 'backdrop-close') {
        if (e.target === actionEl) closeModal();
        return;
      }
      if (action === 'close-modal') {
        closeModal();
        return;
      }
      if (action === 'dismiss-toast') {
        const t = actionEl.closest('.toast');
        if (t) t.remove();
        return;
      }
      if (action === 'toggle-mobile-menu') {
        State.mobileMenuOpen = !State.mobileMenuOpen;
        renderApp();
        return;
      }
      if (action === 'toggle-account-dropdown') {
        const menu = document.getElementById('account-dropdown-menu');
        if (menu) menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
        return;
      }
      if (action === 'reset-demo-data') {
        localStorage.removeItem(STORAGE_KEY);
        State = createDefaultState();
        showToast('Demo data restored to initial state.', 'info');
        navigate('#home');
        return;
      }

      // Home Discipline Card -> Directory Filter
      if (action === 'filter-dev-spec') {
        const spec = actionEl.getAttribute('data-spec') || 'All';
        State.devSpecFilter = spec === 'AI/ML' ? 'AI Engineer' : spec === 'DevOps & Cloud' ? 'DevOps' : spec;
        navigate('#developers');
        return;
      }

      // Directory Filters
      if (action === 'set-dev-spec') {
        State.devSpecFilter = actionEl.getAttribute('data-spec') || 'All';
        renderApp();
        return;
      }
      if (action === 'reset-dev-filters') {
        State.devSearch = '';
        State.devSpecFilter = 'All';
        State.devAvailFilter = 'All';
        State.devPortfolioOnly = false;
        renderApp();
        return;
      }

      // Projects Filters
      if (action === 'set-proj-cat') {
        State.projCatFilter = actionEl.getAttribute('data-cat') || 'All';
        renderApp();
        return;
      }
      if (action === 'reset-proj-filters') {
        State.projSearch = '';
        State.projCatFilter = 'All';
        State.projTechFilter = 'All';
        State.projStatusFilter = 'All';
        renderApp();
        return;
      }

      // Events Filters & RSVP
      if (action === 'set-event-cat') {
        State.eventCatFilter = actionEl.getAttribute('data-cat') || 'All';
        renderApp();
        return;
      }
      if (action === 'cancel-event-rsvp') {
        const id = actionEl.getAttribute('data-id');
        State.registeredEventIds = State.registeredEventIds.filter(eid => eid !== id);
        saveState();
        showToast('Event registration cancelled.', 'info');
        renderApp();
        return;
      }

      // Contact Developer Modal
      if (action === 'open-contact-dev') {
        openContactDeveloperModal(actionEl.getAttribute('data-id'), actionEl.getAttribute('data-service') || '');
        return;
      }

      // Marketplace Filters
      if (action === 'reset-mkt-filters') {
        State.mktSearch = '';
        State.mktSpecFilter = 'All';
        State.mktAvailFilter = 'All';
        renderApp();
        return;
      }

      // Auth Actions
      if (action === 'demo-login') {
        const devId = actionEl.getAttribute('data-id');
        const dev = getDevById(devId);
        if (dev) {
          State.currentUserId = dev.id;
          State.authStep = 'idle';
          saveState();
          showToast('Signed in as ' + dev.name, 'success');
          navigate(dev.role === 'pending_member' ? '#join' : '#ws/overview');
        }
        return;
      }
      if (action === 'logout') {
        State.currentUserId = null;
        saveState();
        showToast('Signed out of workspace.', 'info');
        navigate('#home');
        return;
      }
      if (action === 'cancel-otp') {
        State.authStep = 'idle';
        State.pendingRegData = null;
        saveState();
        renderApp();
        return;
      }
      if (action === 'approve-pending-user') {
        const user = getCurrentUser();
        if (user) {
          user.role = 'approved_member';
          saveState();
          showToast('Membership approved! Full workspace unlocked.', 'success');
          navigate('#ws/overview');
        }
        return;
      }

      // Feed Actions
      if (action === 'set-feed-tab') {
        State.feedTab = actionEl.getAttribute('data-tab') || 'latest';
        renderApp();
        return;
      }
      if (action === 'toggle-like') {
        if (!isApprovedMember()) { showToast('Sign in as an approved member to like posts.', 'warning'); return; }
        const user = getCurrentUser();
        const post = State.posts.find(p => p.id === actionEl.getAttribute('data-id'));
        if (post) {
          const idx = post.likes.indexOf(user.id);
          if (idx >= 0) post.likes.splice(idx, 1);
          else post.likes.push(user.id);
          saveState();
          renderApp();
        }
        return;
      }
      if (action === 'toggle-bookmark') {
        if (!isApprovedMember()) { showToast('Sign in as an approved member to save posts.', 'warning'); return; }
        const user = getCurrentUser();
        const post = State.posts.find(p => p.id === actionEl.getAttribute('data-id'));
        if (post) {
          const idx = post.bookmarks.indexOf(user.id);
          if (idx >= 0) post.bookmarks.splice(idx, 1);
          else post.bookmarks.push(user.id);
          saveState();
          renderApp();
        }
        return;
      }
      if (action === 'toggle-comments') {
        const wrap = document.getElementById('comments-wrap-' + actionEl.getAttribute('data-id'));
        if (wrap) wrap.style.display = wrap.style.display === 'none' ? 'block' : 'none';
        return;
      }
      if (action === 'toggle-reply-box') {
        const box = document.getElementById('reply-box-' + actionEl.getAttribute('data-comment'));
        if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
        return;
      }
      if (action === 'edit-comment') {
        const post = State.posts.find(p => p.id === actionEl.getAttribute('data-post'));
        const cmt = post ? findCommentInTree(post.comments, actionEl.getAttribute('data-comment')) : null;
        if (!cmt) return;
        openModal(`
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-bold">Edit Comment</h3>
            <button type="button" class="btn btn-ghost btn-icon" data-action="close-modal">${Icons.close}</button>
          </div>
          <form data-form="save-edited-comment" data-post="${post.id}" data-comment="${cmt.id}">
            <div class="form-group">
              <textarea class="textarea" name="content" required>${escapeHTML(cmt.content)}</textarea>
            </div>
            <div class="flex justify-end gap-2">
              <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
              <button type="submit" class="btn btn-primary">Save</button>
            </div>
          </form>
        `);
        return;
      }
      if (action === 'delete-comment') {
        const post = State.posts.find(p => p.id === actionEl.getAttribute('data-post'));
        const cmt = post ? findCommentInTree(post.comments, actionEl.getAttribute('data-comment')) : null;
        if (cmt) {
          cmt.deleted = true;
          cmt.content = '';
          saveState();
          showToast('Comment deleted.', 'info');
          renderApp();
        }
        return;
      }
      if (action === 'open-repost') {
        if (!isApprovedMember()) { showToast('Sign in as an approved member to repost.', 'warning'); return; }
        const postId = actionEl.getAttribute('data-id');
        openModal(`
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-bold">Repost to Community Feed</h3>
            <button type="button" class="btn btn-ghost btn-icon" data-action="close-modal">${Icons.close}</button>
          </div>
          <form data-form="confirm-repost" data-id="${postId}">
            <div class="form-group">
              <label class="form-label">Optional Commentary</label>
              <textarea class="textarea" name="commentary" placeholder="Add context for your followers..."></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Repost Visibility</label>
              <select class="select" name="visibility">
                <option value="Community Only">Community Only</option>
                <option value="Public">Public</option>
              </select>
            </div>
            <div class="flex justify-end gap-2">
              <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
              <button type="submit" class="btn btn-primary">Share Repost</button>
            </div>
          </form>
        `);
        return;
      }
      if (action === 'unshare-repost') {
        const repostId = actionEl.getAttribute('data-id');
        State.posts = State.posts.filter(p => p.id !== repostId);
        saveState();
        showToast('Repost removed.', 'info');
        renderApp();
        return;
      }

      // Discussions Actions
      if (action === 'open-create-discussion') {
        openCreateDiscussionModal();
        return;
      }
      if (action === 'toggle-best-answer') {
        const disc = State.discussions.find(d => d.id === actionEl.getAttribute('data-disc'));
        const replyId = actionEl.getAttribute('data-reply');
        if (disc) {
          if (disc.bestAnswerId === replyId) {
            disc.bestAnswerId = null;
            disc.solved = false;
          } else {
            disc.bestAnswerId = replyId;
            disc.solved = true;
          }
          saveState();
          renderApp();
        }
        return;
      }

      // Internal Projects Actions
      if (action === 'open-create-project') {
        openCreateProjectModal();
        return;
      }
      if (action === 'remove-project-member') {
        const proj = State.projects.find(p => p.id === actionEl.getAttribute('data-project'));
        const devId = actionEl.getAttribute('data-dev');
        if (proj) {
          proj.contributors = proj.contributors.filter(c => c.devId !== devId);
          saveState();
          showToast('Member removed from project.', 'info');
          renderApp();
        }
        return;
      }
      if (action === 'request-showcase') {
        const proj = State.projects.find(p => p.id === actionEl.getAttribute('data-id'));
        if (proj) {
          proj.showcaseRequested = true;
          saveState();
          showToast('Submitted for Public Showcase review.', 'success');
          renderApp();
        }
        return;
      }
      if (action === 'toggle-showcase-approve') {
        const proj = State.projects.find(p => p.id === actionEl.getAttribute('data-id'));
        if (proj) {
          proj.showcaseApproved = !proj.showcaseApproved;
          if (proj.showcaseApproved) proj.visibility = 'Public';
          saveState();
          showToast(proj.showcaseApproved ? 'Approved for Public Showcase!' : 'Removed from Public Showcase.', 'success');
          renderApp();
        }
        return;
      }

      // Notifications & Messages
      if (action === 'open-notif') {
        const n = State.notifications.find(item => item.id === actionEl.getAttribute('data-id'));
        if (n) { n.read = true; saveState(); }
        navigate(actionEl.getAttribute('data-route') || '#ws/notifications');
        return;
      }
      if (action === 'mark-all-notifs-read') {
        const user = getCurrentUser();
        State.notifications.forEach(n => { if (user && n.userId === user.id) n.read = true; });
        saveState();
        showToast('All notifications marked read.', 'info');
        renderApp();
        return;
      }
      if (action === 'open-dm') {
        State.activeChatUserId = actionEl.getAttribute('data-id');
        navigate('#ws/messages');
        return;
      }
      if (action === 'select-chat-peer') {
        State.activeChatUserId = actionEl.getAttribute('data-id');
        renderApp();
        return;
      }

      // Personal Settings
      if (action === 'toggle-service-publish') {
        const user = getCurrentUser();
        const srv = user && (user.services || []).find(s => s.id === actionEl.getAttribute('data-id'));
        if (srv) {
          srv.published = !srv.published;
          saveState();
          showToast(srv.published ? 'Service published to Marketplace.' : 'Service moved to draft.', 'info');
          renderApp();
        }
        return;
      }
      if (action === 'set-availability') {
        const user = getCurrentUser();
        if (user) {
          user.availability = actionEl.getAttribute('data-status');
          saveState();
          showToast('Availability updated to ' + user.availability, 'success');
          renderApp();
        }
        return;
      }
    });

    // Live Search & Filter Inputs
    document.body.addEventListener('input', (e) => {
      const inp = e.target.getAttribute('data-input');
      if (!inp) return;
      const val = e.target.value;
      const cursorPos = e.target.selectionStart;

      if (inp === 'dev-search') {
        State.devSearch = val;
        renderApp();
      } else if (inp === 'proj-search') {
        State.projSearch = val;
        renderApp();
      } else if (inp === 'mkt-search') {
        State.mktSearch = val;
        renderApp();
      } else if (inp === 'disc-search') {
        State.discSearch = val;
        renderApp();
      } else if (inp === 'filter-project-dev') {
        const sel = document.getElementById('selectedDeveloperId');
        if (sel) {
          const q = val.toLowerCase();
          const availableDevs = State.developers.filter(d => canViewPublicProfile(d) && d.availability !== 'Booked' &&
            (!q || d.name.toLowerCase().includes(q) || d.specialization.toLowerCase().includes(q) || d.skills.some(s => s.toLowerCase().includes(q))));
          sel.innerHTML = `<option value="">-- Select an available developer (${availableDevs.length}) --</option>` +
            availableDevs.map(d => `<option value="${d.id}">${escapeHTML(d.name)} — ${escapeHTML(d.specialization)} (${escapeHTML(d.availability)})</option>`).join('');
        }
        return;
      }

      const restored = document.querySelector(`[data-input="${inp}"]`);
      if (restored) {
        restored.focus();
        try { restored.setSelectionRange(cursorPos, cursorPos); } catch (_) {}
      }
    });

    // Select & Checkbox Changes
    document.body.addEventListener('change', (e) => {
      const chg = e.target.getAttribute('data-change');
      if (!chg) return;

      if (chg === 'dev-avail') { State.devAvailFilter = e.target.value; renderApp(); }
      else if (chg === 'dev-sort') { State.devSort = e.target.value; renderApp(); }
      else if (chg === 'dev-portfolio-only') { State.devPortfolioOnly = e.target.checked; renderApp(); }
      else if (chg === 'proj-tech') { State.projTechFilter = e.target.value; renderApp(); }
      else if (chg === 'proj-status') { State.projStatusFilter = e.target.value; renderApp(); }
      else if (chg === 'feed-cat') { State.feedCatFilter = e.target.value; renderApp(); }
      else if (chg === 'disc-cat') { State.discCatFilter = e.target.value; renderApp(); }
      else if (chg === 'disc-solved') { State.discSolvedFilter = e.target.value; renderApp(); }
      else if (chg === 'disc-sort') { State.discSort = e.target.value; renderApp(); }
      else if (chg === 'mkt-spec') { State.mktSpecFilter = e.target.value; renderApp(); }
      else if (chg === 'mkt-avail') { State.mktAvailFilter = e.target.value; renderApp(); }
      else if (chg === 'project-mode') {
        const isTeam = e.target.value === 'team';
        const teamNote = document.getElementById('team-workflow-note');
        const indBox = document.getElementById('individual-dev-selector');
        if (teamNote) teamNote.style.display = isTeam ? 'flex' : 'none';
        if (indBox) indBox.style.display = isTeam ? 'none' : 'block';
      } else if (chg === 'inquiry-file') {
        const lbl = document.getElementById('attachment-preview-label');
        const file = e.target.files && e.target.files[0];
        if (lbl) lbl.textContent = file ? `Attached: ${file.name} (${Math.round(file.size / 1024)} KB)` : 'No file attached';
      } else if (chg === 'project-progress') {
        const p = State.projects.find(item => item.id === e.target.getAttribute('data-id'));
        if (p) { p.progress = Number(e.target.value); saveState(); renderApp(); }
      } else if (chg === 'project-status') {
        const p = State.projects.find(item => item.id === e.target.getAttribute('data-id'));
        if (p) { p.status = e.target.value; saveState(); showToast('Status updated.', 'info'); renderApp(); }
      } else if (chg === 'project-visibility') {
        const p = State.projects.find(item => item.id === e.target.getAttribute('data-id'));
        if (p) { p.visibility = e.target.value; saveState(); showToast('Visibility updated.', 'info'); renderApp(); }
      }
    });

    // Global Workspace Quick Jump Search (Enter key)
    document.body.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Enter' && e.target.getAttribute('data-keydown') === 'ws-global-search') {
        const q = e.target.value.trim().toLowerCase();
        if (!q) return;
        if (q.includes('disc')) navigate('#ws/discussions');
        else if (q.includes('proj')) navigate('#ws/projects');
        else if (q.includes('mem')) navigate('#ws/members');
        else if (q.includes('event')) navigate('#ws/events');
        else if (q.includes('msg') || q.includes('mess')) navigate('#ws/messages');
        else navigate('#ws/feed');
      }
    });

    // Unified Form Submissions
    document.body.addEventListener('submit', (e) => {
      const form = e.target.closest('form[data-form]');
      if (!form) return;
      e.preventDefault();
      const formType = form.getAttribute('data-form');
      const fd = new FormData(form);

      if (formType === 'event-rsvp') {
        const eventId = form.getAttribute('data-id');
        if (!State.registeredEventIds.includes(eventId)) State.registeredEventIds.push(eventId);
        saveState();
        showToast('Event RSVP confirmed (Demo)!', 'success');
        renderApp();
        return;
      }

      if (formType === 'contact-dev') {
        const devId = form.getAttribute('data-id');
        const id = 'DS-DEV-' + Math.floor(1000 + Math.random() * 9000);
        State.inquiries.unshift({
          id, engagementMode: 'individual', selectedDeveloperId: devId,
          serviceType: fd.get('requiredService'), projectName: 'Direct Specialist Inquiry',
          clientName: fd.get('clientName'), clientEmail: fd.get('email'),
          budget: fd.get('budget'), deadline: fd.get('deadline'),
          description: fd.get('description'), createdAt: new Date().toISOString()
        });
        saveState();
        closeModal();
        showToast('Demonstration inquiry recorded (' + id + ')', 'success');
        navigate('#inquiry-confirmation/' + id);
        return;
      }

      if (formType === 'start-project') {
        const mode = fd.get('engagementMode') || 'team';
        const selectedDev = fd.get('selectedDeveloperId') || '';
        if (mode === 'individual' && !selectedDev) {
          showToast('Please select an individual developer.', 'warning');
          return;
        }
        const id = 'DS-INQ-2026-' + Math.floor(1000 + Math.random() * 9000);
        State.inquiries.unshift({
          id, engagementMode: mode, selectedDeveloperId: selectedDev,
          projectName: fd.get('projectName'), serviceType: fd.get('serviceType'),
          description: fd.get('description'), requiredFeatures: fd.get('requiredFeatures'),
          techPreferences: fd.get('techPreferences'), referenceLinks: fd.get('referenceLinks'),
          clientName: fd.get('clientName'), clientEmail: fd.get('clientEmail'),
          clientCompany: fd.get('clientCompany'), clientWhatsapp: fd.get('clientWhatsapp'),
          budget: fd.get('budget'), deadline: fd.get('deadline'), urgency: fd.get('urgency')
        });
        saveState();
        showToast('Inquiry submitted (' + id + ')', 'success');
        navigate('#inquiry-confirmation/' + id);
        return;
      }

      if (formType === 'demo-login') {
        const ident = (fd.get('identifier') || '').trim().toLowerCase();
        const found = State.developers.find(d => d.handle.toLowerCase() === ident || d.name.toLowerCase().includes(ident));
        if (!found) {
          showToast('Member handle not found. Try "nadia" or "raka".', 'danger');
          return;
        }
        State.currentUserId = found.id;
        saveState();
        showToast('Signed in as ' + found.name, 'success');
        navigate(found.role === 'pending_member' ? '#join' : '#ws/overview');
        return;
      }

      if (formType === 'demo-register') {
        const code = (fd.get('inviteCode') || '').trim().toUpperCase();
        if (code !== 'CFD-2026') {
          showToast('Invalid invitation code. Use CFD-2026.', 'danger');
          return;
        }
        State.pendingRegData = {
          fullName: fd.get('fullName'),
          handle: (fd.get('handle') || 'member').toLowerCase().replace(/[^a-z0-9_-]/g, ''),
          email: fd.get('email'),
          specialization: fd.get('specialization'),
          title: fd.get('title')
        };
        State.authStep = 'otp';
        saveState();
        renderApp();
        return;
      }

      if (formType === 'verify-otp') {
        const otp = (fd.get('otpCode') || '').trim();
        if (otp !== '482910') {
          showToast('Invalid OTP. Enter 482910 for this prototype.', 'danger');
          return;
        }
        const reg = State.pendingRegData;
        const newDev = {
          id: 'dev-' + Date.now(), handle: reg.handle, name: reg.fullName, title: reg.title,
          specialization: reg.specialization, disciplineFilter: reg.specialization,
          bio: 'New CFD community member exploring collaborations and open-source builds.',
          experience: 'Community Member', skills: [reg.specialization, 'Git'], languages: ['TypeScript'],
          availability: 'Available', activeDaysAgo: 0, color: '#7C8CFF',
          github: '', portfolio: '', role: 'pending_member',
          visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
          services: []
        };
        State.developers.push(newDev);
        State.currentUserId = newDev.id;
        State.authStep = 'idle';
        State.pendingRegData = null;
        saveState();
        showToast('OTP Verified! Account created in Pending Approval state.', 'success');
        renderApp();
        return;
      }

      if (formType === 'create-post') {
        const user = getCurrentUser();
        if (!user || !isApprovedMember()) return;
        const visibility = fd.get('visibility') || 'Community Only';
        const rawTags = (fd.get('tags') || '').split(',').map(s => s.trim()).filter(Boolean);
        const rawImgs = (fd.get('imageUrls') || '').split(',').map(s => s.trim()).filter(Boolean);
        const linkUrl = (fd.get('linkUrl') || '').trim();

        const publishPost = () => {
          State.posts.unshift({
            id: 'post-' + Date.now(), authorId: user.id,
            category: fd.get('category') || 'General', visibility,
            createdAt: 'Just now', timestamp: Date.now(),
            content: fd.get('content'), codeSnippet: (fd.get('codeSnippet') || '').trim(),
            link: linkUrl ? { url: linkUrl, title: linkUrl } : null,
            images: rawImgs, tags: rawTags, likes: [], bookmarks: [], repostOf: null, comments: []
          });
          saveState();
          showToast('Post published (' + visibility + ').', 'success');
          renderApp();
        };

        if (visibility === 'Public') {
          openModal(`
            <h3 class="text-lg font-bold mb-2">Confirm Public Post Visibility</h3>
            <p class="text-secondary text-sm mb-4">You selected <strong>Public</strong> visibility. Guests and visitors outside the CFD member workspace will be able to read this post.</p>
            <div class="flex justify-end gap-2">
              <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
              <button type="button" class="btn btn-primary" id="confirm-public-post-btn">Confirm & Publish Publicly</button>
            </div>
          `);
          const confirmBtn = document.getElementById('confirm-public-post-btn');
          if (confirmBtn) confirmBtn.onclick = () => { closeModal(); publishPost(); };
        } else {
          publishPost();
        }
        return;
      }

      if (formType === 'add-comment') {
        const user = getCurrentUser();
        const post = State.posts.find(p => p.id === form.getAttribute('data-id'));
        if (user && post) {
          post.comments.push({
            id: 'cmt-' + Date.now(), authorId: user.id,
            content: fd.get('commentText'), createdAt: 'Just now', deleted: false, replies: []
          });
          saveState();
          renderApp();
        }
        return;
      }

      if (formType === 'add-reply') {
        const user = getCurrentUser();
        const post = State.posts.find(p => p.id === form.getAttribute('data-post'));
        const parentCmt = post ? findCommentInTree(post.comments, form.getAttribute('data-comment')) : null;
        if (user && parentCmt) {
          parentCmt.replies = parentCmt.replies || [];
          parentCmt.replies.push({
            id: 'cmt-' + Date.now(), authorId: user.id,
            content: fd.get('replyText'), createdAt: 'Just now', deleted: false, replies: []
          });
          saveState();
          renderApp();
        }
        return;
      }

      if (formType === 'save-edited-comment') {
        const post = State.posts.find(p => p.id === form.getAttribute('data-post'));
        const cmt = post ? findCommentInTree(post.comments, form.getAttribute('data-comment')) : null;
        if (cmt) {
          cmt.content = fd.get('content');
          saveState();
          closeModal();
          showToast('Comment updated.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'confirm-repost') {
        const user = getCurrentUser();
        const origId = form.getAttribute('data-id');
        if (user && origId) {
          State.posts.unshift({
            id: 'post-' + Date.now(), authorId: user.id,
            category: 'General', visibility: fd.get('visibility') || 'Community Only',
            createdAt: 'Just now', timestamp: Date.now(),
            content: (fd.get('commentary') || '').trim(), codeSnippet: '',
            link: null, images: [], tags: [], likes: [], bookmarks: [], repostOf: origId, comments: []
          });
          saveState();
          closeModal();
          showToast('Reposted to feed.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'create-discussion') {
        const user = getCurrentUser();
        if (!user) return;
        const newDisc = {
          id: 'disc-' + Date.now(), title: fd.get('title'), category: fd.get('category'),
          authorId: user.id, createdAt: 'Just now',
          tags: (fd.get('tags') || '').split(',').map(s => s.trim()).filter(Boolean),
          solved: false, bestAnswerId: null, body: fd.get('body'),
          codeSnippet: (fd.get('codeSnippet') || '').trim(), replies: []
        };
        State.discussions.unshift(newDisc);
        saveState();
        closeModal();
        showToast('Discussion published.', 'success');
        navigate('#ws/discussions/' + newDisc.id);
        return;
      }

      if (formType === 'add-discussion-reply') {
        const user = getCurrentUser();
        const disc = State.discussions.find(d => d.id === form.getAttribute('data-id'));
        if (user && disc) {
          disc.replies.push({
            id: 'ans-' + Date.now(), authorId: user.id, createdAt: 'Just now',
            body: fd.get('replyBody'), codeSnippet: (fd.get('replyCode') || '').trim()
          });
          saveState();
          showToast('Reply added.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'create-internal-project') {
        const user = getCurrentUser();
        if (!user) return;
        const newProj = {
          id: 'proj-' + Date.now(), title: fd.get('title'), category: fd.get('category'),
          status: 'Planning', visibility: fd.get('visibility') || 'Community Only',
          showcaseApproved: false, showcaseRequested: false, accent: '#7C8CFF',
          summary: fd.get('summary'), overview: fd.get('summary'), objectives: 'Deliver milestone v1.',
          problems: 'Defined in workspace scope.', approach: 'Iterative engineering sprints.',
          technologies: (fd.get('technologies') || 'TypeScript').split(',').map(s => s.trim()).filter(Boolean),
          contributors: [{ devId: user.id, role: 'Project Owner' }],
          timeline: '6 Weeks', results: 'In active development.',
          liveDemo: '', githubUrl: '', progress: 15,
          startDate: new Date().toISOString().slice(0, 10), deadline: fd.get('deadline') || '2026-06-30',
          ownerId: user.id, notes: 'Project workspace initialized.'
        };
        State.projects.unshift(newProj);
        saveState();
        closeModal();
        showToast('Internal project created.', 'success');
        navigate('#ws/projects/' + newProj.id);
        return;
      }

      if (formType === 'add-project-member') {
        const proj = State.projects.find(p => p.id === form.getAttribute('data-id'));
        if (proj) {
          proj.contributors.push({ devId: fd.get('devId'), role: fd.get('role') });
          saveState();
          showToast('Team member added.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'save-project-notes') {
        const proj = State.projects.find(p => p.id === form.getAttribute('data-id'));
        if (proj) {
          proj.notes = fd.get('notes');
          saveState();
          showToast('Workspace notes saved.', 'success');
        }
        return;
      }

      if (formType === 'send-dm') {
        const user = getCurrentUser();
        const toId = form.getAttribute('data-to');
        if (user && toId) {
          State.messages.push({
            id: 'msg-' + Date.now(), fromId: user.id, toId,
            text: fd.get('dmText'), time: 'Just now'
          });
          saveState();
          renderApp();
        }
        return;
      }

      if (formType === 'save-profile') {
        const user = getCurrentUser();
        if (user) {
          user.name = fd.get('name');
          user.title = fd.get('title');
          user.specialization = fd.get('specialization');
          user.experience = fd.get('experience');
          user.bio = fd.get('bio');
          user.skills = (fd.get('skills') || '').split(',').map(s => s.trim()).filter(Boolean);
          user.github = fd.get('github');
          user.portfolio = fd.get('portfolio');
          saveState();
          showToast('Developer profile updated.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'add-my-service') {
        const user = getCurrentUser();
        if (user) {
          user.services = user.services || [];
          user.services.push({
            id: 'srv-' + Date.now(),
            title: fd.get('title'),
            desc: fd.get('desc'),
            priceRange: fd.get('priceRange'),
            delivery: fd.get('delivery') || '2 weeks',
            published: form.querySelector('[name="published"]').checked
          });
          saveState();
          showToast('Service added to your profile.', 'success');
          renderApp();
        }
        return;
      }

      if (formType === 'save-visibility') {
        const user = getCurrentUser();
        if (user) {
          user.visibility = {
            profile: fd.get('profile'),
            skills: fd.get('skills'),
            projects: fd.get('projects'),
            collaborations: fd.get('collaborations'),
            github: fd.get('github'),
            portfolio: fd.get('portfolio')
          };
          saveState();
          showToast('Visibility preferences saved.', 'success');
          renderApp();
        }
        return;
      }
    });

    window.addEventListener('hashchange', renderApp);
    window.addEventListener('DOMContentLoaded', () => {
      if (!window.location.hash) window.location.hash = '#home';
      renderApp();
    });
    renderApp();
