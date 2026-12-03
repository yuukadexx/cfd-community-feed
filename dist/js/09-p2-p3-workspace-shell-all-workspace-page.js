/* ==========================================================================
       9. P2 & P3 WORKSPACE SHELL & ALL WORKSPACE PAGES
       ========================================================================== */
    function renderWorkspaceShell(subPage, contentHtml, pageTitle) {
      const user = getCurrentUser();
      const unreadCount = user ? State.notifications.filter(n => n.userId === user.id && !n.read).length : 0;

      const workspaceNav = [
        { key: 'overview', label: 'Overview', hash: '#ws/overview', icon: Icons.home },
        { key: 'feed', label: 'Community Feed', hash: '#ws/feed', icon: Icons.feed },
        { key: 'discussions', label: 'Discussions', hash: '#ws/discussions', icon: Icons.message },
        { key: 'projects', label: 'Projects', hash: '#ws/projects', icon: Icons.folder },
        { key: 'members', label: 'Members', hash: '#ws/members', icon: Icons.users },
        { key: 'events', label: 'Events', hash: '#ws/events', icon: Icons.calendar },
        { key: 'notifications', label: 'Notifications', hash: '#ws/notifications', icon: Icons.bell, badge: unreadCount },
        { key: 'messages', label: 'Messages', hash: '#ws/messages', icon: Icons.send }
      ];

      const personalNav = [
        { key: 'profile', label: 'My Profile', hash: '#ws/profile', icon: Icons.user },
        { key: 'services', label: 'My Services', hash: '#ws/services', icon: Icons.briefcase },
        { key: 'portfolio', label: 'My Portfolio', hash: '#ws/portfolio', icon: Icons.layers },
        { key: 'availability', label: 'Availability', hash: '#ws/availability', icon: Icons.clock },
        { key: 'settings', label: 'Settings', hash: '#ws/settings', icon: Icons.settings }
      ];

      const navMarkup = `
        <div class="ws-nav-section">
          <div class="ws-nav-label">Workspace</div>
          ${workspaceNav.map(item => `
            <a href="${item.hash}" data-nav="${item.hash}" class="ws-nav-item ${subPage === item.key ? 'active' : ''}">
              <span class="flex items-center gap-2">${item.icon}<span>${item.label}</span></span>
              ${item.badge ? `<span class="badge badge-accent">${item.badge}</span>` : ''}
            </a>
          `).join('')}
        </div>
        <div class="ws-nav-section">
          <div class="ws-nav-label">Personal</div>
          ${personalNav.map(item => `
            <a href="${item.hash}" data-nav="${item.hash}" class="ws-nav-item ${subPage === item.key ? 'active' : ''}">
              <span class="flex items-center gap-2">${item.icon}<span>${item.label}</span></span>
            </a>
          `).join('')}
        </div>
        <div class="ws-nav-section" style="margin-top:auto;padding-bottom:16px;">
          <a href="#home" data-nav="#home" class="ws-nav-item">
            <span class="flex items-center gap-2">${Icons.globe}<span>Public Website</span></span>
          </a>
        </div>
      `;

      return `
        <div class="ws-shell">
          <aside class="ws-sidebar" aria-label="Workspace Sidebar">
            <div class="ws-sidebar-header">
              <a href="#home" data-nav="#home" class="brand">
                <span class="brand-mark">&lt;/&gt;</span>
                <span>CFD</span>
              </a>
              <span class="badge text-xs">WS</span>
            </div>
            ${navMarkup}
          </aside>

          ${State.mobileMenuOpen ? `
            <div class="drawer-overlay" data-action="toggle-mobile-menu"></div>
            <aside class="drawer-panel">
              <div class="flex items-center justify-between">
                <a href="#home" data-nav="#home" class="brand">
                  <span class="brand-mark">&lt;/&gt;</span>
                  <span>CFD</span>
                </a>
                <button type="button" class="btn btn-ghost btn-icon" data-action="toggle-mobile-menu">${Icons.close}</button>
              </div>
              ${navMarkup}
            </aside>
          ` : ''}

          <div class="ws-main">
            <header class="ws-topbar">
              <div class="flex items-center gap-3">
                <button type="button" class="btn btn-secondary btn-icon mobile-only" data-action="toggle-mobile-menu" aria-label="Open Workspace Menu">${Icons.menu}</button>
                <h1 class="font-semibold text-base">${escapeHTML(pageTitle)}</h1>
              </div>

              <div class="flex items-center gap-3">
                <div style="max-width:230px;width:100%;" class="desktop-only">
                  <input class="input" data-keydown="ws-global-search" style="padding:6px 10px;font-size:0.82rem;" placeholder="Jump: feed, projects, disc..." />
                </div>

                <a href="#ws/notifications" data-nav="#ws/notifications" class="btn btn-secondary btn-icon" style="position:relative;" aria-label="Notifications">
                  ${Icons.bell}
                  ${unreadCount > 0 ? `<span style="position:absolute;top:-4px;right:-4px;background:var(--accent);color:#0E1015;font-size:0.68rem;font-weight:700;padding:1px 5px;border-radius:99px;">${unreadCount}</span>` : ''}
                </a>

                ${user ? `
                  <div class="dropdown-wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-account-dropdown">
                      ${renderAvatar(user.name, user.color, 22)}
                      <span class="desktop-only">${escapeHTML(user.name.split(' ')[0])}</span>
                    </button>
                    <div id="account-dropdown-menu" class="dropdown-menu" style="display:none;">
                      <div class="text-xs text-muted" style="padding:6px 10px;">Signed in as <strong>@${escapeHTML(user.handle)}</strong></div>
                      <a href="#ws/profile" data-nav="#ws/profile" class="dropdown-item">${Icons.user} My Profile</a>
                      <a href="#ws/settings" data-nav="#ws/settings" class="dropdown-item">${Icons.settings} Visibility & Settings</a>
                      <a href="#home" data-nav="#home" class="dropdown-item">${Icons.globe} Public Website</a>
                      <button type="button" class="dropdown-item text-danger" data-action="logout">Logout</button>
                    </div>
                  </div>
                ` : `
                  <a href="#login" data-nav="#login" class="btn btn-primary btn-sm">Member Login</a>
                `}
              </div>
            </header>

            <div class="ws-content">${contentHtml}</div>
          </div>
        </div>
      `;
    }

    function renderGuestRestrictionNotice(featureName) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">${Icons.lock}</div>
          <h2 class="text-xl font-semibold">Approved Member Access Required</h2>
          <p class="text-secondary text-sm mt-2" style="max-width:460px;margin:8px auto 0;">
            <strong>${escapeHTML(featureName)}</strong> is restricted to approved CFD community members. Sign in with a demo account or apply with an invitation code.
          </p>
          <div class="flex justify-center gap-3 mt-5 flex-wrap">
            <a href="#login" data-nav="#login" class="btn btn-primary">Sign In / Switch Demo Account</a>
            <a href="#ws/feed" data-nav="#ws/feed" class="btn btn-secondary">Read Public Feed</a>
          </div>
        </div>
      `;
    }

    function renderWsOverview() {
      const user = getCurrentUser();
      if (!user) return renderWorkspaceShell('overview', renderGuestRestrictionNotice('Workspace Overview'), 'Overview');

      const myProjects = State.projects.filter(p => p.ownerId === user.id || p.contributors.some(c => c.devId === user.id));
      const unreadNotifs = State.notifications.filter(n => n.userId === user.id && !n.read);

      const html = `
        ${user.role === 'pending_member' ? `
          <div class="notice warning mb-6">
            ${Icons.shield}
            <div class="flex items-center justify-between flex-wrap gap-3" style="flex:1;">
              <span>Your account is in <strong>Pending Approval</strong> state. Some private workspace features are restricted until approved.</span>
              <button type="button" class="btn btn-primary btn-sm" data-action="approve-pending-user">Approve Demo Account</button>
            </div>
          </div>
        ` : ''}

        <div class="card mb-6" style="background:linear-gradient(120deg, var(--surface) 0%, #1D2130 100%);">
          <div class="flex items-center justify-between flex-wrap gap-4">
            <div>
              <span class="badge badge-accent mb-2">${user.role === 'project_lead' ? 'Project Lead' : user.role === 'approved_member' ? 'Approved Member' : 'Pending Member'}</span>
              <h2 class="text-2xl font-bold">Welcome back, ${escapeHTML(user.name)}</h2>
              <p class="text-secondary text-sm mt-1">${escapeHTML(user.title)} • Availability: <strong>${escapeHTML(user.availability)}</strong></p>
            </div>
            <div class="flex gap-2 flex-wrap">
              <a href="#ws/feed" data-nav="#ws/feed" class="btn btn-primary btn-sm">Open Community Feed</a>
              <a href="#ws/projects" data-nav="#ws/projects" class="btn btn-secondary btn-sm">Internal Projects</a>
            </div>
          </div>
        </div>

        <div class="grid grid-4 mb-6">
          <div class="card">
            <div class="text-xs text-muted">Community Members</div>
            <div class="text-2xl font-bold mt-1">${State.developers.length}</div>
            <div class="text-xs text-success mt-1">${State.developers.filter(d => d.availability === 'Available').length} available</div>
          </div>
          <div class="card">
            <div class="text-xs text-muted">Your Projects</div>
            <div class="text-2xl font-bold mt-1">${myProjects.length}</div>
            <div class="text-xs text-secondary mt-1">${State.projects.length} total builds</div>
          </div>
          <div class="card">
            <div class="text-xs text-muted">Discussions</div>
            <div class="text-2xl font-bold mt-1">${State.discussions.length}</div>
            <div class="text-xs text-accent mt-1">${State.discussions.filter(d => d.solved).length} solved</div>
          </div>
          <div class="card">
            <div class="text-xs text-muted">Unread Notifications</div>
            <div class="text-2xl font-bold mt-1">${unreadNotifs.length}</div>
            <div class="text-xs text-secondary mt-1"><a href="#ws/notifications" data-nav="#ws/notifications" class="text-accent">View inbox →</a></div>
          </div>
        </div>

        <div class="grid grid-2 gap-6">
          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-semibold">Announcements & Notifications</h3>
              <span class="badge badge-accent">Workspace</span>
            </div>
            <div class="flex flex-col gap-3">
              <div class="card-elevated">
                <div class="font-medium text-sm">Winter Build Sprint Open for Squads</div>
                <p class="text-xs text-secondary mt-1">Assemble a 2–4 member squad in Internal Projects and submit completed work for the Public Showcase.</p>
              </div>
              <div class="card-elevated">
                <div class="font-medium text-sm">Granular Visibility System Active</div>
                <p class="text-xs text-secondary mt-1">Manage Public vs. Community Only visibility in Personal → Settings.</p>
              </div>
            </div>

            <h3 class="font-semibold mt-6 mb-3">Recent Notifications</h3>
            ${unreadNotifs.length === 0 ? `<div class="text-xs text-muted">No unread notifications.</div>` : `
              <div class="flex flex-col gap-2">
                ${unreadNotifs.slice(0, 3).map(n => `
                  <button type="button" class="card-elevated text-xs flex items-center justify-between w-full text-left"
                    data-action="open-notif" data-id="${n.id}" data-route="${n.targetRoute}">
                    <span>${escapeHTML(n.text)}</span>
                    <span class="text-muted">${escapeHTML(n.time)}</span>
                  </button>
                `).join('')}
              </div>
            `}
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-semibold">Recent Discussions</h3>
              <a href="#ws/discussions" data-nav="#ws/discussions" class="text-xs text-accent">All Discussions →</a>
            </div>
            <div class="flex flex-col gap-2">
              ${State.discussions.slice(0, 3).map(d => `
                <a href="#ws/discussions/${d.id}" data-nav="#ws/discussions/${d.id}" class="card-elevated card-hover">
                  <div class="flex items-center justify-between gap-2">
                    <span class="badge">${escapeHTML(d.category)}</span>
                    ${d.solved ? '<span class="badge badge-success">Solved</span>' : '<span class="badge badge-warning">Open</span>'}
                  </div>
                  <div class="font-medium text-sm mt-2">${escapeHTML(d.title)}</div>
                </a>
              `).join('')}
            </div>

            <div class="flex items-center justify-between mt-6 mb-3">
              <h3 class="font-semibold">Upcoming Events</h3>
              <a href="#ws/events" data-nav="#ws/events" class="text-xs text-accent">Calendar →</a>
            </div>
            <div class="flex flex-col gap-2">
              ${State.events.slice(0, 2).map(ev => `
                <a href="#events/${ev.id}" data-nav="#events/${ev.id}" class="card-elevated card-hover flex items-center justify-between">
                  <div>
                    <div class="font-medium text-sm">${escapeHTML(ev.title)}</div>
                    <div class="text-xs text-muted">${escapeHTML(ev.date)} • ${escapeHTML(ev.category)}</div>
                  </div>
                  <span class="text-accent text-xs">Details →</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      return renderWorkspaceShell('overview', html, 'Workspace Overview');
    }

    /* --- FEED --- */
    function countAllComments(comments) {
      let total = 0;
      for (const c of (comments || [])) {
        total += 1;
        if (c.replies && c.replies.length) total += countAllComments(c.replies);
      }
      return total;
    }

    function renderCommentNodes(postId, comments, depth = 1) {
      if (!comments || comments.length === 0) return '';
      const user = getCurrentUser();
      const canInteract = isApprovedMember();

      return comments.map(c => {
        const author = getDevById(c.authorId);
        const isOwn = user && user.id === c.authorId;
        const threadClass = depth > 3 ? 'comment-thread depth-max' : 'comment-thread';
        return `
          <div class="${threadClass}">
            <div class="comment-item">
              ${c.deleted ? `<div class="text-xs text-muted italic">[This comment was deleted by its author]</div>` : `
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    ${author ? renderAvatar(author.name, author.color, 24) : ''}
                    <span class="text-xs font-semibold">${author ? escapeHTML(author.name) : 'Member'}</span>
                    <span class="text-xs text-muted">@${author ? escapeHTML(author.handle) : 'member'} • ${escapeHTML(c.createdAt)}</span>
                  </div>
                  ${isOwn ? `
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-ghost btn-sm text-xs" style="padding:2px 6px;" data-action="edit-comment" data-post="${postId}" data-comment="${c.id}">Edit</button>
                      <button type="button" class="btn btn-ghost btn-sm text-xs text-danger" style="padding:2px 6px;" data-action="delete-comment" data-post="${postId}" data-comment="${c.id}">Delete</button>
                    </div>
                  ` : ''}
                </div>
                <div class="text-sm mt-2" style="white-space:pre-line;">${formatMentions(c.content)}</div>
                ${canInteract ? `
                  <div class="mt-2">
                    <button type="button" class="text-xs text-accent font-medium" data-action="toggle-reply-box" data-comment="${c.id}">Reply</button>
                  </div>
                  <div id="reply-box-${c.id}" style="display:none;" class="mt-2">
                    <form data-form="add-reply" data-post="${postId}" data-comment="${c.id}" data-handle="${author ? escapeHTML(author.handle) : ''}">
                      <div class="flex gap-2">
                        <input class="input" name="replyText" required value="@${author ? escapeHTML(author.handle) : ''} " placeholder="Write a reply..." />
                        <button type="submit" class="btn btn-primary btn-sm">Reply</button>
                      </div>
                    </form>
                  </div>
                ` : ''}
              `}
            </div>
            ${c.replies && c.replies.length ? renderCommentNodes(postId, c.replies, depth + 1) : ''}
          </div>
        `;
      }).join('');
    }

    function renderFeedPostCard(post) {
      const user = getCurrentUser();
      const canInteract = isApprovedMember();
      const author = getDevById(post.authorId);
      const isLiked = user && post.likes.includes(user.id);
      const isBookmarked = user && post.bookmarks.includes(user.id);
      const totalComments = countAllComments(post.comments);

      const originalPost = post.repostOf ? State.posts.find(p => p.id === post.repostOf) : null;
      const originalAuthor = originalPost ? getDevById(originalPost.authorId) : null;
      const shareCount = State.posts.filter(p => p.repostOf === post.id).length;
      const userActiveRepost = user ? State.posts.find(p => p.repostOf === post.id && p.authorId === user.id) : null;

      return `
        <article class="feed-post">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              ${author ? renderAvatar(author.name, author.color, 40) : ''}
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <a href="#developers/${author ? author.handle : ''}" data-nav="#developers/${author ? author.handle : ''}" class="font-semibold text-sm">${author ? escapeHTML(author.name) : 'Member'}</a>
                  <span class="text-xs text-muted">@${author ? escapeHTML(author.handle) : ''}</span>
                  <span class="badge">${escapeHTML(post.category)}</span>
                </div>
                <div class="text-xs text-muted">${author ? escapeHTML(author.title) : ''} • ${escapeHTML(post.createdAt)}</div>
              </div>
            </div>
            <span class="badge ${post.visibility === 'Public' ? 'badge-success' : post.visibility === 'Private' ? 'badge-danger' : 'badge-accent'}">${escapeHTML(post.visibility)}</span>
          </div>

          ${post.content ? `<div class="mt-3 text-sm" style="white-space:pre-line;">${formatMentions(post.content)}</div>` : ''}
          ${post.codeSnippet ? `<pre class="code-block mt-3">${escapeHTML(post.codeSnippet)}</pre>` : ''}

          ${post.images && post.images.length ? `
            <div class="grid ${post.images.length > 1 ? 'grid-2' : ''} gap-2 mt-3">
              ${post.images.map((imgUrl, idx) => `
                <div style="border:1px solid var(--border);border-radius:var(--r-sm);overflow:hidden;background:var(--secondary);">
                  <img src="${escapeHTML(imgUrl)}" alt="Post attachment ${idx + 1}" style="width:100%;max-height:240px;object-fit:cover;display:block;" />
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${post.link && post.link.url ? `
            <a href="${escapeHTML(post.link.url)}" target="_blank" rel="noopener" class="card-elevated card-hover flex items-center justify-between mt-3">
              <div>
                <div class="text-sm font-medium text-accent">${escapeHTML(post.link.title || post.link.url)}</div>
                <div class="text-xs text-muted truncate">${escapeHTML(post.link.url)}</div>
              </div>
              ${Icons.external}
            </a>
          ` : ''}

          ${post.repostOf ? `
            <div class="card-elevated mt-3" style="border-left:3px solid var(--accent);">
              ${originalPost ? `
                <div class="flex items-center gap-2 text-xs text-secondary mb-1">
                  ${Icons.repeat}
                  <span>Reposted from <strong>${originalAuthor ? escapeHTML(originalAuthor.name) : 'Member'}</strong> (@${originalAuthor ? escapeHTML(originalAuthor.handle) : ''})</span>
                </div>
                <div class="text-sm">${formatMentions(originalPost.content)}</div>
                ${originalPost.codeSnippet ? `<pre class="code-block mt-2">${escapeHTML(originalPost.codeSnippet)}</pre>` : ''}
              ` : `<div class="text-xs text-muted italic">Original post is no longer available.</div>`}
            </div>
          ` : ''}

          ${post.tags && post.tags.length ? `
            <div class="flex flex-wrap gap-1 mt-3">${post.tags.map(t => `<span class="tag">#${escapeHTML(t)}</span>`).join('')}</div>
          ` : ''}

          <div class="flex items-center justify-between flex-wrap gap-2 mt-4 pt-3" style="border-top:1px solid var(--border);">
            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-like" data-id="${post.id}">
                ${isLiked ? Icons.heartFill : Icons.heart}
                <span>${post.likes.length}</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-comments" data-id="${post.id}">
                ${Icons.message}
                <span>${totalComments}</span>
              </button>
              ${post.visibility !== 'Private' ? (
                userActiveRepost ? `
                  <button type="button" class="btn btn-ghost btn-sm text-accent" data-action="unshare-repost" data-id="${userActiveRepost.id}">
                    ${Icons.repeat} <span>Reposted (${shareCount})</span>
                  </button>
                ` : `
                  <button type="button" class="btn btn-ghost btn-sm" data-action="open-repost" data-id="${post.id}">
                    ${Icons.repeat} <span>${shareCount}</span>
                  </button>
                `
              ) : `<span class="text-xs text-muted">Private</span>`}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-bookmark" data-id="${post.id}">
              ${isBookmarked ? Icons.bookmarkFill : Icons.bookmark}
              <span>${isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <div id="comments-wrap-${post.id}" class="mt-3 pt-3" style="border-top:1px solid var(--border);">
            ${canInteract ? `
              <form data-form="add-comment" data-id="${post.id}" class="flex gap-2">
                <input class="input" name="commentText" required placeholder="Add a comment or @mention..." />
                <button type="submit" class="btn btn-secondary btn-sm">Comment</button>
              </form>
            ` : `
              <div class="text-xs text-secondary flex items-center justify-between p-2 rounded" style="background:var(--secondary);">
                <span>Guests can read Public posts & comments. Sign in as an approved member to participate.</span>
                <a href="#login" data-nav="#login" class="text-accent font-medium">Login</a>
              </div>
            `}
            ${renderCommentNodes(post.id, post.comments, 1)}
          </div>
        </article>
      `;
    }

    function renderWsFeed() {
      const user = getCurrentUser();
      const canPost = isApprovedMember();
      const categories = ['All', 'General', 'Technical Sharing', 'Questions', 'Project Updates', 'Achievements', 'Resource Sharing'];

      let visiblePosts = State.posts.filter(p => {
        if (p.visibility === 'Public') return true;
        if (!user) return false;
        if (p.visibility === 'Community Only' && canPost) return true;
        if (p.visibility === 'Private' && p.authorId === user.id) return true;
        return false;
      });

      if (State.feedCatFilter !== 'All') visiblePosts = visiblePosts.filter(p => p.category === State.feedCatFilter);

      if (State.feedTab === 'saved') {
        visiblePosts = user ? visiblePosts.filter(p => p.bookmarks.includes(user.id)) : [];
      } else if (State.feedTab === 'for-you' && user) {
        const userSkills = new Set((user.skills || []).map(s => s.toLowerCase()));
        visiblePosts = [...visiblePosts].sort((a, b) => {
          const scoreA = (a.tags || []).filter(t => userSkills.has(t.toLowerCase())).length;
          const scoreB = (b.tags || []).filter(t => userSkills.has(t.toLowerCase())).length;
          return scoreB - scoreA || b.timestamp - a.timestamp;
        });
      } else {
        visiblePosts = [...visiblePosts].sort((a, b) => b.timestamp - a.timestamp);
      }

      const html = `
        ${!user ? `
          <div class="notice info mb-5">
            ${Icons.globe}
            <div class="flex items-center justify-between flex-wrap gap-2" style="flex:1;">
              <span><strong>Guest Public Feed:</strong> Reading Public posts only. Sign in as an approved member to post, like, comment, repost, or save.</span>
              <a href="#login" data-nav="#login" class="btn btn-primary btn-sm">Sign In / Join</a>
            </div>
          </div>
        ` : ''}

        ${canPost ? `
          <div class="card mb-6">
            <div class="flex items-center gap-3 mb-3">
              ${renderAvatar(user.name, user.color, 36)}
              <div>
                <div class="font-semibold text-sm">Share with CFD</div>
                <div class="text-xs text-muted">Supports text, code snippets, image URLs, links, tags, and @mentions</div>
              </div>
            </div>
            <form data-form="create-post">
              <div class="form-group">
                <textarea class="textarea" name="content" required placeholder="Share a technical insight, project update, question, or @mention a member..."></textarea>
              </div>
              <div class="grid grid-3 gap-3 mb-3">
                <div>
                  <label class="form-label">Category</label>
                  <select class="select" name="category">
                    <option value="General">General</option>
                    <option value="Technical Sharing" selected>Technical Sharing</option>
                    <option value="Questions">Questions</option>
                    <option value="Project Updates">Project Updates</option>
                    <option value="Achievements">Achievements</option>
                    <option value="Resource Sharing">Resource Sharing</option>
                  </select>
                </div>
                <div>
                  <label class="form-label">Visibility (Default: Community Only)</label>
                  <select class="select" name="visibility">
                    <option value="Community Only" selected>Community Only</option>
                    <option value="Public">Public (Confirmation Required)</option>
                    <option value="Private">Private (Only Me)</option>
                  </select>
                </div>
                <div>
                  <label class="form-label">Technology Tags</label>
                  <input class="input" name="tags" placeholder="TypeScript, Go, PostgreSQL" />
                </div>
              </div>
              <details class="mb-3">
                <summary class="text-xs text-accent font-medium" style="cursor:pointer;">+ Attach Code Snippet, Link, or Image Previews</summary>
                <div class="grid grid-2 gap-3 mt-3">
                  <div>
                    <label class="form-label">Code Snippet</label>
                    <textarea class="textarea mono" name="codeSnippet" style="min-height:74px;" placeholder="const res = await run();"></textarea>
                  </div>
                  <div class="flex flex-col gap-2">
                    <div>
                      <label class="form-label">Reference Link URL</label>
                      <input class="input" name="linkUrl" placeholder="https://..." />
                    </div>
                    <div>
                      <label class="form-label">Image URLs (comma separated)</label>
                      <input class="input" name="imageUrls" placeholder="https://placehold.co/600x300/191B21/7C8CFF?text=Diagram" />
                    </div>
                  </div>
                </div>
              </details>
              <div class="flex items-center justify-between">
                <span class="text-xs text-muted">Mention members with @handle</span>
                <button type="submit" class="btn btn-primary btn-sm">Publish Post</button>
              </div>
            </form>
          </div>
        ` : ''}

        <div class="flex items-center justify-between flex-wrap gap-3 mb-4">
          <div class="tabs">
            <button type="button" class="tab-btn ${State.feedTab === 'for-you' ? 'active' : ''}" data-action="set-feed-tab" data-tab="for-you">For You</button>
            <button type="button" class="tab-btn ${State.feedTab === 'latest' ? 'active' : ''}" data-action="set-feed-tab" data-tab="latest">Latest</button>
            <button type="button" class="tab-btn ${State.feedTab === 'saved' ? 'active' : ''}" data-action="set-feed-tab" data-tab="saved">Saved</button>
          </div>
          <select class="select" style="width:auto;" data-change="feed-cat">
            ${categories.map(c => `<option value="${c}" ${State.feedCatFilter === c ? 'selected' : ''}>Category: ${c}</option>`).join('')}
          </select>
        </div>

        ${visiblePosts.length === 0 ? `
          <div class="empty-state">
            <h3 class="text-lg font-semibold">No posts in this view</h3>
            <p class="text-secondary text-sm mt-1">${State.feedTab === 'saved' ? 'Bookmark posts to save them here.' : 'Try another category or tab.'}</p>
          </div>
        ` : visiblePosts.map(p => renderFeedPostCard(p)).join('')}
      `;
      return renderWorkspaceShell('feed', html, 'Community Feed');
    }

    /* --- DISCUSSIONS (P3) --- */
    function renderWsDiscussions(discId = null) {
      if (!isApprovedMember()) return renderWorkspaceShell('discussions', renderGuestRestrictionNotice('Technical Discussions'), 'Discussions');
      const user = getCurrentUser();
      const categories = ['All', 'Web', 'Frontend', 'Backend', 'Mobile', 'UI/UX', 'AI/ML', 'Cybersecurity', 'DevOps', 'Programming Help', 'General Tech'];

      if (discId) {
        const d = State.discussions.find(item => item.id === discId);
        if (!d) return renderWorkspaceShell('discussions', `<div class="empty-state"><h3>Discussion Not Found</h3><a href="#ws/discussions" data-nav="#ws/discussions" class="btn btn-secondary mt-3">Back</a></div>`, 'Discussions');
        const author = getDevById(d.authorId);
        const isAuthor = user.id === d.authorId;

        const html = `
          <a href="#ws/discussions" data-nav="#ws/discussions" class="btn btn-ghost btn-sm mb-4">← Back to Discussions</a>
          <div class="card mb-6">
            <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div class="flex items-center gap-2">
                <span class="badge badge-accent">${escapeHTML(d.category)}</span>
                ${d.solved ? '<span class="badge badge-success">Solved</span>' : '<span class="badge badge-warning">Unsolved</span>'}
              </div>
              <span class="text-xs text-muted">Posted ${escapeHTML(d.createdAt)}</span>
            </div>
            <h2 class="text-2xl font-bold">${escapeHTML(d.title)}</h2>
            <div class="flex items-center gap-2 mt-3">
              ${author ? renderAvatar(author.name, author.color, 28) : ''}
              <span class="text-sm font-medium">${author ? escapeHTML(author.name) : 'Member'}</span>
            </div>
            <p class="text-secondary mt-4" style="white-space:pre-line;">${formatMentions(d.body)}</p>
            ${d.codeSnippet ? `<pre class="code-block mt-4">${escapeHTML(d.codeSnippet)}</pre>` : ''}
            <div class="flex flex-wrap gap-1 mt-4">${(d.tags || []).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
          </div>

          <h3 class="text-lg font-semibold mb-3">${d.replies.length} Repl${d.replies.length === 1 ? 'y' : 'ies'}</h3>
          <div class="flex flex-col gap-3 mb-6">
            ${d.replies.map(rep => {
              const repAuthor = getDevById(rep.authorId);
              const isBest = d.bestAnswerId === rep.id;
              return `
                <div class="card" style="${isBest ? 'border-color:var(--success);' : ''}">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <div class="flex items-center gap-2">
                      ${repAuthor ? renderAvatar(repAuthor.name, repAuthor.color, 28) : ''}
                      <span class="font-semibold text-sm">${repAuthor ? escapeHTML(repAuthor.name) : 'Member'}</span>
                      <span class="text-xs text-muted">${escapeHTML(rep.createdAt)}</span>
                      ${isBest ? `<span class="badge badge-success">${Icons.check} Best Answer</span>` : ''}
                    </div>
                    ${isAuthor ? `
                      <button type="button" class="btn btn-sm ${isBest ? 'btn-secondary' : 'btn-primary'}"
                        data-action="toggle-best-answer" data-disc="${d.id}" data-reply="${rep.id}">
                        ${isBest ? 'Unmark Best Answer' : 'Select Best Answer'}
                      </button>
                    ` : ''}
                  </div>
                  <p class="text-secondary text-sm mt-3" style="white-space:pre-line;">${formatMentions(rep.body)}</p>
                  ${rep.codeSnippet ? `<pre class="code-block mt-3">${escapeHTML(rep.codeSnippet)}</pre>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="card">
            <h3 class="font-semibold mb-3">Post a Technical Reply</h3>
            <form data-form="add-discussion-reply" data-id="${d.id}">
              <div class="form-group">
                <label class="form-label">Response <span class="req">*</span></label>
                <textarea class="textarea" name="replyBody" required placeholder="Share your architectural reasoning or solution..."></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Optional Code Snippet</label>
                <textarea class="textarea mono" name="replyCode" style="min-height:72px;" placeholder="// Optional code snippet"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-sm">Submit Reply</button>
            </form>
          </div>
        `;
        return renderWorkspaceShell('discussions', html, 'Discussion Thread');
      }

      let list = [...State.discussions];
      if (State.discSearch.trim()) {
        const q = State.discSearch.toLowerCase();
        list = list.filter(d => d.title.toLowerCase().includes(q) || d.body.toLowerCase().includes(q) || (d.tags || []).some(t => t.toLowerCase().includes(q)));
      }
      if (State.discCatFilter !== 'All') list = list.filter(d => d.category === State.discCatFilter);
      if (State.discSolvedFilter === 'Solved') list = list.filter(d => d.solved);
      if (State.discSolvedFilter === 'Unsolved') list = list.filter(d => !d.solved);
      if (State.discSort === 'most-replied') list.sort((a, b) => b.replies.length - a.replies.length);

      const html = `
        <div class="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <h2 class="text-xl font-bold">Technical Discussions & Q&A</h2>
            <p class="text-secondary text-sm">Peer problem-solving across 10 engineering categories.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-create-discussion">${Icons.plus} Start Discussion</button>
        </div>

        <div class="card mb-5">
          <div class="grid grid-4 gap-3">
            <input class="input" data-input="disc-search" value="${escapeHTML(State.discSearch)}" placeholder="Search discussions or tags..." />
            <select class="select" data-change="disc-cat">
              ${categories.map(c => `<option value="${c}" ${State.discCatFilter === c ? 'selected' : ''}>Category: ${c}</option>`).join('')}
            </select>
            <select class="select" data-change="disc-solved">
              <option value="All" ${State.discSolvedFilter === 'All' ? 'selected' : ''}>Status: All</option>
              <option value="Solved" ${State.discSolvedFilter === 'Solved' ? 'selected' : ''}>Solved Only</option>
              <option value="Unsolved" ${State.discSolvedFilter === 'Unsolved' ? 'selected' : ''}>Unsolved Only</option>
            </select>
            <select class="select" data-change="disc-sort">
              <option value="latest" ${State.discSort === 'latest' ? 'selected' : ''}>Sort: Latest</option>
              <option value="most-replied" ${State.discSort === 'most-replied' ? 'selected' : ''}>Sort: Most Replied</option>
            </select>
          </div>
        </div>

        ${list.length === 0 ? `
          <div class="empty-state"><h3 class="text-lg font-semibold">No discussions match your filter</h3></div>
        ` : `
          <div class="flex flex-col gap-3">
            ${list.map(d => {
              const author = getDevById(d.authorId);
              return `
                <a href="#ws/discussions/${d.id}" data-nav="#ws/discussions/${d.id}" class="card card-hover">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2 flex-wrap mb-1">
                        <span class="badge badge-accent">${escapeHTML(d.category)}</span>
                        ${d.solved ? '<span class="badge badge-success">Solved</span>' : '<span class="badge badge-warning">Unsolved</span>'}
                        <span class="text-xs text-muted">by ${author ? escapeHTML(author.name) : 'Member'} • ${escapeHTML(d.createdAt)}</span>
                      </div>
                      <h3 class="font-semibold text-base">${escapeHTML(d.title)}</h3>
                      <div class="flex flex-wrap gap-1 mt-2">${(d.tags || []).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
                    </div>
                    <span class="badge">${d.replies.length} repl${d.replies.length === 1 ? 'y' : 'ies'}</span>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        `}
      `;
      return renderWorkspaceShell('discussions', html, 'Discussions');
    }

    function openCreateDiscussionModal() {
      const categories = ['Web', 'Frontend', 'Backend', 'Mobile', 'UI/UX', 'AI/ML', 'Cybersecurity', 'DevOps', 'Programming Help', 'General Tech'];
      openModal(`
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold">Start a Technical Discussion</h2>
          <button type="button" class="btn btn-ghost btn-icon" data-action="close-modal">${Icons.close}</button>
        </div>
        <form data-form="create-discussion">
          <div class="form-group">
            <label class="form-label">Discussion Title <span class="req">*</span></label>
            <input class="input" name="title" required placeholder="e.g. Rate-limiting multi-tenant GraphQL resolvers?" />
          </div>
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Category <span class="req">*</span></label>
              <select class="select" name="category">${categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Technology Tags</label>
              <input class="input" name="tags" placeholder="GraphQL, Redis, Node.js" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Details & Context <span class="req">*</span></label>
            <textarea class="textarea" name="body" required placeholder="Describe the technical context and constraints..."></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Optional Code Snippet</label>
            <textarea class="textarea mono" name="codeSnippet" style="min-height:76px;" placeholder="// Optional snippet"></textarea>
          </div>
          <div class="flex justify-end gap-2 mt-4">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Publish Discussion</button>
          </div>
        </form>
      `);
    }

    /* --- INTERNAL PROJECTS (P3) --- */
    function renderWsProjects(projectId = null) {
      if (!isApprovedMember()) return renderWorkspaceShell('projects', renderGuestRestrictionNotice('Internal Collaborative Projects'), 'Internal Projects');
      const user = getCurrentUser();

      if (projectId) {
        const p = State.projects.find(item => item.id === projectId);
        if (!p) return renderWorkspaceShell('projects', `<div class="empty-state"><h3>Project Not Found</h3><a href="#ws/projects" data-nav="#ws/projects" class="btn btn-secondary mt-3">Back</a></div>`, 'Project Workspace');
        const canManage = p.ownerId === user.id || user.role === 'project_lead';
        const availableMembersToAdd = State.developers.filter(d => !p.contributors.some(c => c.devId === d.id));

        const html = `
          <a href="#ws/projects" data-nav="#ws/projects" class="btn btn-ghost btn-sm mb-4">← Back to Internal Projects</a>
          <div class="card mb-6">
            <div class="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div class="flex items-center gap-2 flex-wrap mb-2">
                  <span class="badge badge-accent">${escapeHTML(p.category)}</span>
                  <span class="badge badge-success">${escapeHTML(p.status)}</span>
                  <span class="badge">${escapeHTML(p.visibility)}</span>
                  ${p.showcaseApproved ? '<span class="badge badge-success">Public Showcase Approved</span>' : p.showcaseRequested ? '<span class="badge badge-warning">Showcase Review Pending</span>' : ''}
                </div>
                <h2 class="text-2xl font-bold">${escapeHTML(p.title)}</h2>
                <p class="text-secondary text-sm mt-1">${escapeHTML(p.summary)}</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                ${p.liveDemo ? `<a href="${escapeHTML(p.liveDemo)}" target="_blank" class="btn btn-secondary btn-sm">${Icons.external} Demo</a>` : ''}
                ${p.githubUrl ? `<a href="${escapeHTML(p.githubUrl)}" target="_blank" class="btn btn-secondary btn-sm">${Icons.github} Repo</a>` : ''}
              </div>
            </div>

            <div class="mt-6">
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="text-secondary">Progress (${escapeHTML(p.startDate || '2026-01-01')} → ${escapeHTML(p.deadline || 'TBD')})</span>
                <span class="font-semibold text-accent">${p.progress ?? 50}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${p.progress ?? 50}%;"></div></div>
              ${canManage ? `
                <div class="flex items-center gap-3 mt-3">
                  <label class="text-xs text-muted">Update Progress:</label>
                  <input type="range" min="0" max="100" value="${p.progress ?? 50}" data-change="project-progress" data-id="${p.id}" style="flex:1;max-width:240px;" />
                </div>
              ` : ''}
            </div>
          </div>

          <div class="grid grid-2 gap-6 mb-6">
            <div class="card">
              <h3 class="font-semibold mb-2">Overview & Objectives</h3>
              <p class="text-secondary text-sm">${escapeHTML(p.overview)}</p>
              <p class="text-secondary text-sm mt-2"><strong>Objectives:</strong> ${escapeHTML(p.objectives)}</p>
              <div class="mt-4">
                <div class="text-xs font-semibold text-muted uppercase mb-2">Technologies</div>
                <div class="flex flex-wrap gap-1">${p.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
              </div>
            </div>

            <div class="card">
              <div class="flex items-center justify-between mb-3">
                <h3 class="font-semibold">Team Management (${p.contributors.length})</h3>
              </div>
              <div class="flex flex-col gap-2 mb-4">
                ${p.contributors.map(c => {
                  const dev = getDevById(c.devId);
                  if (!dev) return '';
                  return `
                    <div class="card-elevated flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        ${renderAvatar(dev.name, dev.color, 30)}
                        <div>
                          <div class="text-sm font-medium">${escapeHTML(dev.name)}</div>
                          <div class="text-xs text-accent">${escapeHTML(c.role)}</div>
                        </div>
                      </div>
                      ${canManage && p.contributors.length > 1 ? `
                        <button type="button" class="btn btn-ghost btn-sm text-danger" data-action="remove-project-member" data-project="${p.id}" data-dev="${dev.id}">Remove</button>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>

              ${canManage && availableMembersToAdd.length ? `
                <form data-form="add-project-member" data-id="${p.id}" class="flex gap-2 flex-wrap">
                  <select class="select" name="devId" style="flex:1;min-width:140px;">
                    ${availableMembersToAdd.map(d => `<option value="${d.id}">${escapeHTML(d.name)} (${escapeHTML(d.specialization)})</option>`).join('')}
                  </select>
                  <input class="input" name="role" required placeholder="Role (e.g. QA Engineer)" style="flex:1;min-width:140px;" />
                  <button type="submit" class="btn btn-secondary btn-sm">Add</button>
                </form>
              ` : ''}
            </div>
          </div>

          <div class="grid grid-2 gap-6">
            <div class="card">
              <h3 class="font-semibold mb-2">Workspace Notes</h3>
              <form data-form="save-project-notes" data-id="${p.id}">
                <textarea class="textarea" name="notes" placeholder="Architecture decisions, sprint notes, links...">${escapeHTML(p.notes || '')}</textarea>
                <button type="submit" class="btn btn-secondary btn-sm mt-2">Save Notes</button>
              </form>
            </div>

            <div class="card">
              <h3 class="font-semibold mb-2">Status, Visibility & Public Showcase</h3>
              <div class="grid grid-2 gap-3 mt-3">
                <div>
                  <label class="form-label">Project Status</label>
                  <select class="select" data-change="project-status" data-id="${p.id}" ${!canManage ? 'disabled' : ''}>
                    ${['Planning', 'In Progress', 'Review', 'Completed', 'Archived'].map(st => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="form-label">Visibility</label>
                  <select class="select" data-change="project-visibility" data-id="${p.id}" ${!canManage ? 'disabled' : ''}>
                    ${['Private', 'Community Only', 'Unlisted', 'Public'].map(v => `<option value="${v}" ${p.visibility === v ? 'selected' : ''}>${v}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="mt-4 pt-4 flex items-center justify-between flex-wrap gap-2" style="border-top:1px solid var(--border);">
                <div>
                  <div class="text-sm font-medium">Public Showcase Submission</div>
                  <div class="text-xs text-muted">Requires approval before appearing on public Projects page.</div>
                </div>
                <div class="flex gap-2">
                  ${!p.showcaseApproved ? `
                    <button type="button" class="btn btn-secondary btn-sm" data-action="request-showcase" data-id="${p.id}">
                      ${p.showcaseRequested ? 'Requested (Pending)' : 'Submit for Showcase'}
                    </button>
                  ` : ''}
                  ${user.role === 'project_lead' ? `
                    <button type="button" class="btn btn-primary btn-sm" data-action="toggle-showcase-approve" data-id="${p.id}">
                      ${p.showcaseApproved ? 'Revoke Showcase' : 'Approve Showcase'}
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        `;
        return renderWorkspaceShell('projects', html, p.title);
      }

      const html = `
        <div class="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <h2 class="text-xl font-bold">Internal Collaborative Projects</h2>
            <p class="text-secondary text-sm">Manage active builds, team assignments, progress, and showcase submissions.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-create-project">${Icons.plus} Create Project</button>
        </div>

        <div class="grid grid-3">
          ${State.projects.map(p => `
            <div class="card card-hover flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="badge badge-accent">${escapeHTML(p.status)}</span>
                  <span class="badge">${escapeHTML(p.visibility)}</span>
                </div>
                <h3 class="font-semibold text-base">${escapeHTML(p.title)}</h3>
                <p class="text-secondary text-xs mt-1">${escapeHTML(p.summary)}</p>
                <div class="mt-3">
                  <div class="flex justify-between text-xs text-muted mb-1">
                    <span>Progress</span><span>${p.progress ?? 50}%</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${p.progress ?? 50}%;"></div></div>
                </div>
              </div>
              <div class="flex items-center justify-between mt-4 pt-3" style="border-top:1px solid var(--border);">
                <span class="text-xs text-muted">${p.contributors.length} members</span>
                <a href="#ws/projects/${p.id}" data-nav="#ws/projects/${p.id}" class="btn btn-secondary btn-sm">Open Workspace</a>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      return renderWorkspaceShell('projects', html, 'Internal Projects');
    }

    function openCreateProjectModal() {
      openModal(`
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold">Create Internal Project</h2>
          <button type="button" class="btn btn-ghost btn-icon" data-action="close-modal">${Icons.close}</button>
        </div>
        <form data-form="create-internal-project">
          <div class="form-group">
            <label class="form-label">Project Title <span class="req">*</span></label>
            <input class="input" name="title" required placeholder="e.g. PulseGraph Query Optimizer" />
          </div>
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Category</label>
              <select class="select" name="category">
                <option value="Web Application">Web Application</option>
                <option value="Website">Website</option>
                <option value="E-Commerce">E-Commerce</option>
                <option value="Mobile Application">Mobile Application</option>
                <option value="UI/UX">UI/UX</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Open Source">Open Source</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Initial Visibility</label>
              <select class="select" name="visibility">
                <option value="Community Only">Community Only</option>
                <option value="Private">Private</option>
                <option value="Unlisted">Unlisted</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Summary & Objectives <span class="req">*</span></label>
            <textarea class="textarea" name="summary" required placeholder="What problem does this project solve?"></textarea>
          </div>
          <div class="grid grid-2 gap-3">
            <div class="form-group">
              <label class="form-label">Technologies (comma separated)</label>
              <input class="input" name="technologies" placeholder="TypeScript, Go, PostgreSQL" />
            </div>
            <div class="form-group">
              <label class="form-label">Target Deadline</label>
              <input class="input" type="date" name="deadline" />
            </div>
          </div>
          <div class="flex justify-end gap-2 mt-4">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Create Workspace</button>
          </div>
        </form>
      `);
    }

    /* --- WORKSPACE MEMBERS, EVENTS, NOTIFICATIONS, MESSAGES & PERSONAL PAGES --- */
    function renderWsMembers() {
      if (!isApprovedMember()) return renderWorkspaceShell('members', renderGuestRestrictionNotice('Member Directory'), 'Members');
      const html = `
        <div class="mb-5">
          <h2 class="text-xl font-bold">Community Members (${State.developers.length})</h2>
          <p class="text-secondary text-sm">Connect with fellow engineers, start direct messages, or invite to projects.</p>
        </div>
        <div class="grid grid-3">
          ${State.developers.map(dev => `
            <div class="card flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3">
                  ${renderAvatar(dev.name, dev.color, 42)}
                  <div>
                    <div class="font-semibold text-sm">${escapeHTML(dev.name)}</div>
                    <div class="text-xs text-secondary">${escapeHTML(dev.title)}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 mt-3">
                  <span class="badge badge-accent">${escapeHTML(dev.specialization)}</span>
                  <span class="badge">${escapeHTML(dev.availability)}</span>
                </div>
              </div>
              <div class="flex gap-2 mt-4 pt-3" style="border-top:1px solid var(--border);">
                <a href="#developers/${dev.handle}" data-nav="#developers/${dev.handle}" class="btn btn-secondary btn-sm" style="flex:1;">Profile</a>
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-action="open-dm" data-id="${dev.id}">Message</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      return renderWorkspaceShell('members', html, 'Members');
    }

    function renderWsEvents() {
      if (!isApprovedMember()) return renderWorkspaceShell('events', renderGuestRestrictionNotice('Workspace Events'), 'Events');
      const html = `
        <div class="mb-5">
          <h2 class="text-xl font-bold">Community Events & Clinics</h2>
          <p class="text-secondary text-sm">RSVP for live architecture clinics, design critiques, and build sprints.</p>
        </div>
        <div class="grid grid-2">${State.events.map(ev => renderEventCard(ev)).join('')}</div>
      `;
      return renderWorkspaceShell('events', html, 'Events');
    }

    function renderWsNotifications() {
      if (!isApprovedMember()) return renderWorkspaceShell('notifications', renderGuestRestrictionNotice('Notifications Center'), 'Notifications');
      const user = getCurrentUser();
      const myNotifs = State.notifications.filter(n => n.userId === user.id);

      const html = `
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="text-xl font-bold">Notifications</h2>
            <p class="text-secondary text-sm">Mentions, likes, replies, and community announcements.</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="mark-all-notifs-read">Mark All Read</button>
        </div>
        ${myNotifs.length === 0 ? `<div class="empty-state"><h3>No notifications yet</h3></div>` : `
          <div class="flex flex-col gap-2">
            ${myNotifs.map(n => `
              <div class="card flex items-center justify-between gap-3" style="${!n.read ? 'border-left:3px solid var(--accent);' : ''}">
                <div>
                  <div class="text-sm ${!n.read ? 'font-semibold' : 'text-secondary'}">${escapeHTML(n.text)}</div>
                  <div class="text-xs text-muted mt-1">${escapeHTML(n.time)}</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-action="open-notif" data-id="${n.id}" data-route="${n.targetRoute}">View</button>
              </div>
            `).join('')}
          </div>
        `}
      `;
      return renderWorkspaceShell('notifications', html, 'Notifications');
    }

    function renderWsMessages() {
      if (!isApprovedMember()) return renderWorkspaceShell('messages', renderGuestRestrictionNotice('Direct Messages'), 'Messages');
      const user = getCurrentUser();
      const peers = State.developers.filter(d => d.id !== user.id);
      const activePeer = getDevById(State.activeChatUserId) || peers[0];
      const thread = State.messages.filter(m =>
        (m.fromId === user.id && m.toId === activePeer.id) ||
        (m.fromId === activePeer.id && m.toId === user.id)
      );

      const html = `
        <div class="grid grid-3 gap-4">
          <div class="card" style="padding:12px;">
            <div class="text-xs font-semibold text-muted uppercase px-2 mb-2">Direct Threads</div>
            <div class="flex flex-col gap-1">
              ${peers.slice(0, 8).map(p => `
                <button type="button" class="ws-nav-item ${activePeer.id === p.id ? 'active' : ''}" data-action="select-chat-peer" data-id="${p.id}">
                  <span class="flex items-center gap-2">
                    ${renderAvatar(p.name, p.color, 26)}
                    <span class="truncate">${escapeHTML(p.name)}</span>
                  </span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="card flex flex-col justify-between" style="grid-column: span 2;min-height:420px;">
            <div>
              <div class="flex items-center gap-3 pb-3 mb-4" style="border-bottom:1px solid var(--border);">
                ${renderAvatar(activePeer.name, activePeer.color, 36)}
                <div>
                  <div class="font-semibold text-sm">${escapeHTML(activePeer.name)}</div>
                  <div class="text-xs text-secondary">${escapeHTML(activePeer.title)}</div>
                </div>
              </div>

              <div class="flex flex-col gap-3" style="max-height:280px;overflow-y:auto;">
                ${thread.length === 0 ? `<div class="text-xs text-muted">Start a direct engineering conversation with ${escapeHTML(activePeer.name)}.</div>` :
                  thread.map(m => {
                    const isMe = m.fromId === user.id;
                    return `
                      <div style="align-self:${isMe ? 'flex-end' : 'flex-start'};max-width:78%;background:${isMe ? 'var(--accent-subtle)' : 'var(--secondary)'};border:1px solid ${isMe ? 'var(--accent-border)' : 'var(--border)'};padding:10px 12px;border-radius:var(--r-md);">
                        <div class="text-sm">${escapeHTML(m.text)}</div>
                        <div class="text-xs text-muted mt-1">${escapeHTML(m.time)}</div>
                      </div>
                    `;
                  }).join('')
                }
              </div>
            </div>

            <form data-form="send-dm" data-to="${activePeer.id}" class="flex gap-2 mt-4 pt-3" style="border-top:1px solid var(--border);">
              <input class="input" name="dmText" required placeholder="Write a message to ${escapeHTML(activePeer.name)}..." />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </form>
          </div>
        </div>
      `;
      return renderWorkspaceShell('messages', html, 'Messages');
    }

    function renderWsPersonalPage(section) {
      if (!isApprovedMember()) return renderWorkspaceShell(section, renderGuestRestrictionNotice('Personal Settings & Profile'), 'Personal');
      const user = getCurrentUser();

      if (section === 'profile') {
        const html = `
          <div class="card" style="max-width:740px;">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold">Edit Developer Profile</h2>
              <a href="#developers/${user.handle}" data-nav="#developers/${user.handle}" class="btn btn-secondary btn-sm">View Public Profile</a>
            </div>
            <form data-form="save-profile">
              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Full Name</label>
                  <input class="input" name="name" required value="${escapeHTML(user.name)}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Professional Title</label>
                  <input class="input" name="title" required value="${escapeHTML(user.title)}" />
                </div>
              </div>
              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Primary Specialization</label>
                  <select class="select" name="specialization">
                    ${SEED_DISCIPLINES.map(d => `<option value="${escapeHTML(d.id)}" ${user.specialization === d.id ? 'selected' : ''}>${escapeHTML(d.name)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Experience Summary</label>
                  <input class="input" name="experience" value="${escapeHTML(user.experience)}" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Bio</label>
                <textarea class="textarea" name="bio">${escapeHTML(user.bio)}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Skills (comma separated)</label>
                <input class="input" name="skills" value="${escapeHTML((user.skills || []).join(', '))}" />
              </div>
              <div class="grid grid-2 gap-4">
                <div class="form-group">
                  <label class="form-label">GitHub URL</label>
                  <input class="input" name="github" value="${escapeHTML(user.github || '')}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Portfolio URL</label>
                  <input class="input" name="portfolio" value="${escapeHTML(user.portfolio || '')}" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary">Save Profile Changes</button>
            </form>
          </div>
        `;
        return renderWorkspaceShell('profile', html, 'My Profile');
      }

      if (section === 'services') {
        const html = `
          <div class="card mb-6" style="max-width:780px;">
            <h2 class="text-xl font-bold mb-1">My Marketplace Services</h2>
            <p class="text-secondary text-sm mb-4">Published services appear on your public profile and in the Developer Marketplace.</p>

            <div class="flex flex-col gap-3 mb-6">
              ${(user.services || []).map(srv => `
                <div class="card-elevated flex items-start justify-between gap-3">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-semibold text-sm">${escapeHTML(srv.title)}</span>
                      <span class="badge ${srv.published ? 'badge-success' : 'badge-warning'}">${srv.published ? 'Published' : 'Draft'}</span>
                    </div>
                    <p class="text-xs text-secondary mt-1">${escapeHTML(srv.desc)}</p>
                    <div class="text-xs text-muted mt-1">Pricing: ${escapeHTML(srv.priceRange || 'Custom')} • Delivery: ${escapeHTML(srv.delivery || 'Flexible')}</div>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-service-publish" data-id="${srv.id}">
                    ${srv.published ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              `).join('')}
            </div>

            <h3 class="font-semibold mb-3 pt-4" style="border-top:1px solid var(--border);">Add New Service</h3>
            <form data-form="add-my-service">
              <div class="grid grid-2 gap-3">
                <div class="form-group">
                  <label class="form-label">Service Title <span class="req">*</span></label>
                  <input class="input" name="title" required placeholder="e.g. API Performance & Schema Audit" />
                </div>
                <div class="form-group">
                  <label class="form-label">Optional Price Range</label>
                  <input class="input" name="priceRange" placeholder="e.g. $1,500 – $3,000" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Description <span class="req">*</span></label>
                <textarea class="textarea" name="desc" required placeholder="Scope, deliverables, and ideal client fit..."></textarea>
              </div>
              <div class="grid grid-2 gap-3">
                <div class="form-group">
                  <label class="form-label">Estimated Delivery Time</label>
                  <input class="input" name="delivery" placeholder="e.g. 1–2 weeks" />
                </div>
                <div class="form-group flex justify-end">
                  <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                    <input type="checkbox" name="published" checked />
                    <span>Publish immediately to Marketplace</span>
                  </label>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-sm">Add Service</button>
            </form>
          </div>
        `;
        return renderWorkspaceShell('services', html, 'My Services');
      }

      if (section === 'portfolio') {
        const myProjects = State.projects.filter(p => p.ownerId === user.id || p.contributors.some(c => c.devId === user.id));
        const html = `
          <div class="flex items-center justify-between mb-5">
            <div>
              <h2 class="text-xl font-bold">My Portfolio & Contributed Projects</h2>
              <p class="text-secondary text-sm">Projects you lead or contribute to across CFD.</p>
            </div>
            <a href="#ws/projects" data-nav="#ws/projects" class="btn btn-primary btn-sm">Manage in Projects</a>
          </div>
          <div class="grid grid-2">
            ${myProjects.map(p => renderProjectCard(p)).join('')}
          </div>
        `;
        return renderWorkspaceShell('portfolio', html, 'My Portfolio');
      }

      if (section === 'availability') {
        const html = `
          <div class="card" style="max-width:600px;">
            <h2 class="text-xl font-bold">Work & Collaboration Availability</h2>
            <p class="text-secondary text-sm mt-1">Control how clients and squads see your current capacity across the directory and marketplace.</p>
            <div class="flex flex-col gap-3 mt-5">
              ${['Available', 'Limited', 'Booked'].map(status => `
                <button type="button" class="card-elevated flex items-center justify-between text-left"
                  style="${user.availability === status ? 'border-color:var(--accent);' : ''}"
                  data-action="set-availability" data-status="${status}">
                  <div>
                    <div class="font-semibold text-sm">${status}</div>
                    <div class="text-xs text-secondary mt-1">
                      ${status === 'Available' ? 'Open for new client projects, marketplace inquiries, and community squads.' :
                        status === 'Limited' ? 'Available for short advisory audits or part-time sprints.' :
                        'Currently at full capacity; hidden from new project intake selectors.'}
                    </div>
                  </div>
                  ${user.availability === status ? '<span class="badge badge-accent">Active</span>' : ''}
                </button>
              `).join('')}
            </div>
          </div>
        `;
        return renderWorkspaceShell('availability', html, 'Availability');
      }

      const vis = user.visibility || {};
      const visFields = [
        { key: 'profile', label: 'Developer Profile & Directory Listing' },
        { key: 'skills', label: 'Technical Skills List' },
        { key: 'projects', label: 'Projects Showcase Section' },
        { key: 'collaborations', label: 'Collaboration Case Studies' },
        { key: 'github', label: 'GitHub Repository Link' },
        { key: 'portfolio', label: 'External Portfolio Link' }
      ];
      const html = `
        <div class="card" style="max-width:680px;">
          <h2 class="text-xl font-bold">Granular Privacy & Visibility Settings</h2>
          <p class="text-secondary text-sm mt-1">Enforced immediately across your public developer profile and directory listings.</p>
          <form data-form="save-visibility" class="mt-5">
            ${visFields.map(f => `
              <div class="flex items-center justify-between gap-4 py-3" style="border-bottom:1px solid var(--border);">
                <span class="text-sm font-medium">${f.label}</span>
                <select class="select" name="${f.key}" style="width:180px;">
                  ${['Public', 'Community Only', 'Private'].map(opt => `<option value="${opt}" ${(vis[f.key] || 'Public') === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                </select>
              </div>
            `).join('')}
            <div class="flex justify-end gap-2 mt-5">
              <a href="#developers/${user.handle}" data-nav="#developers/${user.handle}" class="btn btn-secondary btn-sm">Preview Public Profile</a>
              <button type="submit" class="btn btn-primary btn-sm">Save Visibility Rules</button>
            </div>
          </form>
        </div>
      `;
      return renderWorkspaceShell('settings', html, 'Visibility & Settings');
    }
