function toggleSidebar() {
      var sidebar = document.getElementById('app-sidebar');
      var backdrop = document.getElementById('sidebar-backdrop');
      sidebar.classList.toggle('-translate-x-full');
      backdrop.classList.toggle('hidden');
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
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        if (raw) {
          var db = JSON.parse(raw);
          if (db.matriculas) document.getElementById('kpi-estudiantes').textContent = db.matriculas.length;
          if (db.usuarios) document.getElementById('kpi-usuarios').textContent = db.usuarios.length;
          if (db.cursos) document.getElementById('kpi-cursos').textContent = db.cursos.length;
          if (Array.isArray(db.notas)) {
            if (db.notas.length) {
              var sum = db.notas.reduce(function(acc, n) { return acc + Number(n.valor || 0); }, 0);
              document.getElementById('kpi-promedio').textContent = (sum / db.notas.length).toFixed(2);
            } else {
              document.getElementById('kpi-promedio').textContent = '—';
            }
          }
        }
      } catch (e) {}
    })();
