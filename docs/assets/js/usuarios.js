var DEFAULT_DB = {
      usuarios: [
        { id: 1, tipoDoc: 'CC', doc: '1018456789', nombres: 'Camila Andrea', apellidos: 'Roa Narváez', correo: 'c.roa@schoolmax.edu.co', cel: '3102223344', rol: 'Admin', estado: 'Activo' },
        { id: 2, tipoDoc: 'CC', doc: '52890123', nombres: 'Laura', apellidos: 'Quintero', correo: 'l.quintero@schoolmax.edu.co', cel: '3113334455', rol: 'Docente', estado: 'Activo' },
        { id: 3, tipoDoc: 'CC', doc: '79456120', nombres: 'Juan', apellidos: 'Burbano', correo: 'j.burbano@schoolmax.edu.co', cel: '3124445566', rol: 'Docente', estado: 'Activo' },
        { id: 4, tipoDoc: 'CC', doc: '1014223344', nombres: 'Clara', apellidos: 'Mendoza', correo: 'c.mendoza@schoolmax.edu.co', cel: '3156667788', rol: 'Docente', estado: 'Activo' },
        { id: 5, tipoDoc: 'CC', doc: '80112233', nombres: 'Carlos', apellidos: 'Ruiz', correo: 'c.ruiz@schoolmax.edu.co', cel: '3167778899', rol: 'Docente', estado: 'Activo' },
        { id: 6, tipoDoc: 'CC', doc: '52110220', nombres: 'Marta Lucía', apellidos: 'Morales', correo: 'm.morales@correo.com', cel: '3001112233', rol: 'Acudiente', estado: 'Activo' }
      ]
    };
    var db = { usuarios: DEFAULT_DB.usuarios.slice() };
    function loadDB() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.usuarios) db = parsed;
        } else {
          localStorage.setItem('schoolmax_db_v1', JSON.stringify(db));
        }
      } catch (e) {}
    }
    function saveDB() {
      try {
        var existing = {};
        var raw = localStorage.getItem('schoolmax_db_v1');
        if (raw) existing = JSON.parse(raw);
        existing.usuarios = db.usuarios;
        localStorage.setItem('schoolmax_db_v1', JSON.stringify(existing));
      } catch (e) {}
    }

    function renderUsers() {
      var q = (document.getElementById('search-user').value || '').toLowerCase();
      var role = document.getElementById('filter-role').value;
      var filtered = db.usuarios.filter(function(u) {
        var matchQ = (u.nombres + ' ' + u.apellidos + ' ' + u.correo + ' ' + u.doc).toLowerCase().indexOf(q) !== -1;
        var matchR = !role || u.rol === role;
        return matchQ && matchR;
      });

      document.getElementById('total-users').textContent = db.usuarios.length;
      document.getElementById('users-count-label').textContent = 'Mostrando ' + filtered.length + ' de ' + db.usuarios.length + ' usuarios registrados';

      var tbody = document.getElementById('users-tbody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="px-md py-xl text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No se encontraron usuarios con esos criterios.</td></tr>';
        return;
      }
      tbody.innerHTML = filtered.map(function(u) {
        return '<tr class="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors">' +
          '<td class="px-md py-sm font-body text-body-md tabular-nums">' + u.tipoDoc + ' ' + u.doc + '</td>' +
          '<td class="px-md py-sm font-label text-label-lg">' + u.nombres + ' ' + u.apellidos + '</td>' +
          '<td class="px-md py-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">' + u.correo + '</td>' +
          '<td class="px-md py-sm"><span class="px-sm py-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">' + u.rol + '</span></td>' +
          '<td class="px-md py-sm"><span class="px-sm py-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">' + u.estado + '</span></td>' +
          '<td class="px-md py-sm text-right">' +
            '<div class="inline-flex items-center gap-xs">' +
              '<button type="button" onclick="editUser(' + u.id + ')" aria-label="Editar usuario" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"><span class="material-symbols-outlined text-title-md" aria-hidden="true">edit</span></button>' +
              '<button type="button" onclick="deleteUser(' + u.id + ')" aria-label="Eliminar usuario" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-danger dark:text-dark-danger hover:bg-light-error-container/40 dark:hover:bg-dark-error-container/30"><span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span></button>' +
            '</div>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    function openUserModal() {
      document.getElementById('user-modal-title').textContent = 'Nuevo Usuario';
      document.getElementById('u-id').value = '';
      document.getElementById('u-doc').value = '';
      document.getElementById('u-nombres').value = '';
      document.getElementById('u-apellidos').value = '';
      document.getElementById('u-correo').value = '';
      document.getElementById('u-cel').value = '';
      document.getElementById('u-rol').value = 'Docente';
      document.getElementById('user-modal').showModal();
    }

    function editUser(id) {
      var u = db.usuarios.find(function(x) { return x.id === id; });
      if (!u) return;
      document.getElementById('user-modal-title').textContent = 'Editar Usuario';
      document.getElementById('u-id').value = u.id;
      document.getElementById('u-tipodoc').value = u.tipoDoc;
      document.getElementById('u-doc').value = u.doc;
      document.getElementById('u-nombres').value = u.nombres;
      document.getElementById('u-apellidos').value = u.apellidos;
      document.getElementById('u-correo').value = u.correo;
      document.getElementById('u-cel').value = u.cel;
      document.getElementById('u-rol').value = u.rol;
      document.getElementById('user-modal').showModal();
    }

    function saveUser(e) {
      e.preventDefault();
      var idVal = document.getElementById('u-id').value;
      var payload = {
        id: idVal ? Number(idVal) : Date.now(),
        tipoDoc: document.getElementById('u-tipodoc').value,
        doc: document.getElementById('u-doc').value.trim(),
        nombres: document.getElementById('u-nombres').value.trim(),
        apellidos: document.getElementById('u-apellidos').value.trim(),
        correo: document.getElementById('u-correo').value.trim(),
        cel: document.getElementById('u-cel').value.trim(),
        rol: document.getElementById('u-rol').value,
        estado: 'Activo'
      };
      if (idVal) {
        db.usuarios = db.usuarios.map(function(u) { return u.id === payload.id ? payload : u; });
      } else {
        db.usuarios.unshift(payload);
      }
      saveDB();
      document.getElementById('user-modal').close();
      renderUsers();
    }

    function deleteUser(id) {
      db.usuarios = db.usuarios.filter(function(u) { return u.id !== id; });
      saveDB();
      renderUsers();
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
      loadDB();
      renderUsers();
    })();
