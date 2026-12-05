function renderReport() {
      var tipo = document.getElementById('rep-tipo').value;
      var container = document.getElementById('rep-bars');
      var title = document.getElementById('rep-chart-title');
      if (tipo === 'rendimiento') {
        title.textContent = 'Rendimiento Promedio por Asignatura (1.0 - 5.0)';
        var items = [
          { label: 'Matemáticas Básicas · 6° - A', val: '4.8', pct: '96%' },
          { label: 'Educación Física · 8° - A', val: '4.6', pct: '92%' },
          { label: 'Inglés A2 · 11° - A', val: '4.3', pct: '86%' },
          { label: 'Lenguaje y Comunicación · 9° - B', val: '4.1', pct: '82%' }
        ];
        container.innerHTML = items.map(function(i) {
          return '<div class="flex flex-col gap-xs">' +
            '<div class="flex items-center justify-between text-body-md">' +
              '<span class="font-label text-label-lg">' + i.label + '</span>' +
              '<span class="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">' + i.val + '</span>' +
            '</div>' +
            '<div class="w-full h-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">' +
              '<div class="h-full rounded-full bg-light-primary dark:bg-dark-primary" style="width:' + i.pct + '"></div>' +
            '</div>' +
          '</div>';
        }).join('');
      } else {
        title.textContent = 'Cobertura de Cupos por Salón';
        var salones = [
          { label: 'Salón A-201 (6° - A)', val: '30 / 32', pct: '94%' },
          { label: 'Coliseo (8° - A)', val: '38 / 40', pct: '95%' },
          { label: 'Salón D-102 (11° - A)', val: '26 / 28', pct: '93%' },
          { label: 'Salón B-105 (9° - B)', val: '27 / 30', pct: '90%' }
        ];
        container.innerHTML = salones.map(function(i) {
          return '<div class="flex flex-col gap-xs">' +
            '<div class="flex items-center justify-between text-body-md">' +
              '<span class="font-label text-label-lg">' + i.label + '</span>' +
              '<span class="font-label text-label-lg text-light-secondary dark:text-dark-secondary tabular-nums">' + i.val + '</span>' +
            '</div>' +
            '<div class="w-full h-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">' +
              '<div class="h-full rounded-full bg-light-secondary dark:bg-dark-secondary" style="width:' + i.pct + '"></div>' +
            '</div>' +
          '</div>';
        }).join('');
      }
    }
    function toggleSidebar() {
      document.getElementById('app-sidebar').classList.toggle('-translate-x-full');
      document.getElementById('sidebar-backdrop').classList.toggle('hidden');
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
      renderReport();
    })();
