(function () {
  'use strict';

  var html = document.documentElement;
  var hdr = document.getElementById('hdr');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var veil = document.getElementById('veil');
  var links = Array.prototype.slice.call(document.querySelectorAll('.lnk'));
  var up = document.getElementById('fxUp');
  var ticking = false;

  if (!hdr || !burger || !nav || !veil) {
    return;
  }

  function openMenu() {
    nav.classList.add('open');
    veil.classList.add('show');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'إغلاق القائمة');
    html.classList.add('lock');
  }

  function closeMenu() {
    nav.classList.remove('open');
    veil.classList.remove('show');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'فتح القائمة');
    html.classList.remove('lock');
  }

  burger.addEventListener('click', function () {
    if (nav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  veil.addEventListener('click', closeMenu);

  links.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1240) {
      closeMenu();
    }
  });

  function setActive(target) {
    links.forEach(function (link) {
      link.classList.toggle('act', link === target);
    });
  }

  function update() {
    ticking = false;

    hdr.classList.toggle('sc', window.scrollY > 30);

    if (up) {
      up.classList.toggle('show', window.scrollY > 600);
    }

    var y = window.scrollY + window.innerHeight * 0.35;
    var current = links[0];
    var last = links[0];

    links.forEach(function (link) {
      var id = link.getAttribute('href');
      var section = id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      if (section) {
        last = link;
        if (section.offsetTop <= y) {
          current = link;
        }
      }
    });

    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && window.scrollY > 0) {
      current = last;
    }

    setActive(current);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
})();

(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('.rv'));

  function countUp(el) {
    if (el.getAttribute('data-done')) {
      return;
    }
    el.setAttribute('data-done', '1');

    var target = parseInt(el.getAttribute('data-n'), 10) || 0;
    var start = null;

    function step(ts) {
      if (start === null) {
        start = ts;
      }
      var p = Math.min((ts - start) / 1500, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  function reveal(el) {
    el.classList.add('in');
    var counters = el.querySelectorAll('[data-n]');
    Array.prototype.forEach.call(counters, countUp);
  }

  if (!('IntersectionObserver' in window)) {
    items.forEach(reveal);
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });

  items.forEach(function (el) {
    io.observe(el);
  });
})();

(function () {
  'use strict';

  var WA = 'https://wa.me/966583608885?text=';
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-wa]'));

  btns.forEach(function (b) {
    b.setAttribute('href', WA + encodeURIComponent(b.getAttribute('data-wa')));
    b.setAttribute('target', '_blank');
    b.setAttribute('rel', 'noopener');
  });
})();

(function () {
  'use strict';

  var html = document.documentElement;
  var open = document.getElementById('crOpen');
  var lb = document.getElementById('lb');
  var im = document.getElementById('lbImg');
  var closeBtn = document.getElementById('lbClose');

  if (!open || !lb || !im) {
    return;
  }

  function close() {
    lb.classList.remove('show');
    lb.setAttribute('aria-hidden', 'true');
    html.classList.remove('lock');
  }

  open.addEventListener('click', function () {
    var img = open.querySelector('img');
    if (!img) {
      return;
    }
    im.src = img.getAttribute('src');
    im.alt = img.getAttribute('alt') || '';
    lb.classList.add('show');
    lb.setAttribute('aria-hidden', 'false');
    html.classList.add('lock');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', close);
  }

  lb.addEventListener('click', function (e) {
    if (e.target === lb) {
      close();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('show')) {
      close();
    }
  });
})();

(function () {
  'use strict';

  var list = document.getElementById('fqList');

  if (!list) {
    return;
  }

  var items = Array.prototype.slice.call(list.querySelectorAll('.fq-q'));

  items.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) {
        return;
      }
      items.forEach(function (other) {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });
})();

(function () {
  'use strict';

  var yr = document.getElementById('ftYear');

  if (yr) {
    yr.textContent = new Date().getFullYear();
  }
})();

(function () {
  'use strict';

  var bar = document.createElement('div');
  bar.className = 'prog';
  document.body.appendChild(bar);

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  }

  window.addEventListener('scroll', progress, { passive: true });
  progress();

  Array.prototype.forEach.call(document.querySelectorAll('.ac, .wy, .ix, .vm-c, .ct-c'), function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });
})();
(function () {
  'use strict';

  var img = document.querySelector('.hd .logo img');

  if (!img) {
    return;
  }

  function trim() {
    try {
      var scale = Math.min(1, 1000 / img.naturalWidth);
      var w = Math.round(img.naturalWidth * scale);
      var h = Math.round(img.naturalHeight * scale);
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      var ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      var d = ctx.getImageData(0, 0, w, h).data;
      var left = w, top = h, right = 0, bottom = 0;

      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var i = (y * w + x) * 4;
          if (d[i + 3] > 20 && (d[i] < 240 || d[i + 1] < 240 || d[i + 2] < 240)) {
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
          }
        }
      }

      if (right <= left || bottom <= top) {
        return;
      }

      var out = document.createElement('canvas');
      out.width = right - left + 1;
      out.height = bottom - top + 1;
      out.getContext('2d').drawImage(c, left, top, out.width, out.height, 0, 0, out.width, out.height);
      img.src = out.toDataURL('image/png');
    } catch (e) {}
  }

  if (img.complete && img.naturalWidth) {
    trim();
  } else {
    img.addEventListener('load', trim, { once: true });
  }
})();