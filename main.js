/* =========================================================
   ValueCoders — Team Extension landing page
   ---------------------------------------------------------
   1. Mobile nav
   2. Sticky header + scroll-spy
   3. Anchor scroll offset
   4. Marquee (seamless loop)
   5. "How it works" accordion
   6. FAQ accordion
   7. Consultation form + captcha
   8. Footer year
   ========================================================= */

(function ($) {
  'use strict';

  $(function () {

    var $win    = $(window);
    var $body   = $('body');
    var $header = $('#siteHeader');
    var BREAK   = 992;            // must match the CSS nav breakpoint

    /* ---------- 1. MOBILE NAV ---------- */
    var $toggle = $('#navToggle');
    var $nav    = $('#primaryNav');

    function setNav(open) {
      $nav.toggleClass('is-open', open);
      $toggle.attr({
        'aria-expanded': open ? 'true' : 'false',
        'aria-label': open ? 'Close menu' : 'Open menu'
      });
      $body.toggleClass('nav-open', open);
    }

    $toggle.on('click', function () { setNav(!$nav.hasClass('is-open')); });
    $nav.on('click', 'a', function () { setNav(false); });

    $(document).on('keyup', function (e) {
      if (e.key === 'Escape' && $nav.hasClass('is-open')) {
        setNav(false);
        $toggle.trigger('focus');
      }
    });

    /* ---------- 2. STICKY HEADER + SCROLL-SPY ---------- */
    var $sections = $('main section[id]');
    var $navLinks = $('.nav__link');

    function onScroll() {
      var y = $win.scrollTop();
      $header.toggleClass('is-stuck', y > 8);

      var headerH = $header.outerHeight();
      var current = '';

      $sections.each(function () {
        if ($(this).offset().top - headerH - 32 <= y) { current = '#' + this.id; }
      });

      $navLinks.each(function () {
        $(this).toggleClass('is-active', $(this).attr('href') === current);
      });
    }

    /* ---------- 3. ANCHOR SCROLL OFFSET ---------- */
    // Corrects for the sticky header, which plain #hash jumps ignore.
    $('a[href^="#"]').on('click', function (e) {
      var hash = $(this).attr('href');
      if (hash === '#' || hash.length < 2) { return; }

      var $target = $(hash);
      if (!$target.length) { return; }

      e.preventDefault();
      $('html, body').animate({
        scrollTop: $target.offset().top - $header.outerHeight()
      }, 450);
      history.replaceState(null, '', hash);
    });

    /* ---------- 4. MARQUEE ---------- */
    // Duplicate the list so translateX(-50%) loops without a visible seam.
    var $track = $('#marqueeTrack');
    if ($track.length) {
      $track.append($track.children().first().clone(true).attr('aria-hidden', 'true'));
    }

    /* ---------- 5. "HOW IT WORKS" ACCORDION ---------- */
    // Multi-open: these are independent detail blocks in the design.
    $('#howAccordion').on('click', '.hacc__btn', function () {
      var $btn = $(this);
      var open = $btn.attr('aria-expanded') === 'true';
      $btn.attr('aria-expanded', open ? 'false' : 'true');
      $btn.next('.hacc__body').stop(true, true).slideToggle(220);
    });

    /* ---------- 6. FAQ ACCORDION ---------- */
    // Single-open, matching the design (one row expanded at a time).
    $('#faqAccordion').on('click', '.acc__btn', function () {
      var $btn  = $(this);
      var $item = $btn.closest('.acc');
      var open  = $btn.attr('aria-expanded') === 'true';

      $('#faqAccordion .acc').removeClass('is-open')
        .find('.acc__btn').attr('aria-expanded', 'false');
      $('#faqAccordion .acc__panel').stop(true, true).slideUp(220);

      if (!open) {
        $item.addClass('is-open');
        $btn.attr('aria-expanded', 'true');
        $btn.next('.acc__panel').stop(true, true).slideDown(220);
      }
    });

    /* ---------- 7. CONSULTATION FORM ---------- */
    var $form = $('#consultForm');

    if ($form.length) {
      var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      var sum = 0;

      function newCaptcha() {
        var a = Math.floor(Math.random() * 9) + 1;
        var b = Math.floor(Math.random() * 9) + 1;
        sum = a + b;
        $('#capA').text(a);
        $('#capB').text(b);
        $('#capAnswer').val('');
      }

      $('#capRefresh').on('click', newCaptcha);
      newCaptcha();

      function validate($input) {
        var val    = $.trim($input.val());
        var $field = $input.closest('.cfield');
        var msg    = '';

        if ($input.attr('id') === 'phone') {
          // optional in the design
          if (val && !/^[\d\s()+-]{6,}$/.test(val)) { msg = 'Enter a valid phone number.'; }
        } else if ($input.attr('id') === 'capAnswer') {
          if (!val) { msg = 'Answer the question.'; }
          else if (parseInt(val, 10) !== sum) { msg = 'Incorrect answer.'; }
        } else if ($input.prop('required') && !val) {
          msg = 'This field is required.';
        } else if ($input.attr('type') === 'email' && val && !EMAIL_RE.test(val)) {
          msg = 'Enter a valid email address.';
        }

        $field.toggleClass('has-error', !!msg);
        $field.find('.cfield__error').text(msg);
        return !msg;
      }

      // Only real text controls. The hidden file input shares a .cfield with
      // the requirements textarea, so validating it would wipe that field's error.
      var CONTROLS = 'input, textarea, select';
      var SKIP = '[type=file], [type=hidden], [type=submit], [type=button], [disabled]';

      function controls() { return $form.find(CONTROLS).not(SKIP); }

      $form.on('input change', CONTROLS, function () {
        var $c = $(this);
        if ($c.is(SKIP)) { return; }
        if ($c.closest('.cfield').hasClass('has-error')) { validate($c); }
      });

      // show the chosen filename instead of the generic hint
      $('#fileUpload').on('change', function () {
        var n = this.files.length;
        $('.dropzone__hint').contents().last()
          .replaceWith(n ? ' | ' + n + ' file' + (n > 1 ? 's' : '') + ' selected' : ' | Drop Files Here');
      });

      $form.on('submit', function (e) {
        e.preventDefault();

        var ok = true;
        controls().each(function () {
          if (!validate($(this))) { ok = false; }
        });

        var $status = $form.find('.cform__status');

        if (!ok) {
          $status.text('Please correct the highlighted fields.').css('color', 'var(--error)');
          $form.find('.has-error').first().find(CONTROLS).not(SKIP).first().trigger('focus');
          return;
        }

        // No backend in this assignment — confirm, reset, reissue captcha.
        $status.text('Thank you. We will respond within 8 business hours.')
               .css('color', 'var(--ink)');
        this.reset();
        newCaptcha();
        $('.dropzone__hint').contents().last().replaceWith(' | Drop Files Here');
      });
    }

    /* ---------- 8. FOOTER YEAR ---------- */
    $('#year').text(new Date().getFullYear());

    /* ---------- listeners ---------- */
    var ticking = false;
    $win.on('scroll', function () {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    });

    $win.on('resize', function () {
      if ($win.width() > BREAK && $nav.hasClass('is-open')) { setNav(false); }
    });

    onScroll();
  });

})(jQuery);
