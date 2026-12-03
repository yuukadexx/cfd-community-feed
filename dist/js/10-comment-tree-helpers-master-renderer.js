/* ==========================================================================
       10. COMMENT TREE HELPERS & MASTER RENDERER
       ========================================================================== */
    function findCommentInTree(comments, targetId) {
      for (const c of (comments || [])) {
        if (c.id === targetId) return c;
        if (c.replies && c.replies.length) {
          const found = findCommentInTree(c.replies, targetId);
          if (found) return found;
        }
      }
      return null;
    }

    function renderApp() {
      const app = document.getElementById('app');
      if (!app) return;
      const { segments, params } = parseRoute();
      const first = segments[0] || 'home';

      let html = '';
      if (first === 'home') {
        html = renderHomePage();
      } else if (first === 'about') {
        html = renderAboutPage();
      } else if (first === 'developers') {
        html = segments[1] ? renderDeveloperProfilePage(segments[1]) : renderDevelopersPage();
      } else if (first === 'projects') {
        html = segments[1] ? renderProjectDetailPage(segments[1]) : renderProjectsPage();
      } else if (first === 'collaborations') {
        html = renderCollaborationsPage(segments[1] || null);
      } else if (first === 'services') {
        html = renderServicesPage(segments[1] || null, segments[2] || null);
      } else if (first === 'start-project') {
        html = renderStartProjectPage(params);
      } else if (first === 'inquiry-confirmation') {
        html = renderInquiryConfirmationPage(segments[1] || '');
      } else if (first === 'events') {
        html = renderEventsPage(segments[1] || null);
      } else if (first === 'login') {
        html = renderAuthPage('login');
      } else if (first === 'join') {
        html = renderAuthPage('join');
      } else if (first === 'ws') {
        const sub = segments[1] || 'overview';
        const detail = segments[2] || null;
        if (sub === 'overview') html = renderWsOverview();
        else if (sub === 'feed') html = renderWsFeed();
        else if (sub === 'discussions') html = renderWsDiscussions(detail);
        else if (sub === 'projects') html = renderWsProjects(detail);
        else if (sub === 'members') html = renderWsMembers();
        else if (sub === 'events') html = renderWsEvents();
        else if (sub === 'notifications') html = renderWsNotifications();
        else if (sub === 'messages') html = renderWsMessages();
        else if (['profile', 'services', 'portfolio', 'availability', 'settings'].includes(sub)) html = renderWsPersonalPage(sub);
        else html = renderWsOverview();
      } else {
        html = renderHomePage();
      }

      app.innerHTML = html;
    }
