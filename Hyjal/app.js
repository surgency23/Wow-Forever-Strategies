(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#tabs a'));
  var roles = Array.prototype.slice.call(document.querySelectorAll('#roles button'));
  var current = tabs.findIndex(function (tab) { return tab.getAttribute('aria-current') === 'true'; });

  function setRole(role) {
    document.body.setAttribute('data-role', role);
    roles.forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.role === role ? 'true' : 'false');
    });
    try {
      localStorage.setItem('hyjal-role', role);
    } catch (error) {
      // Role filtering still works when storage is unavailable.
    }
  }

  var savedRole = 'all';
  try {
    savedRole = localStorage.getItem('hyjal-role') || 'all';
  } catch (error) {
    // Use the default role when storage is unavailable.
  }
  if (!['all', 'tank', 'heal', 'dps'].includes(savedRole)) savedRole = 'all';
  setRole(savedRole);

  roles.forEach(function (button) {
    button.addEventListener('click', function () { setRole(button.dataset.role); });
  });

  document.addEventListener('keydown', function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || current < 0) return;
    var direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (direction) {
      event.preventDefault();
      window.location.href = tabs[(current + direction + tabs.length) % tabs.length].href;
    }
  });

  Array.prototype.slice.call(document.querySelectorAll('.copy')).forEach(function (button) {
    button.addEventListener('click', function () {
      var code = button.closest('.macro').querySelector('code');
      var reset = function (text) {
        button.textContent = text;
        window.setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      };
      try {
        navigator.clipboard.writeText(code.textContent).then(
          function () { reset('Copied'); },
          function () { reset('Select the text to copy'); }
        );
      } catch (error) {
        reset('Select the text to copy');
      }
    });
  });
})();
