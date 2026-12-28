(function () {
  var html = document.documentElement;
  // One in the nav, plus one in the homepage hero
  var btns = document.querySelectorAll('.theme-toggle');

  // Returns the stored user preference: 'light' | 'dark' | 'system'
  // Migrates any legacy 'theme' key on first run.
  function getPref() {
    var pref = localStorage.getItem('themePref');
    if (pref === 'light' || pref === 'dark' || pref === 'system') return pref;
    // One-time migration from legacy key (stored resolved value, not pref)
    var legacy = localStorage.getItem('theme');
    if (legacy === 'light' || legacy === 'dark') {
      localStorage.setItem('themePref', legacy);
      localStorage.removeItem('theme');
      return legacy;
    }
    return 'system'; // Default: follow system on first visit
  }

  function setPref(pref) {
    localStorage.setItem('themePref', pref);
  }

  // Resolve a user preference to the actual applied theme value
  function resolveApplied(pref) {
    return pref === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : pref;
  }

  // Cycle order: light → dark → system → light
  function getNextPref(pref) {
    if (pref === 'light') return 'dark';
    if (pref === 'dark') return 'system';
    return 'light';
  }

  function updateButtons(pref) {
    var next = getNextPref(pref);
    btns.forEach(function (btn) {
      btn.setAttribute('data-mode', pref);
      btn.setAttribute('data-tooltip', next.charAt(0).toUpperCase() + next.slice(1));
    });
  }

  function applyTheme(pref) {
    html.setAttribute('data-theme', resolveApplied(pref));
    updateButtons(pref);
  }

  function showFeedback(pref) {
    var label = pref.charAt(0).toUpperCase() + pref.slice(1);
    var feedback = document.createElement('div');
    feedback.className = 'theme-feedback';
    feedback.textContent = 'Theme set to ' + label;
    document.body.appendChild(feedback);
    setTimeout(function () {
      feedback.classList.add('hide');
      setTimeout(function () { document.body.removeChild(feedback); }, 300);
    }, 2000);
  }

  // Initialize — apply current pref to DOM without writing to storage
  applyTheme(getPref());

  // Cycle on click: persist new pref, apply, show feedback
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = getNextPref(getPref());
      setPref(next);
      applyTheme(next);
      showFeedback(next);
      // Suppress hover icon swap briefly so sticky-hover on touch doesn't
      // show the wrong icon after the theme changes
      btn.classList.add('no-hover');
      setTimeout(function () { btn.classList.remove('no-hover'); }, 500);
    });
  });

  // Re-apply when system theme changes, but only if user is on 'system' pref
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (getPref() === 'system') {
      html.setAttribute('data-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
  });
})();

// Homepage nav: show the bar once the hero title is out of view
(function () {
  var nav = document.getElementById('siteNav');
  var title = document.querySelector('.hero h1');
  if (!nav || !title || !nav.classList.contains('nav--home')) return;
  if (!window.IntersectionObserver) {
    nav.classList.add('is-scrolled');
    return;
  }

  new IntersectionObserver(function (entries) {
    nav.classList.toggle('is-scrolled', !entries[entries.length - 1].isIntersecting);
  }, { rootMargin: '-56px 0px 0px 0px' }).observe(title);
})();

// Article nav: turn solid as soon as the title reaches the bar
(function () {
  var nav = document.getElementById('siteNav');
  var title = document.querySelector('.article-hero h1');
  if (!nav || !title || !nav.classList.contains('nav--cover')) return;
  if (!window.IntersectionObserver) {
    nav.classList.add('is-scrolled');
    return;
  }

  // The large bottom margin counts a title below the fold as visible
  new IntersectionObserver(function (entries) {
    var entry = entries[entries.length - 1];
    nav.classList.toggle('is-scrolled', entry.boundingClientRect.top < 56);
  }, { rootMargin: '-56px 0px 9999px 0px', threshold: [0, 1] }).observe(title);
})();

