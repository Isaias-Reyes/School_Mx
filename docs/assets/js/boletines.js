var FALLBACK_NOTAS = [
      { id: 1, estudiante: 'Sofía Valentina Morales Pérez', asignatura: 'Matemáticas Básicas', periodo: '1P', desc: 'Desempeño superior en álgebra', valor: 4.8 },
      { id: 2, estudiante: 'Isaías Daniel Reyes Carruyo', asignatura: 'Educación Física', periodo: '1P', desc: 'Participación destacada', valor: 4.6 },
      { id: 3, estudiante: 'Daniel Parra Trujillo', asignatura: 'Inglés A2', periodo: '1P', desc: 'Examen oral y escrito', valor: 4.3 },
      { id: 4, estudiante: 'Valeria Gómez Castro', asignatura: 'Lenguaje y Comunicación', periodo: '1P', desc: 'Comprensión lectora', valor: 4.1 }
    ];
    function getNotas() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        if (raw) {
          var db = JSON.parse(raw);
          if (Array.isArray(db.notas)) return db.notas;
        }
      } catch (e) {}
      return FALLBACK_NOTAS;
    }
    function renderBoletin() {
      var est = document.getElementById('b-est').value;
      var per = document.getElementById('b-per').value;
      document.getElementById('b-title').textContent = est;
      document.getElementById('b-subtitle').textContent = 'Boletín de Calificaciones · Período ' + per + ' · 2026';

      var list = getNotas().filter(function(n) { return n.estudiante === est && n.periodo === per; });
      var tbody = document.getElementById('b-tbody');
      if (!list.length) {
        document.getElementById('b-prom').textContent = '—';
        tbody.innerHTML = '<tr><td colspan="3" class="px-md py-xl text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Sin calificaciones registradas en este período.</td></tr>';
        return;
      }
      var sum = list.reduce(function(a, b) { return a + Number(b.valor); }, 0);
      document.getElementById('b-prom').textContent = (sum / list.length).toFixed(2);
      tbody.innerHTML = list.map(function(n) {
        return '<tr>' +
          '<td class="px-md py-sm font-label text-label-lg">' + n.asignatura + '</td>' +
          '<td class="px-md py-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">' + (n.desc || '—') + '</td>' +
          '<td class="px-md py-sm text-right font-headline text-title-lg text-light-primary dark:text-dark-primary tabular-nums">' + Number(n.valor).toFixed(1) + '</td>' +
        '</tr>';
      }).join('');
    }
    function showToast() {
      var t = document.getElementById('b-toast');
      t.classList.remove('hidden');
      setTimeout(function() { t.classList.add('hidden'); }, 3500);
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
      renderBoletin();
    })();
