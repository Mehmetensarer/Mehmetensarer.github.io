(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  var THEME_KEY = "portfolio-theme";
  var LANG_KEY = "portfolio-lang";

  var root = document.documentElement;
  var body = document.body;

  var reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  var state = {
    lang: root.getAttribute("lang") === "en" ? "en" : "tr",
    theme: root.getAttribute("data-theme") === "light" ? "light" : "dark",
    filter: "all",
    activeProjectId: null,
    lastFocusedElement: null,
    langSwapTimer: null,
    drawerCloseTimer: null,
    copyResetTimer: null
  };

  var el = {
    metaThemeColor: document.getElementById("meta-theme-color"),
    metaDescription: document.querySelector('meta[name="description"]'),
    skipLink: document.getElementById("skip-link"),
    brandName: document.getElementById("brand-name"),
    primaryNav: document.getElementById("primary-nav"),
    navProjects: document.getElementById("nav-projects"),
    navAbout: document.getElementById("nav-about"),
    navContact: document.getElementById("nav-contact"),
    langSwitch: document.getElementById("lang-switch"),
    langButtons: document.querySelectorAll(".lang-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroSummary: document.getElementById("hero-summary"),
    heroLinks: document.getElementById("hero-links"),
    projectsHeading: document.getElementById("projects-heading"),
    projectFilters: document.getElementById("project-filters"),
    projectsList: document.getElementById("projects-list"),
    aboutHeading: document.getElementById("about-heading"),
    aboutBio: document.getElementById("about-bio"),
    techGroups: document.getElementById("tech-groups"),
    contactHeading: document.getElementById("contact-heading"),
    contactLead: document.getElementById("contact-lead"),
    contactList: document.getElementById("contact-list"),
    contactPending: document.getElementById("contact-pending"),
    copyAnnouncer: document.getElementById("copy-announcer"),
    footerCopy: document.getElementById("footer-copy"),
    drawerOverlay: document.getElementById("drawer-overlay"),
    drawer: document.getElementById("project-drawer"),
    drawerMeta: document.getElementById("drawer-meta"),
    drawerClose: document.getElementById("drawer-close"),
    drawerBody: document.getElementById("drawer-body")
  };

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* Depolama erişilemezse sessizce geç */
    }
  }

  function createSvg(pathNodes, size) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size || 14));
    svg.setAttribute("height", String(size || 14));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    pathNodes.forEach(function (node) {
      var child = document.createElementNS(svgNS, node.tag);
      Object.keys(node.attrs).forEach(function (attr) {
        child.setAttribute(attr, node.attrs[attr]);
      });
      svg.appendChild(child);
    });

    return svg;
  }

  function iconArrowRight(size) {
    return createSvg(
      [
        { tag: "line", attrs: { x1: "5", y1: "12", x2: "19", y2: "12" } },
        { tag: "polyline", attrs: { points: "12 5 19 12 12 19" } }
      ],
      size || 13
    );
  }

  function iconExternal(size) {
    return createSvg(
      [
        { tag: "line", attrs: { x1: "7", y1: "17", x2: "17", y2: "7" } },
        { tag: "polyline", attrs: { points: "8 7 17 7 17 16" } }
      ],
      size || 13
    );
  }

  function iconCopy(size) {
    return createSvg(
      [
        { tag: "rect", attrs: { x: "9", y: "9", width: "11", height: "11", rx: "2" } },
        { tag: "path", attrs: { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" } }
      ],
      size || 13
    );
  }

  function iconCheck(size) {
    return createSvg(
      [{ tag: "polyline", attrs: { points: "20 6 9 17 4 12" } }],
      size || 13
    );
  }

  function iconMail(size) {
    return createSvg(
      [
        { tag: "rect", attrs: { x: "3", y: "5", width: "18", height: "14", rx: "2" } },
        { tag: "polyline", attrs: { points: "3 7 12 13 21 7" } }
      ],
      size || 13
    );
  }

  function getSocialItems() {
    var social = data.social || {};
    var items = [];

    if (social.github && social.github.trim()) {
      items.push({
        key: "github",
        href: social.github.trim(),
        display: social.github.trim().replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        external: true
      });
    }

    if (social.linkedin && social.linkedin.trim()) {
      items.push({
        key: "linkedin",
        href: social.linkedin.trim(),
        display: social.linkedin.trim().replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        external: true
      });
    }

    if (social.instagram && social.instagram.trim()) {
      items.push({
        key: "instagram",
        href: social.instagram.trim(),
        display: social.instagram.trim().replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        external: true
      });
    }

    if (social.email && social.email.trim()) {
      var addr = social.email.trim();
      items.push({
        key: "email",
        href: "mailto:" + addr,
        display: addr,
        rawEmail: addr,
        external: false
      });
    }

    return items;
  }

  function createStatusBadge(status, copy) {
    var isActive = status === "active";
    var badge = document.createElement("span");
    badge.className = "status-badge" + (isActive ? " status-badge--active" : "");

    var dot = document.createElement("span");
    dot.className = "status-dot" + (isActive ? " status-dot--active" : "");
    dot.setAttribute("aria-hidden", "true");

    var label = document.createElement("span");
    label.textContent = isActive ? copy.statusLabels.active : copy.statusLabels.completed;

    badge.appendChild(dot);
    badge.appendChild(label);
    return badge;
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", state.theme);

    if (el.metaThemeColor) {
      el.metaThemeColor.setAttribute(
        "content",
        state.theme === "light" ? "#F4F6F5" : "#101211"
      );
    }

    updateThemeToggleLabel();

    if (persist) {
      safeStorageSet(THEME_KEY, state.theme);
    }
  }

  function updateThemeToggleLabel() {
    var copy = data.i18n[state.lang].nav;
    var label = state.theme === "dark" ? copy.themeToLight : copy.themeToDark;
    if (el.themeToggle) {
      el.themeToggle.setAttribute("aria-label", label);
      el.themeToggle.setAttribute("title", label);
    }
  }

  function renderHeaderAndMeta(copy) {
    root.setAttribute("lang", state.lang);
    document.title = copy.meta.title;

    if (el.metaDescription) {
      el.metaDescription.setAttribute("content", copy.meta.description);
    }

    if (el.skipLink) el.skipLink.textContent = copy.nav.skipToContent;
    if (el.brandName) el.brandName.textContent = data.profile.name;
    if (el.primaryNav) el.primaryNav.setAttribute("aria-label", copy.nav.primaryLabel);
    if (el.navProjects) el.navProjects.textContent = copy.nav.projects;
    if (el.navAbout) el.navAbout.textContent = copy.nav.about;
    if (el.navContact) el.navContact.textContent = copy.nav.contact;
    if (el.langSwitch) el.langSwitch.setAttribute("aria-label", copy.nav.langSwitchLabel);

    el.langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateThemeToggleLabel();
  }

  function renderHero(copy) {
    el.heroEyebrow.textContent = copy.hero.eyebrow;
    el.heroTitle.textContent = data.profile.name;
    el.heroSummary.textContent = copy.hero.summary;

    el.heroLinks.setAttribute("aria-label", copy.hero.socialLabel);
    el.heroLinks.innerHTML = "";
    var items = getSocialItems();

    items.forEach(function (item) {
      var link = document.createElement("a");
      link.className = "hero-link";
      link.href = item.href;
      if (item.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      var text = document.createElement("span");
      text.textContent = copy.contactSection.labels[item.key] || item.key;

      link.appendChild(text);
      link.appendChild(item.external ? iconExternal(12) : iconMail(12));
      el.heroLinks.appendChild(link);
    });
  }

  function renderProjectFilters(copy) {
    el.projectsHeading.textContent = copy.projectsSection.heading;
    el.projectFilters.setAttribute("aria-label", copy.projectsSection.filterGroupLabel);
    el.projectFilters.innerHTML = "";

    var counts = {
      all: data.projects.length,
      active: data.projects.filter(function (p) {
        return p.status === "active";
      }).length,
      completed: data.projects.filter(function (p) {
        return p.status === "completed";
      }).length
    };

    ["all", "active", "completed"].forEach(function (filterKey) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.setAttribute("data-filter", filterKey);
      btn.setAttribute("aria-pressed", state.filter === filterKey ? "true" : "false");

      var label = document.createElement("span");
      label.textContent = copy.projectsSection.filters[filterKey];

      var count = document.createElement("span");
      count.className = "filter-count";
      count.textContent = String(counts[filterKey]);

      btn.appendChild(label);
      btn.appendChild(count);

      btn.addEventListener("click", function () {
        if (state.filter === filterKey) return;
        state.filter = filterKey;
        renderProjectFilters(data.i18n[state.lang]);
        renderProjectsList(data.i18n[state.lang]);
      });

      el.projectFilters.appendChild(btn);
    });
  }

  function renderProjectsList(copy) {
    el.projectsList.innerHTML = "";

    var filtered = data.projects.filter(function (project) {
      if (state.filter === "all") return true;
      return project.status === state.filter;
    });

    if (filtered.length === 0) {
      var empty = document.createElement("p");
      empty.className = "projects-empty";
      empty.textContent = copy.projectsSection.emptyState[state.filter];
      el.projectsList.appendChild(empty);
      return;
    }

    filtered.forEach(function (project) {
      var card = document.createElement("article");
      card.className = "project-card";

      var top = document.createElement("div");
      top.className = "project-card-top";

      var meta = document.createElement("div");
      meta.className = "project-meta";

      var contextSpan = document.createElement("span");
      contextSpan.textContent = project.context[state.lang];

      var sep = document.createElement("span");
      sep.className = "meta-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "/";

      var dateSpan = document.createElement("span");
      dateSpan.textContent = project.date[state.lang];

      meta.appendChild(contextSpan);
      meta.appendChild(sep);
      meta.appendChild(dateSpan);

      top.appendChild(meta);
      top.appendChild(createStatusBadge(project.status, copy.projectsSection));

      var heading = document.createElement("h3");
      heading.className = "project-title";

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "project-trigger";
      trigger.textContent = project.title[state.lang];
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("click", function () {
        openDrawer(project.id, trigger);
      });
      heading.appendChild(trigger);

      var summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = project.summary[state.lang];

      var footer = document.createElement("div");
      footer.className = "project-footer";

      var tagList = document.createElement("ul");
      tagList.className = "tag-list";
      var cardTags = (project.cardTags || project.tags.slice(0, 5)).slice(0, 5);

      cardTags.forEach(function (tagName) {
        var li = document.createElement("li");
        li.className = "tag";
        li.textContent = tagName;
        tagList.appendChild(li);
      });

      var remaining = project.tags.length - cardTags.length;
      if (remaining > 0) {
        var moreLi = document.createElement("li");
        moreLi.className = "tag tag--more";
        moreLi.textContent = "+" + String(remaining);
        tagList.appendChild(moreLi);
      }

      var cta = document.createElement("span");
      cta.className = "card-cta";
      cta.setAttribute("aria-hidden", "true");
      var ctaText = document.createElement("span");
      ctaText.textContent = copy.projectsSection.readDetails;
      cta.appendChild(ctaText);
      cta.appendChild(iconArrowRight(13));

      footer.appendChild(tagList);
      footer.appendChild(cta);

      card.appendChild(top);
      card.appendChild(heading);
      card.appendChild(summary);
      card.appendChild(footer);

      el.projectsList.appendChild(card);
    });
  }

  function renderAbout(copy) {
    el.aboutHeading.textContent = copy.aboutSection.heading;
    el.aboutBio.textContent = copy.aboutSection.bio;

    el.techGroups.innerHTML = "";
    copy.aboutSection.groups.forEach(function (group) {
      var box = document.createElement("div");
      box.className = "tech-group";

      var title = document.createElement("h3");
      title.className = "tech-group-title";
      title.textContent = group.title;

      var list = document.createElement("ul");
      list.className = "tech-group-tags";
      group.items.forEach(function (item) {
        var li = document.createElement("li");
        li.className = "tag";
        li.textContent = item;
        list.appendChild(li);
      });

      box.appendChild(title);
      box.appendChild(list);
      el.techGroups.appendChild(box);
    });
  }

  function copyToClipboard(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        onSuccess,
        function () {
          fallbackCopy(text, onSuccess);
        }
      );
      return;
    }
    fallbackCopy(text, onSuccess);
  }

  function fallbackCopy(text, onSuccess) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (err) {
      /* Kopyalama başarısız */
    }
    document.body.removeChild(textarea);
  }

  function renderContact(copy) {
    el.contactHeading.textContent = copy.contactSection.heading;
    el.contactLead.textContent = copy.contactSection.lead;
    el.footerCopy.textContent = copy.contactSection.footer;

    el.contactList.innerHTML = "";
    var items = getSocialItems();

    items.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "contact-row";

      var main = document.createElement("div");
      main.className = "contact-row-main";

      var label = document.createElement("span");
      label.className = "contact-label";
      label.textContent = copy.contactSection.labels[item.key] || item.key;

      var valueLink = document.createElement("a");
      valueLink.className = "contact-value-link";
      valueLink.href = item.href;
      valueLink.textContent = item.display;
      if (item.external) {
        valueLink.target = "_blank";
        valueLink.rel = "noopener noreferrer";
      }

      main.appendChild(label);
      main.appendChild(valueLink);

      var actions = document.createElement("div");
      actions.className = "contact-actions";

      if (item.rawEmail) {
        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "copy-btn";
        copyBtn.setAttribute("aria-label", copy.contactSection.copyEmailAria);

        var btnIcon = iconCopy(13);
        var btnText = document.createElement("span");
        btnText.textContent = copy.contactSection.copy;

        copyBtn.appendChild(btnIcon);
        copyBtn.appendChild(btnText);

        copyBtn.addEventListener("click", function () {
          copyToClipboard(item.rawEmail, function () {
            if (state.copyResetTimer) {
              clearTimeout(state.copyResetTimer);
            }
            var activeCopy = data.i18n[state.lang].contactSection;
            copyBtn.classList.add("is-copied");
            copyBtn.innerHTML = "";
            copyBtn.appendChild(iconCheck(13));
            var doneText = document.createElement("span");
            doneText.textContent = activeCopy.copied;
            copyBtn.appendChild(doneText);
            el.copyAnnouncer.textContent = activeCopy.copied;

            state.copyResetTimer = setTimeout(function () {
              var currentCopy = data.i18n[state.lang].contactSection;
              copyBtn.classList.remove("is-copied");
              copyBtn.innerHTML = "";
              copyBtn.appendChild(iconCopy(13));
              var resetText = document.createElement("span");
              resetText.textContent = currentCopy.copy;
              copyBtn.appendChild(resetText);
              el.copyAnnouncer.textContent = "";
            }, 2000);
          });
        });

        actions.appendChild(copyBtn);
      } else {
        var arrow = document.createElement("a");
        arrow.className = "contact-arrow";
        arrow.href = item.href;
        arrow.target = "_blank";
        arrow.rel = "noopener noreferrer";
        arrow.setAttribute("aria-label", copy.contactSection.labels[item.key] || item.key);
        arrow.appendChild(iconExternal(15));
        actions.appendChild(arrow);
      }

      row.appendChild(main);
      row.appendChild(actions);
      el.contactList.appendChild(row);
    });

    var hasMissing =
      !data.social.linkedin ||
      !data.social.instagram ||
      !data.social.email;

    if (hasMissing && items.length < 4) {
      el.contactPending.hidden = false;
      el.contactPending.textContent = copy.contactSection.pendingNote;
    } else {
      el.contactPending.hidden = true;
      el.contactPending.textContent = "";
    }
  }

  function findProject(projectId) {
    for (var i = 0; i < data.projects.length; i += 1) {
      if (data.projects[i].id === projectId) {
        return data.projects[i];
      }
    }
    return null;
  }

  function renderDrawerContent(project, copy) {
    var drawerCopy = copy.projectsSection.drawer;
    el.drawerClose.setAttribute("aria-label", drawerCopy.close);
    el.drawerClose.setAttribute("title", drawerCopy.close);

    el.drawerMeta.innerHTML = "";
    el.drawerMeta.appendChild(createStatusBadge(project.status, copy.projectsSection));

    var dateEl = document.createElement("span");
    dateEl.textContent = project.date[state.lang];
    el.drawerMeta.appendChild(dateEl);

    el.drawerBody.innerHTML = "";

    var contextEl = document.createElement("p");
    contextEl.className = "drawer-context";
    contextEl.textContent = project.context[state.lang];

    var titleEl = document.createElement("h2");
    titleEl.className = "drawer-title";
    titleEl.id = "drawer-title";
    titleEl.textContent = project.title[state.lang];

    var summaryEl = document.createElement("p");
    summaryEl.className = "drawer-summary";
    summaryEl.textContent = project.summary[state.lang];

    el.drawerBody.appendChild(contextEl);
    el.drawerBody.appendChild(titleEl);
    el.drawerBody.appendChild(summaryEl);

    if (project.repoUrl && project.repoUrl.trim()) {
      var repoLink = document.createElement("a");
      repoLink.className = "drawer-repo-link";
      repoLink.href = project.repoUrl.trim();
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";

      var repoText = document.createElement("span");
      repoText.textContent = drawerCopy.repoLink;

      repoLink.appendChild(repoText);
      repoLink.appendChild(iconExternal(14));
      el.drawerBody.appendChild(repoLink);
    }

    var problemSection = document.createElement("section");
    problemSection.className = "drawer-section";

    var problemTitle = document.createElement("h3");
    problemTitle.className = "drawer-section-title";
    problemTitle.textContent = drawerCopy.problemApproach;

    var problemText = document.createElement("p");
    problemText.className = "drawer-prose";
    problemText.textContent = project.problemApproach[state.lang];

    problemSection.appendChild(problemTitle);
    problemSection.appendChild(problemText);
    el.drawerBody.appendChild(problemSection);

    var highlights = project.highlights[state.lang] || [];
    if (highlights.length > 0) {
      var hiSection = document.createElement("section");
      hiSection.className = "drawer-section";

      var hiTitle = document.createElement("h3");
      hiTitle.className = "drawer-section-title";
      hiTitle.textContent = drawerCopy.highlights;

      var hiList = document.createElement("ul");
      hiList.className = "highlight-list";

      highlights.forEach(function (entry) {
        var li = document.createElement("li");
        li.className = "highlight-item";

        var itemTitle = document.createElement("h4");
        itemTitle.className = "highlight-title";
        itemTitle.textContent = entry.title;

        var itemDetail = document.createElement("p");
        itemDetail.className = "highlight-detail";
        itemDetail.textContent = entry.detail;

        li.appendChild(itemTitle);
        li.appendChild(itemDetail);
        hiList.appendChild(li);
      });

      hiSection.appendChild(hiTitle);
      hiSection.appendChild(hiList);
      el.drawerBody.appendChild(hiSection);
    }

    var tagsSection = document.createElement("section");
    tagsSection.className = "drawer-section";

    var tagsTitle = document.createElement("h3");
    tagsTitle.className = "drawer-section-title";
    tagsTitle.textContent = drawerCopy.technologies;

    var tagsList = document.createElement("ul");
    tagsList.className = "drawer-tags";

    project.tags.forEach(function (tagName) {
      var li = document.createElement("li");
      li.className = "tag";
      li.textContent = tagName;
      tagsList.appendChild(li);
    });

    tagsSection.appendChild(tagsTitle);
    tagsSection.appendChild(tagsList);
    el.drawerBody.appendChild(tagsSection);
  }

  function openDrawer(projectId, triggerEl) {
    var project = findProject(projectId);
    if (!project) return;

    if (state.drawerCloseTimer) {
      clearTimeout(state.drawerCloseTimer);
      state.drawerCloseTimer = null;
    }

    state.activeProjectId = projectId;
    state.lastFocusedElement = triggerEl || document.activeElement;

    renderDrawerContent(project, data.i18n[state.lang]);
    el.drawerBody.scrollTop = 0;

    el.drawerOverlay.hidden = false;
    body.classList.add("drawer-open");

    if (reducedMotionQuery.matches) {
      el.drawerOverlay.classList.add("is-open");
      el.drawerClose.focus();
    } else {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          el.drawerOverlay.classList.add("is-open");
          el.drawerClose.focus();
        });
      });
    }
  }

  function closeDrawer() {
    if (!state.activeProjectId) return;

    el.drawerOverlay.classList.remove("is-open");
    body.classList.remove("drawer-open");

    var finalize = function () {
      el.drawerOverlay.hidden = true;
      state.activeProjectId = null;
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
      state.lastFocusedElement = null;
    };

    if (reducedMotionQuery.matches) {
      finalize();
    } else {
      state.drawerCloseTimer = setTimeout(finalize, 230);
    }
  }

  function trapFocus(event) {
    if (event.key !== "Tab" || !state.activeProjectId) return;

    var focusable = el.drawer.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first || document.activeElement === el.drawer) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function renderAll() {
    var copy = data.i18n[state.lang];
    renderHeaderAndMeta(copy);
    renderHero(copy);
    renderProjectFilters(copy);
    renderProjectsList(copy);
    renderAbout(copy);
    renderContact(copy);

    if (state.activeProjectId) {
      var activeProject = findProject(state.activeProjectId);
      if (activeProject) {
        renderDrawerContent(activeProject, copy);
      }
    }
  }

  function setLanguage(nextLang) {
    if (nextLang !== "tr" && nextLang !== "en") return;
    if (nextLang === state.lang) return;

    if (state.langSwapTimer) {
      clearTimeout(state.langSwapTimer);
      state.langSwapTimer = null;
    }

    safeStorageSet(LANG_KEY, nextLang);

    if (reducedMotionQuery.matches) {
      state.lang = nextLang;
      renderAll();
      return;
    }

    body.classList.add("lang-swapping");
    state.langSwapTimer = setTimeout(function () {
      state.lang = nextLang;
      renderAll();
      window.requestAnimationFrame(function () {
        body.classList.remove("lang-swapping");
      });
    }, 160);
  }

  function bindEvents() {
    el.themeToggle.addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
    });

    el.langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    el.drawerClose.addEventListener("click", closeDrawer);

    el.drawerOverlay.addEventListener("click", function (event) {
      if (event.target === el.drawerOverlay) {
        closeDrawer();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.activeProjectId) {
        closeDrawer();
        return;
      }
      trapFocus(event);
    });
  }

  function init() {
    renderAll();
    bindEvents();

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        root.classList.remove("no-transitions");
      });
    });
  }

  init();
})();