// Article TOC: reveal it, or the section name in the bar on small screens,
// once the header has scrolled out of view
(function () {
  var toc = document.getElementById('articleToc');
  var header = document.getElementById('articleHeader');
  var nav = document.getElementById('siteNav');
  if (!toc || !header || !window.IntersectionObserver) return;
  var hasSections = toc.querySelectorAll('.toc-h2').length > 2;

  var observer = new IntersectionObserver(function (entries) {
    var past = !entries[entries.length - 1].isIntersecting;
    toc.classList.toggle('visible', past);
    nav.classList.toggle('is-reading', past && hasSections);
  }, { rootMargin: '-56px 0px 0px 0px' }); // account for the sticky nav

  observer.observe(header);
})();

// Article TOC: highlight active section while scrolling
(function () {
  var toc = document.getElementById('articleToc');
  if (!toc) return;
  var links = toc.querySelectorAll('.toc-link');
  var chapters = toc.querySelectorAll('.toc-h2');
  var sectionName = document.querySelector('.nav-section-name');
  var headings = Array.prototype.map.call(links, function (link) {
    return document.getElementById(link.getAttribute('data-toc-target'));
  }).filter(Boolean);
  if (!headings.length) return;

  var offset = 120; // px from viewport top counted as the "current section" line

  function updateActive() {
    var current = headings[0];
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top - offset <= 0) {
        current = headings[i];
      } else {
        break;
      }
    }
    var link = toc.querySelector('.toc-link[data-toc-target="' + current.id + '"]');
    links.forEach(function (l) { l.classList.remove('active'); });
    if (link) link.classList.add('active');

    // Only expand the sub-chapter list of the chapter currently being read
    var section = link && (link.getAttribute('data-toc-parent') || link.getAttribute('data-toc-target'));
    chapters.forEach(function (li) {
      var isCurrent = li.getAttribute('data-toc-section') === section;
      li.classList.toggle('expanded', isCurrent);
      if (isCurrent) sectionName.textContent = li.querySelector('.toc-link').textContent;
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateActive();
      ticking = false;
    });
  }, { passive: true });

  updateActive();
})();

// Article TOC on small screens: a list that drops down from the section name
(function () {
  var toc = document.getElementById('articleToc');
  var btn = document.getElementById('navSection');
  if (!toc || !btn) return;
  btn.hidden = false;

  function setOpen(open) {
    toc.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }

  btn.addEventListener('click', function () { setOpen(!toc.classList.contains('open')); });

  // Close after picking a section, or on a tap anywhere else
  document.addEventListener('click', function (e) {
    if (btn.contains(e.target)) return;
    if (!toc.contains(e.target) || e.target.closest('.toc-link')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !toc.classList.contains('open')) return;
    setOpen(false);
    btn.focus();
  });

  // Back at the top the button is gone, so its list goes too
  new MutationObserver(function () {
    if (!btn.offsetParent) setOpen(false);
  }).observe(document.getElementById('siteNav'), { attributes: true, attributeFilter: ['class'] });
})();

