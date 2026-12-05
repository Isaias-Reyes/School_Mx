var DEFAULT_CURSOS = [
      { id: 1, asignatura: 'Inglés A2', grado: '11° - A', salon: 'D-102', docente: 'Laura Quintero', cupos: 28, horas: 3, estado: 'Activo' },
      { id: 2, asignatura: 'Educación Física', grado: '8° - A', salon: 'Coliseo', docente: 'Carlos Ruiz', cupos: 40, horas: 2, estado: 'Activo' },
      { id: 3, asignatura: 'Matemáticas Básicas', grado: '6° - A', salon: 'A-201', docente: 'Juan Burbano', cupos: 32, horas: 5, estado: 'Activo' },
      { id: 4, asignatura: 'Lenguaje y Comunicación', grado: '9° - B', salon: 'B-105', docente: 'Clara Mendoza', cupos: 30, horas: 4, estado: 'Activo' },
      { id: 5, asignatura: 'Ciencias Naturales', grado: '10° - A', salon: 'C-301', docente: 'Juan Burbano', cupos: 30, horas: 4, estado: 'Activo' }
    ];
    var cursos = DEFAULT_CURSOS.slice();

    function esc(v) {
      return String(v == null ? '' : v).replace(/[&<>"']/g, function(ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    }

    function loadCursos() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        if (!db || typeof db !== 'object') db = {};
        if (Array.isArray(db.cursos)) cursos = db.cursos;
        else { db.cursos = cursos; localStorage.setItem('schoolmax_db_v1', JSON.stringify(db)); }
      } catch (e) {}
    }
    function saveCursos() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        db.cursos = cursos;
        localStorage.setItem('schoolmax_db_v1', JSON.stringify(db));
      } catch (e) {}
    }

    function renderCursos() {
      var grid = document.getElementById('courses-grid');
      if (!cursos.length) {
        grid.innerHTML = '<p class="col-span-full py-xl text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No hay cursos registrados.</p>';
        return;
      }
      grid.innerHTML = cursos.map(function(c) {
        return '<article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="p-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-md h-full">' +
          '<div class="flex flex-col gap-sm">' +
            '<header class="flex items-start justify-between gap-sm">' +
              '<span class="w-10 h-10 rounded flex items-center justify-center bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container"><span class="material-symbols-outlined" aria-hidden="true">menu_book</span></span>' +
              '<span class="px-sm py-xs rounded-full ' + (c.estado === 'Activo' ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container' : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant') + ' font-label text-label-sm">' + esc(c.estado) + '</span>' +
            '</header>' +
            '<div>' +
              '<h2 class="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">' + esc(c.asignatura) + '</h2>' +
              '<p class="font-label text-label-md text-light-primary dark:text-dark-primary">' + esc(c.grado) + '</p>' +
            '</div>' +
            '<ul class="flex flex-col gap-xs text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">' +
              '<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-body-md" aria-hidden="true">person</span><span>' + esc(c.docente) + '</span></li>' +
              '<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-body-md" aria-hidden="true">meeting_room</span><span>Salón ' + esc(c.salon) + ' · Cupo <span class="tabular-nums">' + esc(c.cupos) + '</span></span></li>' +
              '<li class="flex items-center gap-xs"><span class="material-symbols-outlined text-body-md" aria-hidden="true">schedule</span><span class="tabular-nums">' + esc(c.horas) + ' horas/semana</span></li>' +
            '</ul>' +
          '</div>' +
          '<footer class="flex items-center justify-end gap-xs pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant">' +
            '<button type="button" onclick="editCourse(' + c.id + ')" class="px-sm py-xs rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container">Editar</button>' +
            '<button type="button" onclick="deleteCourse(' + c.id + ')" class="px-sm py-xs rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-danger dark:text-dark-danger font-label text-label-md hover:bg-light-error-container/40">Eliminar</button>' +
          '</footer>' +
        '</article>';
      }).join('');
    }

    function openCourseModal() {
      document.getElementById('course-modal-title').textContent = 'Nuevo Curso';
      document.getElementById('c-id').value = '';
      document.getElementById('c-asignatura').value = '';
      document.getElementById('c-grado').value = '';
      document.getElementById('c-salon').value = '';
      document.getElementById('c-docente').value = '';
      document.getElementById('c-cupos').value = 30;
      document.getElementById('c-horas').value = 4;
      document.getElementById('c-estado').value = 'Activo';
      document.getElementById('course-modal').showModal();
    }

    function editCourse(id) {
      var c = cursos.find(function(x) { return x.id === id; });
      if (!c) return;
      document.getElementById('course-modal-title').textContent = 'Editar Curso';
      document.getElementById('c-id').value = c.id;
      document.getElementById('c-asignatura').value = c.asignatura;
      document.getElementById('c-grado').value = c.grado;
      document.getElementById('c-salon').value = c.salon;
      document.getElementById('c-docente').value = c.docente;
      document.getElementById('c-cupos').value = c.cupos;
      document.getElementById('c-horas').value = c.horas;
      document.getElementById('c-estado').value = c.estado;
      document.getElementById('course-modal').showModal();
    }

    function saveCourse(e) {
      e.preventDefault();
      var idVal = document.getElementById('c-id').value;
      var payload = {
        id: idVal ? Number(idVal) : Date.now(),
        asignatura: document.getElementById('c-asignatura').value.trim(),
        grado: document.getElementById('c-grado').value.trim(),
        salon: document.getElementById('c-salon').value.trim(),
        docente: document.getElementById('c-docente').value.trim(),
        cupos: Number(document.getElementById('c-cupos').value),
        horas: Number(document.getElementById('c-horas').value),
        estado: document.getElementById('c-estado').value
      };
      if (!payload.asignatura || !payload.grado || !payload.salon || !payload.docente) return;
      if (!isFinite(payload.cupos) || !isFinite(payload.horas)) return;
      if (idVal) cursos = cursos.map(function(c) { return c.id === payload.id ? payload : c; });
      else cursos.unshift(payload);
      saveCursos();
      document.getElementById('course-modal').close();
      renderCursos();
    }

    function deleteCourse(id) {
      var c = cursos.find(function(x) { return x.id === id; });
      if (!c || !window.confirm('¿Eliminar el curso "' + c.asignatura + ' (' + c.grado + ')"?')) return;
      cursos = cursos.filter(function(c) { return c.id !== id; });
      saveCursos();
      renderCursos();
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
      var modal = document.getElementById('course-modal');
      modal.addEventListener('click', function(ev) { if (ev.target === modal) modal.close(); });
      window.addEventListener('resize', function() {
        if (window.innerWidth >= 1024) {
          document.getElementById('app-sidebar').classList.add('-translate-x-full');
          document.getElementById('sidebar-backdrop').classList.add('hidden');
        }
      });
      var mode = 'system';
      try { mode = localStorage.getItem('schoolmax_theme') || 'system'; } catch (e) {}
      applyThemeUI(mode);
      loadCursos();
      renderCursos();
    })();
