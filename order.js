(function () {
  'use strict';
  var BUSINESS_EMAIL = 'nirmalprajapati9978@gmail.com';
  document.querySelectorAll('[data-plan]').forEach(function (link) {
    var plan = link.getAttribute('data-plan') || 'GHOSTBIT';
    var price = link.getAttribute('data-price') || 'To be confirmed';
    var subject = 'GHOSTBIT — ' + plan + ' inquiry';
    var body = [
      'Hello GHOSTBIT,', '',
      'I am interested in: ' + plan + '.',
      'Pricing / billing: ' + price + '.', '',
      'Please share compatibility requirements, what is included, setup or delivery steps, availability and payment details.', '',
      'Name:', 'Country:', 'Claude environment (if applicable):', 'Questions / requirements:', '', 'Thank you.'
    ].join('\n');
    link.setAttribute('href', 'mailto:' + BUSINESS_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
    link.setAttribute('aria-label', 'Email GHOSTBIT about ' + plan);
  });
} )();