// Article image lightbox: click to open, zoom (wheel/pinch/double-click), pan
(function () {
  var content = document.getElementById('articleContent');
  if (!content) return;

  var images = Array.prototype.slice.call(content.querySelectorAll('img'));
  if (!images.length) return;

  // Tag each image with the nearest preceding heading (its "chapter") and
  // its figcaption (or alt/title as a fallback), for display in the lightbox.
  var currentChapter = '';
  Array.prototype.forEach.call(content.children, function (node) {
    if (node.tagName === 'H2' || node.tagName === 'H3') {
      currentChapter = node.textContent.trim();
      return;
    }
    var imgsIn = node.tagName === 'IMG' ? [node] : Array.prototype.slice.call(node.querySelectorAll('img'));
    imgsIn.forEach(function (img) {
      img.__lightboxChapter = currentChapter;
      var figcaption = img.closest('figure') && img.closest('figure').querySelector('figcaption');
      img.__lightboxCaption = (figcaption && figcaption.textContent.trim()) || img.title || img.alt || '';
    });
  });

  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image viewer');
  lightbox.innerHTML =
    '<div class="lightbox-stage">' +
      '<img alt="">' +
      '<button type="button" class="lightbox-close" aria-label="Close">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      '</button>' +
      '<div class="lightbox-info">' +
        '<div class="lightbox-chapter"></div>' +
        '<div class="lightbox-caption"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(lightbox);

  var stage = lightbox.querySelector('.lightbox-stage');
  var lbImg = lightbox.querySelector('img');
  var closeBtn = lightbox.querySelector('.lightbox-close');
  var infoEl = lightbox.querySelector('.lightbox-info');
  var chapterEl = lightbox.querySelector('.lightbox-chapter');
  var captionEl = lightbox.querySelector('.lightbox-caption');

  var opener = null; // image to give focus back to on close
  var scale = 1;
  var originX = 0;
  var originY = 0;
  var MIN_SCALE = 1;
  var MAX_SCALE = 4;

  function applyTransform(animated) {
    lbImg.style.transition = animated ? '' : 'none';
    lbImg.style.transform = 'translate(' + originX + 'px, ' + originY + 'px) scale(' + scale + ')';
    lbImg.classList.toggle('zoomed', scale > 1);
  }

  function clampOrigin() {
    if (scale <= 1) {
      originX = 0;
      originY = 0;
      return;
    }
    var rect = lbImg.getBoundingClientRect();
    var overflowX = (rect.width * scale - stage.clientWidth) / 2 / scale;
    var overflowY = (rect.height * scale - stage.clientHeight) / 2 / scale;
    var limX = Math.max(0, overflowX);
    var limY = Math.max(0, overflowY);
    originX = Math.min(limX, Math.max(-limX, originX));
    originY = Math.min(limY, Math.max(-limY, originY));
  }

  function resetZoom(animated) {
    scale = 1;
    originX = 0;
    originY = 0;
    applyTransform(animated !== false);
  }

  function setZoom(newScale, animated) {
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));
    clampOrigin();
    applyTransform(animated);
  }

  function open(img) {
    var src = img.currentSrc || img.src;
    lbImg.src = src;
    lbImg.alt = img.alt || '';
    chapterEl.textContent = img.__lightboxChapter || '';
    captionEl.textContent = img.__lightboxCaption || '';
    infoEl.style.display = (img.__lightboxChapter || img.__lightboxCaption) ? '' : 'none';
    resetZoom(false);
    lightbox.classList.add('visible');
    document.body.style.overflow = 'hidden';
    opener = img;
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    lightbox.classList.remove('visible');
    document.body.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
  }

  images.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Enlarge image' + (img.alt ? ': ' + img.alt : ''));
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open(img);
    });
  });

  closeBtn.addEventListener('click', close);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target === stage) close();
  });

  window.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('visible')) return;
    if (e.key === 'Escape') close();
    // Close is the only control, so keep Tab on it while the dialog is open
    if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus();
    }
  });

  // Double-click / double-tap to toggle zoom, centered on the pointer
  lbImg.addEventListener('dblclick', function (e) {
    if (scale > 1) {
      resetZoom(true);
    } else {
      var rect = lbImg.getBoundingClientRect();
      originX = (rect.width / 2 - (e.clientX - rect.left)) * 0.5;
      originY = (rect.height / 2 - (e.clientY - rect.top)) * 0.5;
      setZoom(2.5, true);
    }
  });

  // Wheel to zoom (desktop trackpads/mice)
  lightbox.addEventListener('wheel', function (e) {
    e.preventDefault();
    var delta = -e.deltaY * 0.0025;
    setZoom(scale + delta * scale, false);
  }, { passive: false });

  // Drag to pan when zoomed (mouse + touch, single pointer)
  var dragging = false;
  var lastX = 0;
  var lastY = 0;
  var pointers = {};
  var pinchStartDist = 0;
  var pinchStartScale = 1;

  function dist(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
  }

  lbImg.addEventListener('pointerdown', function (e) {
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      pinchStartDist = dist(pointers[ids[0]], pointers[ids[1]]);
      pinchStartScale = scale;
      dragging = false;
    } else if (scale > 1) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lightbox.classList.add('dragging');
      lbImg.setPointerCapture(e.pointerId);
    }
  });

  lbImg.addEventListener('pointermove', function (e) {
    if (!(e.pointerId in pointers)) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);

    if (ids.length === 2) {
      var d = dist(pointers[ids[0]], pointers[ids[1]]);
      if (pinchStartDist > 0) {
        setZoom(pinchStartScale * (d / pinchStartDist), false);
      }
      return;
    }

    if (!dragging) return;
    var dx = e.clientX - lastX;
    var dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    originX += dx / scale;
    originY += dy / scale;
    clampOrigin();
    applyTransform(false);
  });

  function endPointer(e) {
    delete pointers[e.pointerId];
    if (Object.keys(pointers).length < 2) pinchStartDist = 0;
    if (dragging) {
      dragging = false;
      lightbox.classList.remove('dragging');
      if (scale <= 1.02) resetZoom(true);
    }
  }

  lbImg.addEventListener('pointerup', endPointer);
  lbImg.addEventListener('pointercancel', endPointer);
  lbImg.addEventListener('pointerleave', function (e) {
    if (Object.keys(pointers).length <= 1) endPointer(e);
  });
})();

