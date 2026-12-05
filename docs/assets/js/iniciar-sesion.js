function togglePass() {
      var input = document.getElementById('login-pass');
      var eye = document.getElementById('pass-eye');
      if (input.type === 'password') {
        input.type = 'text';
        eye.textContent = 'visibility_off';
      } else {
        input.type = 'password';
        eye.textContent = 'visibility';
      }
    }
    function simulateError() {
      var err = document.getElementById('login-error');
      err.classList.remove('hidden');
      err.classList.add('flex');
    }
    function showRecovery() {
      alert('Se ha enviado un enlace de recuperación a tu correo institucional.');
    }
    function handleLogin(e) {
      e.preventDefault();
      var user = document.getElementById('login-user').value.trim();
      var pass = document.getElementById('login-pass').value.trim();
      if (!user || pass.length < 4) {
        simulateError();
        return;
      }
      window.location.href = 'dashboard.html';
    }
    function applyThemeUI(mode) {
      var isDark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark', isDark);
      document.querySelectorAll('[data-theme-btn]').forEach(function(btn) {
        var active = btn.getAttribute('data-theme-btn') === mode;
        btn.className = active
          ? 'px-sm py-xs rounded-sm font-label text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors'
          : 'px-sm py-xs rounded-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors';
      });
    }
    function setTheme(mode) {
      try { localStorage.setItem('schoolmax_theme', mode); } catch (e) {}
      applyThemeUI(mode);
    }
    (function() {
      var mode = 'system';
      try { mode = localStorage.getItem('schoolmax_theme') || 'system'; } catch (e) {}
      applyThemeUI(mode);
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
        var current = 'system';
        try { current = localStorage.getItem('schoolmax_theme') || 'system'; } catch (e) {}
        if (current === 'system') applyThemeUI('system');
      });
    })();
