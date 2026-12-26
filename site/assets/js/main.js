/* RevenueOne HQ landing page: small helpers. No libraries needed. */
(function () {
  'use strict';

  // Send an event to Meta Pixel / Google tag only if they have been installed.
  function track(name) {
    try { if (typeof window.fbq === 'function') window.fbq('track', name); } catch (e) {}
    try { if (typeof window.gtag === 'function') window.gtag('event', name === 'InitiateCheckout' ? 'begin_checkout' : name); } catch (e) {}
  }
  window.r1Track = track;

  // Finds the real Razorpay button once its embed code has been pasted into #rzp-slot.
  function razorpayButton() {
    var slot = document.getElementById('rzp-slot');
    if (!slot || document.getElementById('pay-placeholder')) return null;
    return slot.querySelector('form button, form input[type="submit"], form a, .razorpay-payment-button');
  }

  // Every "₹49" button: open Razorpay directly if possible, otherwise scroll to the payment section.
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('.js-pay');
    if (!link) return;
    var rzp = razorpayButton();
    if (rzp) { e.preventDefault(); track('InitiateCheckout'); rzp.click(); }
  });

  // Count clicks on the Razorpay button itself.
  var slot = document.getElementById('rzp-slot');
  if (slot) slot.addEventListener('click', function (e) {
    if (e.isTrusted && !e.target.closest('#pay-placeholder')) track('InitiateCheckout');
  });

  // Video: loads YouTube only when the visitor presses play (keeps the page fast).
  var vsl = document.querySelector('.vsl[data-youtube]');
  if (vsl) {
    var id = (vsl.getAttribute('data-youtube') || '').trim();
    var box = vsl.querySelector('.vsl-box');
    if (id && box) {
      var thumb = new Image();
      thumb.alt = ''; thumb.loading = 'lazy';
      thumb.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg';
      box.insertBefore(thumb, box.firstChild);
      box.querySelector('.vsl-play').addEventListener('click', function () {
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
          '?autoplay=1&rel=0&playsinline=1" title="RevenueOne HQ video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        track('ViewContent');
      });
    }
  }
})();