// Article share row: copy link, plus the device share sheet where available
(function () {
  var share = document.getElementById('articleShare');
  if (!share) return;
  var url = share.getAttribute('data-url');
  var title = share.getAttribute('data-title');
  var copyBtn = share.querySelector('[data-share="copy"]');
  var nativeBtn = share.querySelector('[data-share="native"]');
  var label = share.querySelector('.article-share-label');

  if (navigator.clipboard) {
    var resetTimer;
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(url).then(function () {
        label.textContent = 'Link copied';
      }, function () {
        label.textContent = 'Copy failed';
      }).then(function () {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { label.textContent = 'Share'; }, 2000);
      });
    });
  }

  if (navigator.share) {
    nativeBtn.hidden = false;
    nativeBtn.addEventListener('click', function () {
      navigator.share({ title: title, url: url }).catch(function () {}); // dismissed by the user
    });
  }
})();

// Easter egg for whoever opens the console: a greeting, plus ls() and cat()
// to read the blog from there. Both use the pages and sitemap already online.
(function () {
  var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  var big = 'font: 700 28px Outfit, sans-serif;';
  var heading = 'font-weight: 700; font-size: 1.25em; color: ' + accent;

  // The short logo, /cp, in block characters as [slash, letters] rows: narrow
  // enough not to wrap in a small console
  // Consoles clip text to its line height: 1.15 is a full block, so rows join up
  var blocks = 'font: 13px/1.15 Menlo, Consolas, monospace;';
  var logo = [
    ['    ██', ''],
    ['   ██ ', ' ▄█▀▀▀▀ ██▀▀█▄'],
    ['  ██  ', ' ██     ██  ██'],
    [' ██   ', ' ▀█▄▄▄▄ ██▄▄█▀'],
    ['██    ', '        ██']
  ].reduce(function (parts, row) {
    return parts.concat([[blocks + 'color: ' + accent, row[0]], [blocks, row[1] + '\n']]);
  }, []);

  // Prints [style, text] pairs; %s keeps any "%" in the text literal
  function print(parts) {
    var args = [''];
    parts.forEach(function (part) {
      args[0] += '%c%s';
      args.push(part[0], part[1]);
    });
    console.log.apply(console, args);
  }

  function say(text) { print([['', text]]); }

  // Text of a node on one line, with link addresses spelled out
  function inline(node) {
    var copy = node.cloneNode(true);
    copy.querySelectorAll('br').forEach(function (br) { br.replaceWith('\u0000'); });
    copy.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href.charAt(0) === '#') return;
      var url = new URL(href, window.location.origin).href;
      var bare = url.replace(/^mailto:/, '').replace(/\/$/, '');
      if (a.textContent.trim().replace(/\/$/, '') !== bare) a.append(' (' + bare + ')');
    });
    return copy.textContent.replace(/\s+/g, ' ').replace(/ ?\u0000 ?/g, '\n').trim();
  }

  function block(node) {
    var tag = node.tagName;
    if (tag === 'HR') return '---';
    if (tag === 'UL' || tag === 'OL') {
      return Array.prototype.map.call(node.children, function (li, i) {
        return (tag === 'OL' ? (i + 1) + '. ' : '- ') + inline(li);
      }).join('\n');
    }
    if (tag === 'TABLE') {
      return Array.prototype.map.call(node.rows, function (row) {
        return Array.prototype.map.call(row.cells, inline).join(' | ');
      }).join('\n');
    }
    if (tag === 'BLOCKQUOTE') return '> ' + inline(node);
    var pre = tag === 'PRE' ? node : node.querySelector('pre');
    if (pre) return pre.textContent.replace(/\s+$/, '').replace(/^/gm, '    ');
    var img = tag === 'IMG' ? node : node.querySelector('img');
    if (img) {
      var caption = node.querySelector('figcaption');
      return '[image: ' + (caption ? inline(caption) : img.alt) + ']';
    }
    return inline(node);
  }

  // One log per chapter, so the console doesn't cut long articles
  function printPage(doc, name) {
    var content = doc.querySelector('#articleContent, .about-bio, .legal-content');
    if (!content) {
      say('cat: ' + name + ': Is a directory. Try ls()');
      return;
    }
    var parts = [[big, doc.querySelector('h1').textContent.trim() + '\n']];
    Array.prototype.forEach.call(content.children, function (node) {
      if (/^(SCRIPT|STYLE)$/.test(node.tagName)) return;
      var text = block(node);
      if (!text) return;
      if (node.tagName === 'H2') {
        print(parts);
        parts = [];
      }
      parts.push([/^H\d$/.test(node.tagName) ? heading : '', text + '\n\n']);
    });
    print(parts);
  }

  // Prints everything readable, after the given parts
  function printList(command, parts) {
    fetch('/sitemap.xml').then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.text();
    }).then(function (xml) {
      var names = (xml.match(/\/blog\/[^/<]+/g) || []).map(function (path) {
        return path.replace('/blog/', '');
      }).reverse();
      var list = ['home', 'about'].concat(names).join('\n');
      print(parts.concat([['', list + "\n\nRead one with cat('" + (names[0] || 'about') + "')"]]));
    }).catch(function () {
      say(command + ': cannot reach the blog right now');
    });
  }

  function printHome() {
    printList('cat', logo.concat([['', '\n']]));
  }

  window.ls = function () { printList('ls', []); };

  window.cat = function (name) {
    if (name === undefined) {
      if (document.querySelector('.hero')) {
        printHome();
        return;
      }
      printPage(document, window.location.pathname);
      return;
    }
    var slug = String(name).trim().toLowerCase().replace(/\.md$/, '');
    if (slug === 'home') {
      printHome();
      return;
    }
    var missing = 'cat: ' + name + ': No such file or directory. Try ls()';
    if (!/^[a-z0-9-]+$/.test(slug)) {
      say(missing);
      return;
    }
    fetch(slug === 'about' ? '/about/' : '/blog/' + slug + '/').then(function (res) {
      if (res.status === 404) {
        say(missing);
        return;
      }
      if (!res.ok) throw new Error(res.status);
      return res.text().then(function (html) {
        printPage(new DOMParser().parseFromString(html, 'text/html'), slug);
      });
    }).catch(function () {
      say('cat: ' + name + ': cannot reach the blog right now');
    });
  };

  print(logo.concat([['',
    '\nOh, a fellow console opener. Nothing to debug here (I hope).\n' +
    'Source: https://github.com/maldins46/comepaolo-blog-v2\n\n' +
    'Prefer a terminal? Siccome sono pazzo in culo, you can read the blog from here:\n' +
    '  ls()          list everything\n' +
    '  cat()         print this page\n' +
    "  cat('about')  print another one"
  ]]));
})();
