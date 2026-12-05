var currentStep = 1;
    var DEFAULT_MATRICULAS = [
      { id: 1, radicado: 'MAT-2026-001', nombres: 'Sofía Valentina', apellidos: 'Morales Pérez', doc: '1032456789', fnac: '2014-05-12', dir: 'Calle 45 # 12-30', curso: '6° - A', acudiente: 'Marta Lucía Morales', parentesco: 'Madre', estado: 'Activo' },
      { id: 2, radicado: 'MAT-2026-002', nombres: 'Isaías Daniel', apellidos: 'Reyes Carruyo', doc: '1045123890', fnac: '2014-08-20', dir: 'Cra 15 # 80-12', curso: '6° - A', acudiente: 'Carlos Reyes', parentesco: 'Padre', estado: 'Activo' },
      { id: 3, radicado: 'MAT-2026-003', nombres: 'Daniel', apellidos: 'Parra Trujillo', doc: '1028990112', fnac: '2009-02-14', dir: 'Av 68 # 23-40', curso: '11° - A', acudiente: 'Camilo Parra', parentesco: 'Padre', estado: 'Activo' },
      { id: 4, radicado: 'MAT-2026-004', nombres: 'Valeria', apellidos: 'Gómez Castro', doc: '1039876543', fnac: '2011-11-03', dir: 'Calle 100 # 19-10', curso: '9° - B', acudiente: 'Ana Castro', parentesco: 'Madre', estado: 'Activo' }
    ];
    var matriculas = DEFAULT_MATRICULAS.slice();

    function loadData() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        if (Array.isArray(db.matriculas)) matriculas = db.matriculas;
        else { db.matriculas = matriculas; localStorage.setItem('schoolmax_db_v1', JSON.stringify(db)); }
      } catch (e) {}
    }
    function saveData() {
      try {
        var raw = localStorage.getItem('schoolmax_db_v1');
        var db = raw ? JSON.parse(raw) : {};
        db.matriculas = matriculas;
        localStorage.setItem('schoolmax_db_v1', JSON.stringify(db));
      } catch (e) {}
    }

    function switchTab(tab) {
      var lista = document.getElementById('panel-lista');
      var reg = document.getElementById('panel-registro');
      var bLista = document.getElementById('tab-btn-lista');
      var bReg = document.getElementById('tab-btn-registro');
      if (tab === 'lista') {
        lista.classList.remove('hidden'); reg.classList.add('hidden'); reg.classList.remove('flex');
        bLista.className = 'px-md py-sm rounded font-label text-label-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary';
        bReg.className = 'px-md py-sm rounded font-label text-label-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface';
      } else {
        lista.classList.add('hidden'); reg.classList.remove('hidden'); reg.classList.add('flex');
        bReg.className = 'px-md py-sm rounded font-label text-label-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary';
        bLista.className = 'px-md py-sm rounded font-label text-label-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface';
        goStep(1);
      }
    }

    function goStep(step) {
      currentStep = step;
      for (var i = 1; i <= 4; i++) {
        var el = document.getElementById('step-' + i);
        var ind = document.getElementById('step-ind-' + i);
        if (i === step) {
          el.classList.remove('hidden');
          if (i < 4) el.classList.add('grid'); else el.classList.add('flex');
          ind.className = 'p-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-left flex items-center gap-sm';
        } else {
          el.classList.add('hidden'); el.classList.remove('grid', 'flex');
          ind.className = 'p-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-left flex items-center gap-sm';
        }
      }
      document.getElementById('btn-prev').disabled = step === 1;
      document.getElementById('btn-next').classList.toggle('hidden', step === 4);
      document.getElementById('btn-save-mat').classList.toggle('hidden', step !== 4);
      if (step === 4) {
        document.getElementById('m-summary').innerHTML =
          '<p><strong>Estudiante:</strong> ' + (document.getElementById('m-nombres').value || '—') + ' ' + (document.getElementById('m-apellidos').value || '') + '</p>' +
          '<p><strong>Documento:</strong> ' + (document.getElementById('m-doc').value || '—') + '</p>' +
          '<p><strong>Curso:</strong> ' + document.getElementById('m-curso').value + '</p>' +
          '<p><strong>Acudiente:</strong> ' + (document.getElementById('m-acudiente').value || 'No especificado') + ' (' + document.getElementById('m-parentesco').value + ')</p>';
      }
    }
    function nextStep() { if (currentStep < 4) goStep(currentStep + 1); }
    function prevStep() { if (currentStep > 1) goStep(currentStep - 1); }

    function renderMatriculas() {
      var q = (document.getElementById('search-mat').value || '').toLowerCase();
      var c = document.getElementById('filter-curso-mat').value;
      var filtered = matriculas.filter(function(m) {
        var matchQ = (m.nombres + ' ' + m.apellidos + ' ' + m.doc + ' ' + m.radicado).toLowerCase().indexOf(q) !== -1;
        var matchC = !c || m.curso === c;
        return matchQ && matchC;
      });
      var tbody = document.getElementById('mat-tbody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-md py-xl text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No hay matrículas registradas con esos filtros.</td></tr>';
        return;
      }
      tbody.innerHTML = filtered.map(function(m) {
        return '<tr class="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors">' +
          '<td class="px-md py-sm font-label text-label-md tabular-nums text-light-primary dark:text-dark-primary">' + m.radicado + '</td>' +
          '<td class="px-md py-sm font-label text-label-lg">' + m.nombres + ' ' + m.apellidos + '</td>' +
          '<td class="px-md py-sm font-body text-body-md tabular-nums">' + m.doc + '</td>' +
          '<td class="px-md py-sm font-body text-body-md">' + m.curso + '</td>' +
          '<td class="px-md py-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">' + (m.acudiente || '—') + '</td>' +
          '<td class="px-md py-sm"><span class="px-sm py-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">' + m.estado + '</span></td>' +
          '<td class="px-md py-sm text-right">' +
            '<div class="inline-flex items-center gap-xs">' +
              '<button type="button" onclick="editMatricula(' + m.id + ')" aria-label="Editar matrícula" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant"><span class="material-symbols-outlined text-title-md" aria-hidden="true">edit</span></button>' +
              '<button type="button" onclick="deleteMatricula(' + m.id + ')" aria-label="Eliminar matrícula" class="p-xs rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-danger dark:text-dark-danger"><span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span></button>' +
            '</div>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    function editMatricula(id) {
      var m = matriculas.find(function(x) { return x.id === id; });
      if (!m) return;
      document.getElementById('m-id').value = m.id;
      document.getElementById('m-nombres').value = m.nombres;
      document.getElementById('m-apellidos').value = m.apellidos;
      document.getElementById('m-doc').value = m.doc;
      document.getElementById('m-fnac').value = m.fnac || '2014-05-12';
      document.getElementById('m-dir').value = m.dir || '';
      document.getElementById('m-curso').value = m.curso;
      document.getElementById('m-estado').value = m.estado;
      document.getElementById('m-acudiente').value = m.acudiente || '';
      document.getElementById('m-parentesco').value = m.parentesco || 'Madre';
      switchTab('registro');
    }

    function saveMatricula(e) {
      e.preventDefault();
      var idVal = document.getElementById('m-id').value;
      var payload = {
        id: idVal ? Number(idVal) : Date.now(),
        radicado: idVal ? (matriculas.find(function(x){return x.id === Number(idVal);}) || {}).radicado : ('MAT-2026-00' + (matriculas.length + 1)),
        nombres: document.getElementById('m-nombres').value.trim(),
        apellidos: document.getElementById('m-apellidos').value.trim(),
        doc: document.getElementById('m-doc').value.trim(),
        fnac: document.getElementById('m-fnac').value,
        dir: document.getElementById('m-dir').value.trim(),
        curso: document.getElementById('m-curso').value,
        estado: document.getElementById('m-estado').value,
        acudiente: document.getElementById('m-acudiente').value.trim(),
        parentesco: document.getElementById('m-parentesco').value
      };
      if (idVal) matriculas = matriculas.map(function(m) { return m.id === payload.id ? payload : m; });
      else matriculas.unshift(payload);
      saveData();
      document.getElementById('m-id').value = '';
      switchTab('lista');
      renderMatriculas();
    }

    function deleteMatricula(id) {
      matriculas = matriculas.filter(function(m) { return m.id !== id; });
      saveData();
      renderMatriculas();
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
      loadData();
      renderMatriculas();
    })();
