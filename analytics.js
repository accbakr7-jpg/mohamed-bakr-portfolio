// GA4 conversion events for mohamedbakrfinance.com (G-NBFNX53GGE).
// Sends only click type, page, language and on-site context (section/package/
// case study/project). No visitor personal data and no message text.
(function () {
  'use strict';
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    var p = params || {};
    p.page_path = window.location.pathname;
    p.page_language = (document.documentElement.lang || '').slice(0, 2) || 'en';
    window.gtag('event', name, p);
  }
  function clean(s) { return (s || '').replace(/\s+/g, ' ').trim().slice(0, 100); }
  function contextOf(el) {
    var ctx = {};
    var section = el.closest('section[id], main[id], footer, header, nav');
    if (section) ctx.link_context = section.id || section.tagName.toLowerCase();
    if (el.closest('.qq-panel')) ctx.link_context = 'quick_questions';
    else if (!el.closest('section, main, footer, header, nav')) ctx.link_context = 'floating';
    var card = el.closest('.engagement-card, .package-card, [class*="package"], article, .project');
    var heading = card && card.querySelector('h2, h3, h4');
    if (heading && ctx.link_context === 'engagement') ctx.package_name = clean(heading.textContent);
    var page = window.location.pathname.split('/').pop() || 'index.html';
    if (/case-study/.test(page)) ctx.case_study = page.replace(/-ar\.html$/, '').replace(/\.html$/, '');
    return ctx;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) {
      var href = a.getAttribute('href') || '';
      var ctx = contextOf(a);
      if (/wa\.me\/|api\.whatsapp\.com/.test(href)) track('whatsapp_click', ctx);
      else if (href.indexOf('mailto:') === 0) track('email_click', ctx);
      else if (href.indexOf('tel:') === 0) track('phone_click', ctx);
      else if (/mostaql\.com/.test(href)) { ctx.platform = 'mostaql'; track('platform_click', ctx); }
      else if (/baaeed\.com/.test(href)) { ctx.platform = 'baaeed'; track('platform_click', ctx); }
      else if (/linkedin\.com/.test(href)) { ctx.platform = 'linkedin'; track('platform_click', ctx); }
      else if (/case-study(-ar)?\.html/.test(href)) {
        track('case_study_open', {
          case_study: href.split('/').pop().replace(/-ar\.html.*$/, '').replace(/\.html.*$/, ''),
          link_context: ctx.link_context || ''
        });
      }
    }
    // Quick questions usage (topic index only, never typed text)
    if (e.target.closest && e.target.closest('#qqFab')) track('quick_questions_use', { action: 'open' });
    var chip = e.target.closest && e.target.closest('.qq-chip');
    if (chip) {
      var chips = Array.prototype.slice.call(document.querySelectorAll('.qq-chip'));
      track('quick_questions_use', { action: 'ask_suggested', question_index: chips.indexOf(chip) + 1 });
    }
    if (e.target.closest && e.target.closest('#qqSend')) track('quick_questions_use', { action: 'ask_typed' });
    // Supporting project preview (whole-card click)
    var card = e.target.closest && e.target.closest('.project');
    if (card && card.querySelector('[data-full]') && !(e.target.closest && e.target.closest('a, button'))) {
      track('project_preview_open', projectParams(card));
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target && e.target.id === 'qqInput') {
      track('quick_questions_use', { action: 'ask_typed' });
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList &&
        e.target.classList.contains('project') && e.target.querySelector('[data-full]')) {
      track('project_preview_open', projectParams(e.target));
    }
  }, true);

  function projectParams(card) {
    var img = card.querySelector('[data-full]');
    var title = clean((img && img.dataset.alt) || (card.querySelector('h3') || {}).textContent || '');
    var m = title.match(/\b(4\d{3})\b/) || clean(card.textContent).match(/\b(4\d{3})\b/);
    return { project_id: m ? m[1] : '', project_title: title };
  }
})();
