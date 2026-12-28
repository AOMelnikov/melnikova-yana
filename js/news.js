(function () {
  'use strict';

  var list = document.getElementById('news-list');
  var moreWrap = document.querySelector('.news-more');
  var moreBtn = document.getElementById('news-more-btn');
  if (!list) return;

  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function formatDate(raw) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw || '');
    if (!m) return '';
    return parseInt(m[3], 10) + ' ' + MONTHS[parseInt(m[2], 10) - 1] + ' ' + m[1];
  }

  /* Show more */
  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      var hidden = list.querySelectorAll('.news-list__item_hidden');
      for (var i = 0; i < hidden.length; i++) hidden[i].classList.remove('news-list__item_hidden');
      if (moreWrap) moreWrap.hidden = true;
    });
  }

  /* Modal */
  var posts = {};
  (window.NEWS_POSTS || []).forEach(function (p) { posts[p.uid] = p; });
  var modal = document.getElementById('news-modal');
  if (!modal) return;
  var imgEl = document.getElementById('news-modal-img');
  var dateEl = document.getElementById('news-modal-date');
  var titleEl = document.getElementById('news-modal-title');
  var textEl = document.getElementById('news-modal-text');
  var sourceWrap = document.getElementById('news-modal-source');
  var sourceLink = document.getElementById('news-modal-source-link');
  var lastFocus = null;

  function openModal(uid) {
    var p = posts[uid];
    if (!p) return;
    lastFocus = document.activeElement;
    if (p.img) { imgEl.src = p.img; imgEl.style.display = ''; } else { imgEl.removeAttribute('src'); imgEl.style.display = 'none'; }
    dateEl.textContent = formatDate(p.date);
    titleEl.textContent = p.title;
    textEl.innerHTML = p.text || '';
    if (p.link) { sourceLink.href = p.link; sourceWrap.hidden = false; } else { sourceWrap.hidden = true; }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.news-modal__scroll').scrollTop = 0;
    modal.querySelector('.news-modal__close').focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  list.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-post]') : null;
    if (!btn) return;
    openModal(btn.getAttribute('data-post'));
  });

  modal.addEventListener('click', function (e) {
    if (e.target.hasAttribute && e.target.hasAttribute('data-close')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.keyCode === 27) && !modal.hidden) closeModal();
  });
})();
