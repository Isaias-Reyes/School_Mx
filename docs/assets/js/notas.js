var DEFAULT_NOTAS = [
      { id: 1, estudiante: 'Sofía Valentina Morales Pérez', asignatura: 'Matemáticas Básicas', periodo: '1P', desc: 'Desempeño superior en álgebra', valor: 4.8 },
      { id: 2, estudiante: 'Isaías Daniel Reyes Carruyo', asignatura: 'Educación Física', periodo: '1P', desc: 'Participación destacada', valor: 4.6 },
      { id: 3, estudiante: 'Daniel Parra Trujillo', asignatura: 'Inglés A2', periodo: '1P', desc: 'Examen oral y escrito', valor: 4.3 },
      { id: 4, estudiante: 'Valeria Gómez Castro', asignatura: 'Lenguaje y Comunicación', periodo: '1P', desc: 'Comprensión lectora', valor: 4.1 }
    ];
    var notas = DEFAULT_NOTAS.slice();

    function loadNotas() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        if (Array.isArray(db.notas)) notas = db.notas;
        else { db.notas = notas; localStorage.setItem('schoolmax_db_v1', JSON.stringify(db)); }
      } catch (e) {}
    }
    function saveNotas() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        db.notas = notas;
        localStorage.setItem('schoolmax_db_v1', JSON.stringify(db));
      } catch (e) {}
    }

    function renderNotas() {
      var q = (document.getElementById('search-nota').value || '').toLowerCase();
      var p = document.getElementById('filter-periodo').value;
      var filtered = notas.filter(function(n) {
        var matchQ = (n.estudiante + ' ' + n.asignatura + ' ' + n.desc).toLowerCase().indexOf(q) !== -1;
        var matchP = !p || n.periodo === p;
        return matchQ && matchP;
      });
      var tbody = document.getElementById('notas-tbody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="px-md py-xl text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No hay calificaciones registradas para este criterio.</td></tr>';
        return;
      }
      tbody.innerHTML = filtered.map(function(n) {
        return '<tr class="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors">' +
          '<td class="px-md py-sm font-label text-label-lg">' + n.estudiante + '</td>' +
          '<td class="px-md py-sm font-body text-body-md">' + n.asignatura + '</td>' +
          '<td class="px-md py-sm"><span class="px-sm py-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">' + n.periodo + '</span></td>' +
          '<td class="px-md py-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">' + (n.desc || '—') + '</td>' +
          '<td class="px-md py-sm text-right font-headline text-title-lg text-light-primary dark:text-dark-primary tabular-nums">' + Number(n.valor).toFixed(1) + '</td>' +
          '<td class="px-md py-sm text-right">' +
            '<div class="inline-flex items-center gap-xs">' +
              '<button type="button" onclick="editNota(' + n.id + ')" aria-label="Editar nota" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant"><span class="material-symbols-outlined text-title-md" aria-hidden="true">edit</span></button>' +
              '<button type="button" onclick="deleteNota(' + n.id + ')" aria-label="Eliminar nota" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-danger dark:text-dark-danger"><span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span></button>' +
            '</div>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    function openNotaModal() {
      document.getElementById('nota-modal-title').textContent = 'Registrar Calificación';
      document.getElementById('n-id').value = '';
      document.getElementById('n-estudiante').value = '';
      document.getElementById('n-valor').value = '4.5';
      document.getElementById('n-desc').value = '';
      document.getElementById('nota-modal').showModal();
    }

    function editNota(id) {
      var n = notas.find(function(x) { return x.id === id; });
      if (!n) return;
      document.getElementById('nota-modal-title').textContent = 'Editar Calificación';
      document.getElementById('n-id').value = n.id;
      document.getElementById('n-estudiante').value = n.estudiante;
      document.getElementById('n-asignatura').value = n.asignatura;
      document.getElementById('n-periodo').value = n.periodo;
      document.getElementById('n-valor').value = n.valor;
      document.getElementById('n-desc').value = n.desc;
      document.getElementById('nota-modal').showModal();
    }

    function saveNota(e) {
      e.preventDefault();
      var idVal = document.getElementById('n-id').value;
      var payload = {
        id: idVal ? Number(idVal) : Date.now(),
        estudiante: document.getElementById('n-estudiante').value.trim(),
        asignatura: document.getElementById('n-asignatura').value,
        periodo: document.getElementById('n-periodo').value,
        valor: Number(document.getElementById('n-valor').value),
        desc: document.getElementById('n-desc').value.trim()
      };
      if (idVal) notas = notas.map(function(n) { return n.id === payload.id ? payload : n; });
      else notas.unshift(payload);
      saveNotas();
      document.getElementById('nota-modal').close();
      renderNotas();
    }

    function deleteNota(id) {
      notas = notas.filter(function(n) { return n.id !== id; });
      saveNotas();
      renderNotas();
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
      loadNotas();
      renderNotas();
    })();
