/* ==========================================================================
       3. STATE MANAGEMENT & LOCALSTORAGE PERSISTENCE
       ========================================================================== */
    function createDefaultState() {
      return {
        currentUserId: null,
        authStep: 'idle',
        pendingRegData: null,
        developers: JSON.parse(JSON.stringify(SEED_DEVELOPERS)),
        projects: JSON.parse(JSON.stringify(SEED_PROJECTS)),
        collaborations: JSON.parse(JSON.stringify(SEED_COLLABORATIONS)),
        events: JSON.parse(JSON.stringify(SEED_EVENTS)),
        registeredEventIds: [],
        posts: JSON.parse(JSON.stringify(SEED_POSTS)),
        discussions: JSON.parse(JSON.stringify(SEED_DISCUSSIONS)),
        notifications: JSON.parse(JSON.stringify(SEED_NOTIFICATIONS)),
        messages: JSON.parse(JSON.stringify(SEED_MESSAGES)),
        inquiries: [],
        // Ephemeral UI States
        devSearch: '',
        devSpecFilter: 'All',
        devAvailFilter: 'All',
        devPortfolioOnly: false,
        devSort: 'alpha',
        projSearch: '',
        projCatFilter: 'All',
        projTechFilter: 'All',
        projStatusFilter: 'All',
        eventCatFilter: 'All',
        feedTab: 'latest',
        feedCatFilter: 'All',
        discSearch: '',
        discCatFilter: 'All',
        discSolvedFilter: 'All',
        discSort: 'latest',
        mktSearch: '',
        mktSpecFilter: 'All',
        mktAvailFilter: 'All',
        activeChatUserId: 'dev-2',
        mobileMenuOpen: false
      };
    }

    function loadState() {
      const base = createDefaultState();
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return base;
        const parsed = JSON.parse(saved);
        return Object.assign(base, parsed, { mobileMenuOpen: false });
      } catch (err) {
        return base;
      }
    }

    let State = loadState();

    function saveState() {
      try {
        const snapshot = {
          currentUserId: State.currentUserId,
          authStep: State.authStep,
          pendingRegData: State.pendingRegData,
          developers: State.developers,
          projects: State.projects,
          collaborations: State.collaborations,
          events: State.events,
          registeredEventIds: State.registeredEventIds,
          posts: State.posts,
          discussions: State.discussions,
          notifications: State.notifications,
          messages: State.messages,
          inquiries: State.inquiries
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      } catch (err) {
        console.warn('Unable to persist state:', err);
      }
    }

    function getCurrentUser() {
      if (!State.currentUserId) return null;
      return State.developers.find(d => d.id === State.currentUserId) || null;
    }

    function isApprovedMember() {
      const u = getCurrentUser();
      return !!u && (u.role === 'approved_member' || u.role === 'project_lead');
    }

    function getDevById(id) {
      return State.developers.find(d => d.id === id) || null;
    }

    function getDevByHandle(handle) {
      return State.developers.find(d => d.handle === handle) || null;
    }

    function canViewPublicProfile(dev) {
      if (!dev) return false;
      const v = (dev.visibility && dev.visibility.profile) || 'Public';
      if (v === 'Public') return true;
      const me = getCurrentUser();
      if (me && me.id === dev.id) return true;
      if (v === 'Community Only' && isApprovedMember()) return true;
      return false;
    }

    function getVisibleProjectsForPublic() {
      return State.projects.filter(p => p.visibility === 'Public' && p.showcaseApproved === true);
    }

    function getVisibleCollaborationsForPublic() {
      return State.collaborations.filter(c => c.approved === true && c.visibility === 'Public');
    }
