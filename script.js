// === script block 7 ===
const ADMIN_PIN = "22JeRr*#12";

        const DEFAULT_SONGS = [
            {
                id: 'alabare',
                title: 'Alabaré',
                category: 'Júbilo',
                key: 'G',
                tempo: '128 BPM · Júbilo',
                sections: [
                    { label: 'Coro', lines: ['[G]Alabaré, alabaré, alabaré, alabaré', 'Alaba[D]ré a mi Se[G]ñor', '[G]Alabaré, alabaré, alabaré, alabaré', 'Alaba[D]ré a mi Se[G]ñor'] },
                    { label: 'Estrofa 1', lines: ['[G]Juan vio el número de los redi[D]midos', 'Y todos alababan al Se[G]ñor', 'Unos cantaban, otros oraban', 'Y todos alaba[D]ban al Se[G]ñor'] },
                    { label: 'Estrofa 2', lines: ['[G]Todos unidos, alegres can[D]tamos', 'Glorias y alabanzas al Se[G]ñor', 'Gloria al Padre, gloria al Hijo', 'Y gloria al Es[D]píritu de a[G]mor'] }
                ]
            },
            {
                id: 'en-el-principio',
                title: 'En el principio el Espíritu de Dios',
                category: 'Avivamiento',
                key: 'Em',
                tempo: '132 BPM · Marcha',
                sections: [
                    { label: 'Estrofa', lines: ['[Em]En el principio el Es[B7]píritu de Dios', 'Se movía sobre las [Em]aguas', '[Em]En el principio el Es[B7]píritu de Dios', 'Se movía sobre las [Em]aguas'] },
                    { label: 'Coro', lines: ['[E7]Pero ahora se está mo[Am]viendo', '[B7]Dentro de mi cora[Em]zón', '[E7]Pero ahora se está mo[Am]viendo', '[B7]Dentro de mi cora[Em]zón'] }
                ]
            },
            {
                id: 'hay-una-uncion',
                title: 'Hay una unción',
                category: 'Adoración',
                key: 'G',
                tempo: '72 BPM · Lento',
                sections: [
                    { label: 'Estrofa', lines: ['[G]Hay una un[C]ción a[D]quí', 'Ca[Bm]yendo sobre [Em]mí', 'Lle[Am]nándome, cam[D]biando mi [G]ser [G7]', '[G]Hay una un[C]ción a[D]quí', 'Ca[Bm]yendo sobre [Em]mí', 'Lle[Am]nándome, cam[D]biando mi [G]ser'] },
                    { label: 'Coro', lines: ['Mi espíritu y mi [C]alma se están lle[D]nando', 'Con el po[Bm]der de tu Espíritu [Em]Santo', 'Mi [Am]vida nunca [D]más será i[G]gual [G7]', 'Mi espíritu y mi [C]alma se están lle[D]nando', 'Con el po[Bm]der de tu Espíritu [Em]Santo', 'Mi [Am]vida nunca [D]más será i[G]gual'] }
                ]
            },
            {
                id: 'cuan-grande-es-el',
                title: 'Cuán grande es Él',
                category: 'Himnos',
                key: 'G',
                tempo: '76 BPM · Himno',
                sections: [
                    { label: 'Estrofa 1', lines: ['[G]Señor, mi Dios, al contemplar los [C]cielos', '[G]El firmamento [D]y las estrellas [G]mil', 'Al oír tu voz en los potentes [C]truenos', '[G]Y ver brillar el [D]sol en su ce[G]nit'] },
                    { label: 'Coro', lines: ['Mi corazón en[C]tona la can[G]ción', '¡Cuán grande es [D]Él! ¡Cuán grande es [G]Él!', 'Mi corazón en[C]tona la can[G]ción', '¡Cuán grande es [D]Él! ¡Cuán grande es [G]Él!'] }
                ]
            },
            {
                id: 'grande-es-tu-fidelidad',
                title: 'Grande es tu fidelidad',
                category: 'Himnos',
                key: 'D',
                tempo: '78 BPM · 3/4',
                sections: [
                    { label: 'Estrofa 1', lines: ['[D]Oh, Dios e[G]terno, tu [A]misericor[D]dia', '[G]Ni una sombra de [D]duda ten[E]drá [A]', '[A7]Tu compa[D]sión y bon[G]dad nunca fallan', '[G#dim]Y por los [D]siglos el [A]mismo se[D]rás'] },
                    { label: 'Coro', lines: ['[A]¡Oh, tu fideli[D]dad! [B7]¡Oh, tu fideli[Em]dad!', '[A]Cada mo[D]mento la [E]veo en [A]mí', '[A7]Nada me [D]falta, pues [G]todo provees', 'Grande, Se[D]ñor, es tu [A]fideli[D]dad'] }
                ]
            },
            {
                id: 'vine-a-alabar-a-dios',
                title: 'Vine a alabar a Dios',
                category: 'Alabanza',
                key: 'G',
                tempo: '96 BPM · Balada',
                sections: [
                    { label: 'Coro', lines: ['[G]Vine a ala[D]bar a [Em]Dios', '[C]Vine a ala[Am]bar a [D]Dios', '[G]Vine a ala[D]bar su [Em]nombre', '[C]Vine a ala[D]bar a [G]Dios'] },
                    { label: 'Estrofa', lines: ['[C]Él vino a mi [D]vida en un [Bm]día muy espe[Em]cial', '[C]Cambió mi cora[D]zón, me mostró un ca[G]mino me[G7]jor', '[C]Y esa es la ra[D]zón por la [Bm]que digo que [Em]yo', '[C]Vine a ala[D]bar a [G]Dios'] }
                ]
            }
        ];

        const DEFAULT_SETLISTS = [
            { id: 'culto-dominical', name: 'Culto Dominical', description: 'Repertorio principal para el domingo', songIds: ['alabare', 'vine-a-alabar-a-dios', 'hay-una-uncion', 'cuan-grande-es-el'] },
            { id: 'reunion-oracion', name: 'Reunión de Oración', description: 'Miércoles por la noche', songIds: ['grande-es-tu-fidelidad', 'en-el-principio'] }
        ];

        const DEFAULT_CATEGORIES = ['Alabanza', 'Adoración', 'Júbilo', 'Avivamiento', 'Himnos'];
        let customCategories = JSON.parse(localStorage.getItem('cda_custom_categories') || 'null');
        if (!Array.isArray(customCategories) || customCategories.length === 0) {
            customCategories = [...DEFAULT_CATEGORIES];
        }
        const CATEGORIES = new Proxy([], {
            get(_, prop) {
                const all = ['Todos', ...customCategories];
                if (prop === 'length') return all.length;
                if (prop === Symbol.iterator) return all[Symbol.iterator].bind(all);
                const val = Reflect.get(all, prop);
                return typeof val === 'function' ? val.bind(all) : val;
            }
        });
        const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
        const FLAT_TO_SHARP = { 'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#' };

        let songs = JSON.parse(localStorage.getItem('cda_songs')) || DEFAULT_SONGS;

        // Integración fija de himnos desde himnos.js
        if (Array.isArray(window.HIMNOS_FIJOS) && window.HIMNOS_FIJOS.length > 0) {
            const existingIds = new Set(songs.map(s => s.id));
            window.HIMNOS_FIJOS.forEach(h => {
                if (!existingIds.has(h.id)) {
                    songs.push(h);
                }
            });
        }

        let favorites = JSON.parse(localStorage.getItem('cda_favorites')) || ['alabare', 'hay-una-uncion'];
        let setlists = JSON.parse(localStorage.getItem('cda_setlists')) || DEFAULT_SETLISTS;
        let isAdmin = sessionStorage.getItem('cda_admin') === 'true';

        let activeTab = 'catalog';
        let previousTab = 'catalog';
        let selectedCategory = 'Todos';
        let searchQuery = '';

        let currentSongId = null;
        let showChords = true;
        let transposeSteps = 0;
        let readerFontSize = 18;
        let presFontSize = 32;
        let songToAssignSetlist = null;

        function safeRefreshIcons() {
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        }

        function setLucideIcon(elId, iconName, className = 'w-4 h-4') {
            const el = document.getElementById(elId);
            if (!el) return;
            el.outerHTML = `<i id="${elId}" data-lucide="${iconName}" class="${className}"></i>`;
        }

        
        function assignSongCategory(songId, category) {
            if (!isAdmin) return showToast('Solo el administrador puede cambiar la categoría', 'info');
            const s = songs.find(x => x.id === songId);
            if (!s) return;
            s.category = category;
            syncCustomSongsStorage();
            saveState();
            renderCatalog();
            showToast(`Categoría actualizada a ${category}`, 'success');
        }

        function addSongToSetlistById(setlistId, songId) {
            const list = setlists.find(l => l.id === setlistId);
            if (!list) return;
            if (!list.songIds.includes(songId)) {
                list.songIds.push(songId);
                saveState();
                updateBadges();
                renderSetlists();
                showToast(`Agregado a "${list.name}"`, 'success');
            } else {
                showToast(`Ya está en "${list.name}"`, 'info');
            }
        }

        
        let pendingAssignSongId = null;

        function openAssignDestModal(songId) {
            pendingAssignSongId = songId;
            const song = songs.find(s => s.id === songId);
            if (!song) return;
            const modal = document.getElementById('assignDestModal');
            const titleEl = document.getElementById('assignDestSongTitle');
            const catSel = document.getElementById('assignDestCategory');
            const listSel = document.getElementById('assignDestSetlist');
            if (titleEl) titleEl.textContent = song.title;
            const catWrap = document.getElementById('assignDestCategoryWrap');
            if (catWrap) catWrap.classList.toggle('hidden', !isAdmin);
            if (catSel) catSel.value = ['Alabanza','Adoración','Júbilo','Avivamiento','Himnos'].includes(song.category) ? song.category : 'Alabanza';
            if (listSel) {
                listSel.innerHTML = '<option value="">— No agregar a lista de culto —</option>' +
                    setlists.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
            }
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            }
            safeRefreshIcons();
        }

        function closeAssignDestModal() {
            pendingAssignSongId = null;
            const modal = document.getElementById('assignDestModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function confirmAssignDestModal() {
            if (!pendingAssignSongId) return;
            const cat = document.getElementById('assignDestCategory')?.value;
            const listId = document.getElementById('assignDestSetlist')?.value;
            if (cat && isAdmin) {
                assignSongCategory(pendingAssignSongId, cat);
            }
            if (listId) {
                addSongToSetlistById(listId, pendingAssignSongId);
            }
            closeAssignDestModal();
        }

        function deleteAllSongsAdmin() {
            if (!isAdmin) return showToast('Solo el administrador puede borrar todos los coros', 'info');
            const modal = document.getElementById('deleteAllPinModal');
            const input = document.getElementById('deleteAllPinInput');
            const errEl = document.getElementById('deleteAllPinError');
            if (input) input.value = '';
            if (errEl) errEl.textContent = '';
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => input && input.focus(), 50);
            }
            safeRefreshIcons();
        }

        function closeDeleteAllPinModal() {
            const modal = document.getElementById('deleteAllPinModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function confirmDeleteAllSongsWithCode() {
            if (!isAdmin) return showToast('Solo el administrador puede borrar todos los coros', 'info');
            const input = document.getElementById('deleteAllPinInput');
            const errEl = document.getElementById('deleteAllPinError');
            const expectedPin = (typeof ADMIN_PIN !== 'undefined' ? String(ADMIN_PIN) : (localStorage.getItem('cda_admin_pin') || '22JeRr*#12'));
            const entered = (input?.value || '').trim();
            if (entered !== expectedPin) {
                if (errEl) errEl.textContent = 'Código incorrecto. Verifica el código de administrador.';
                showToast('Código de confirmación incorrecto', 'error');
                return;
            }
            songs = [];
            customSongs = [];
            setlists.forEach(l => { l.songIds = []; });
            localStorage.setItem('cda_custom_songs', '[]');
            saveState();
            updateBadges();
            renderCatalog();
            renderFavorites();
            renderSetlists();
            closeDeleteAllPinModal();
            showToast('Todos los coros fueron eliminados', 'success');
        }


        
        let editingCategoryOldName = null;

        function saveCustomCategories() {
            localStorage.setItem('cda_custom_categories', JSON.stringify(customCategories));
        }

        function refreshAllCategorySelects() {
            const opts = customCategories.map(c => `<option value="${c}">${c}</option>`).join('');
            const bulkCat = document.getElementById('bulkCategorySelect');
            if (bulkCat) {
                const prev = bulkCat.value;
                bulkCat.innerHTML = opts;
                bulkCat.value = customCategories.includes(prev) ? prev : (customCategories[0] || 'Himnos');
            }
            const assignCat = document.getElementById('assignDestCategory');
            if (assignCat) {
                const prev = assignCat.value;
                assignCat.innerHTML = opts;
                assignCat.value = customCategories.includes(prev) ? prev : (customCategories[0] || 'Alabanza');
            }
        }

        function openAddCategoryModal() {
            if (!isAdmin) return showToast('Solo el administrador puede agregar categorías', 'info');
            editingCategoryOldName = null;
            const modal = document.getElementById('categoryCrudModal');
            const title = document.getElementById('categoryModalTitle');
            const input = document.getElementById('categoryNameInput');
            const err = document.getElementById('categoryModalError');
            if (title) title.textContent = 'Agregar categoría';
            if (input) input.value = '';
            if (err) err.textContent = '';
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => input && input.focus(), 50);
            }
            safeRefreshIcons();
        }

        function openEditCategoryModal(encodedName) {
            if (!isAdmin) return showToast('Solo el administrador puede editar categorías', 'info');
            const oldName = decodeURIComponent(encodedName);
            editingCategoryOldName = oldName;
            const modal = document.getElementById('categoryCrudModal');
            const title = document.getElementById('categoryModalTitle');
            const input = document.getElementById('categoryNameInput');
            const err = document.getElementById('categoryModalError');
            if (title) title.textContent = 'Editar categoría';
            if (input) input.value = oldName;
            if (err) err.textContent = '';
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => input && input.focus(), 50);
            }
            safeRefreshIcons();
        }

        function closeCategoryCrudModal() {
            editingCategoryOldName = null;
            const modal = document.getElementById('categoryCrudModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function confirmCategoryCrudModal() {
            if (!isAdmin) return showToast('Solo el administrador puede modificar categorías', 'info');
            const input = document.getElementById('categoryNameInput');
            const err = document.getElementById('categoryModalError');
            const newName = (input?.value || '').trim();
            if (!newName) {
                if (err) err.textContent = 'Escribe un nombre para la categoría.';
                return;
            }
            if (newName.toLowerCase() === 'todos') {
                if (err) err.textContent = '"Todos" es un filtro reservado.';
                return;
            }

            if (editingCategoryOldName) {
                const idx = customCategories.indexOf(editingCategoryOldName);
                if (idx !== -1) {
                    customCategories[idx] = newName;
                }
                songs.forEach(s => {
                    if (s.category === editingCategoryOldName) s.category = newName;
                });
                if (selectedCategory === editingCategoryOldName) selectedCategory = newName;
                syncCustomSongsStorage();
                saveCustomCategories();
                saveState();
                refreshAllCategorySelects();
                refreshAllCategorySelects(); renderCategoryChips();
                renderCatalog();
                showToast(`Categoría actualizada a "${newName}"`, 'success');
            } else {
                if (customCategories.some(c => c.toLowerCase() === newName.toLowerCase())) {
                    if (err) err.textContent = 'Esa categoría ya existe.';
                    return;
                }
                customCategories.push(newName);
                saveCustomCategories();
                refreshAllCategorySelects();
                renderCategoryChips();
                showToast(`Categoría "${newName}" agregada`, 'success');
            }
            closeCategoryCrudModal();
        }

        function deleteCategoryAdmin(encodedName) {
            if (!isAdmin) return showToast('Solo el administrador puede eliminar categorías', 'info');
            const catName = decodeURIComponent(encodedName);
            if (customCategories.length <= 1) {
                return showToast('Debe quedar al menos una categoría', 'info');
            }
            const fallback = customCategories.find(c => c !== catName) || 'Himnos';
            customCategories = customCategories.filter(c => c !== catName);
            songs.forEach(s => {
                if (s.category === catName) s.category = fallback;
            });
            if (selectedCategory === catName) selectedCategory = 'Todos';
            syncCustomSongsStorage();
            saveCustomCategories();
            saveState();
            refreshAllCategorySelects();
            renderCategoryChips();
            renderCatalog();
            showToast(`Categoría "${catName}" eliminada (coros movidos a ${fallback})`, 'success');
        }

        
        let editingSetlistId = null;

        function openEditSetlistModal(listId) {
            const list = setlists.find(l => l.id === listId);
            if (!list) return;
            editingSetlistId = listId;
            const nameInput = document.getElementById('editSetlistName');
            const descInput = document.getElementById('editSetlistDesc');
            const modal = document.getElementById('editSetlistModal');
            if (nameInput) nameInput.value = list.name || '';
            if (descInput) descInput.value = list.description || '';
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            }
        }

        function closeEditSetlistModal() {
            editingSetlistId = null;
            const modal = document.getElementById('editSetlistModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function submitEditSetlist(e) {
            e.preventDefault();
            if (!editingSetlistId) return;
            const list = setlists.find(l => l.id === editingSetlistId);
            if (!list) return;
            const name = (document.getElementById('editSetlistName')?.value || '').trim();
            const desc = (document.getElementById('editSetlistDesc')?.value || '').trim();
            if (!name) return showToast('Escribe un nombre para la lista', 'info');
            list.name = name;
            list.description = desc;
            saveState();
            renderSetlists();
            closeEditSetlistModal();
            showToast('Lista de culto actualizada', 'success');
        }

        function saveState() {
            localStorage.setItem('cda_songs', JSON.stringify(songs));
            localStorage.setItem('cda_favorites', JSON.stringify(favorites));
            localStorage.setItem('cda_setlists', JSON.stringify(setlists));
            updateBadges();
        }

        window.addEventListener('DOMContentLoaded', () => {
            const savedTheme = localStorage.getItem('cda_theme');
            if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            }
            applyRoleUI();
            updateBadges();
            renderCategoryChips();
            switchTab('catalog');

            if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            }
        });

        function handleRoleButtonClick() {
            const currentlyAdmin = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (currentlyAdmin) {
                isAdmin = false;
                sessionStorage.removeItem('cda_admin');
                sessionStorage.setItem('cda_admin', 'false');
                closeAdminPinModal();
                applyRoleUI();
                if (typeof renderCategoryChips === 'function') renderCategoryChips();
                if (activeTab === 'catalog') renderCatalog();
                if (activeTab === 'favorites') renderFavorites();
                if (activeTab === 'setlists') renderSetlists();
                if (activeTab === 'savedSongs') switchTab('catalog');
                showToast('Modo Usuario activado (sin agregar ni eliminar)', 'info');
            } else {
                openAdminPinModal();
            }
        }

        function openAdminPinModal() {
            document.getElementById('adminPinInput').value = '';
            document.getElementById('adminPinModal').classList.remove('hidden');
            setTimeout(() => document.getElementById('adminPinInput').focus(), 50);
        }

        function closeAdminPinModal() {
            document.getElementById('adminPinModal').classList.add('hidden');
        }

        function submitAdminPin(e) {
            e.preventDefault();
            const pin = document.getElementById('adminPinInput').value.trim();
            if (pin !== ADMIN_PIN) {
                showToast('PIN incorrecto', 'info');
                return;
            }
            isAdmin = true;
            sessionStorage.setItem('cda_admin', 'true');
            closeAdminPinModal();
            applyRoleUI();
            if (activeTab === 'catalog') renderCatalog();
            if (activeTab === 'setlists') renderSetlists();
            showToast('Modo Admin activado', 'success');
        }

        function applyRoleUI() {
            document.getElementById('roleSubtitleDesktop').textContent = isAdmin ? 'Modo Admin · Gestión' : 'Modo Usuario · Lectura';
            document.getElementById('roleLabelDesktop').textContent = isAdmin ? 'Salir de Admin' : 'Modo Admin';
            document.getElementById('roleBadgeDesktop').textContent = isAdmin ? 'Admin' : 'Usuario';
            document.getElementById('roleBadgeDesktop').className = isAdmin
                ? 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300'
                : 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
            document.getElementById('roleBadgeMobile').textContent = isAdmin ? 'Modo Admin' : 'Modo Usuario';

            setLucideIcon('roleIconDesktop', isAdmin ? 'unlock' : 'lock', 'w-4 h-4 text-slate-500 dark:text-slate-400');
            setLucideIcon('roleIconMobile', isAdmin ? 'unlock' : 'lock', 'w-5 h-5');

            document.getElementById('adminAddSongBtnDesktop').classList.toggle('hidden', false);
            document.getElementById('adminAddSongBtnMobile').classList.toggle('hidden', false);
            safeRefreshIcons();
        }

        function toggleDarkMode() {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('cda_theme', isDark ? 'dark' : 'light');
        }

        function switchTab(tab) {
            if (tab !== 'detail') previousTab = tab;
            activeTab = tab;

            ['catalog', 'favorites', 'setlists', 'detail', 'savedSongs'].forEach(v => {
                document.getElementById(`view-${v}`).classList.toggle('hidden', v !== tab);
            });

            document.querySelectorAll('.nav-btn').forEach(btn => {
                const isActive = btn.dataset.tab === tab;
                btn.className = isActive
                    ? 'nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-gold-400'
                    : 'nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800';
            });

            document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
                const isActive = btn.dataset.tab === tab;
                btn.className = isActive
                    ? 'mobile-nav-btn relative flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors text-brand-700 dark:text-gold-400'
                    : 'mobile-nav-btn relative flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-medium transition-colors text-slate-500 dark:text-slate-400';
            });

            if (tab === 'catalog') renderCatalog();
            if (tab === 'favorites') renderFavorites();
            if (tab === 'setlists') renderSetlists();

            window.scrollTo({ top: 0, behavior: 'smooth' });
            safeRefreshIcons();
        }

        function goBackFromDetail() {
            switchTab(previousTab || 'catalog');
        }

        function updateBadges() {
            const favCount = favorites.length;
            document.getElementById('favCountBadgeDesktop').textContent = favCount;
            const mobileFavBadge = document.getElementById('favCountBadgeMobile');
            mobileFavBadge.textContent = favCount;
            mobileFavBadge.classList.toggle('hidden', favCount === 0);
            document.getElementById('setlistCountBadgeDesktop').textContent = setlists.length;
        }

        function renderCategoryChips() {
            const container = document.getElementById('categoryChips');
            if (!container) return;

            const chipsHtml = CATEGORIES.map(cat => {
                const active = cat === selectedCategory;
                const isCustomCat = cat !== 'Todos';
                const adminActions = (isAdmin && isCustomCat) ? `
                    <span class="inline-flex items-center gap-0.5 ml-1.5 pl-1.5 border-l ${active ? 'border-white/30 dark:border-slate-950/30' : 'border-slate-200 dark:border-slate-700'}" onclick="event.stopPropagation()">
                        <button type="button" onclick="openEditCategoryModal('${encodeURIComponent(cat)}')" class="p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15" title="Editar categoría">
                            <i data-lucide="pencil" class="w-3 h-3"></i>
                        </button>
                        <button type="button" onclick="deleteCategoryAdmin('${encodeURIComponent(cat)}')" class="p-0.5 rounded hover:bg-rose-500/20 text-rose-500 dark:text-rose-300" title="Eliminar categoría">
                            <i data-lucide="trash-2" class="w-3 h-3"></i>
                        </button>
                    </span>
                ` : '';

                return `
                    <div class="shrink-0 inline-flex items-center rounded-full text-sm font-medium transition-all border ${
                        active
                            ? 'bg-brand-700 text-white border-brand-700 dark:bg-gold-500 dark:text-slate-950 dark:border-gold-500 shadow-sm'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-slate-600'
                    }">
                        <button type="button" onclick="selectCategory('${cat.replace(/'/g, "\\'")}')" class="px-4 py-2 rounded-full">
                            ${cat}
                        </button>
                        ${adminActions}
                    </div>
                `;
            }).join('');

            const addBtnHtml = isAdmin ? `
                <button type="button" onclick="openAddCategoryModal()" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold border border-dashed border-brand-400 dark:border-gold-500/60 text-brand-700 dark:text-gold-300 bg-brand-50/60 dark:bg-slate-900 hover:bg-brand-100 dark:hover:bg-slate-800 transition-all" title="Agregar categoría (Solo Admin)">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                    <span>Agregar</span>
                </button>
            ` : '';

            container.innerHTML = chipsHtml + addBtnHtml;
            safeRefreshIcons();
        }

        function selectCategory(cat) {
            selectedCategory = cat;
            renderCategoryChips();
            renderCatalog();
        }

        function handleSearch(val) {
            searchQuery = val.trim().toLowerCase();
            document.getElementById('clearSearchBtn').classList.toggle('hidden', !searchQuery);
            renderCatalog();
        }

        function clearSearch() {
            document.getElementById('searchInput').value = '';
            handleSearch('');
        }

        function resetFilters() {
            selectedCategory = 'Todos';
            clearSearch();
            renderCategoryChips();
            renderCatalog();
        }

        function normalizeSearchText(str) {
            return (str || '')
                .toString()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/\s+/g, ' ')
                .trim();
        }

        function parseSongNumberAndName(title) {
            const raw = (title || '').toString().trim();
            const match = raw.match(/^(\d+)[\s.\-–—:]+(.*)$/);
            if (match) {
                return {
                    number: String(parseInt(match[1], 10)),
                    numberRaw: match[1],
                    name: match[2].trim()
                };
            }
            return { number: '', numberRaw: '', name: raw };
        }

        function getFilteredSongs() {
            const rawQuery = (searchQuery || '').toString().trim();
            const normQuery = normalizeSearchText(rawQuery);
            const isNumericQuery = /^\d+$/.test(rawQuery.replace(/^#/, ''));
            const cleanNumQuery = rawQuery.replace(/^#/, '').replace(/^0+/, '') || '0';

            return songs.filter(song => {
                const matchCategory = selectedCategory === 'Todos' || song.category === selectedCategory;
                if (!matchCategory) return false;
                if (!normQuery) return true;

                const titleNorm = normalizeSearchText(song.title);
                const parsed = parseSongNumberAndName(song.title);
                const nameNorm = normalizeSearchText(parsed.name);
                const songNumClean = (parsed.number || (song.pageNumber ? String(song.pageNumber) : '')).replace(/^0+/, '');

                if (isNumericQuery) {
                    const exactNumMatch = songNumClean === cleanNumQuery || parsed.numberRaw === rawQuery.replace(/^#/, '');
                    const prefixTitleNum = new RegExp(`^0*${cleanNumQuery}(\s|$|[.\-–—:])`).test(titleNorm);
                    if (exactNumMatch || prefixTitleNum) return true;
                }

                // Búsqueda por tokens (permite buscar "2 celebremos" o "celebremos gloria" en cualquier orden)
                const tokens = normQuery.split(' ').filter(Boolean);
                const inTitleTokens = tokens.every(t => {
                    if (/^\d+$/.test(t)) {
                        const tClean = t.replace(/^0+/, '') || '0';
                        return songNumClean === tClean || new RegExp(`(^|\s)0*${tClean}(\s|$|[.\-–—:])`).test(titleNorm);
                    }
                    return titleNorm.includes(t) || nameNorm.includes(t);
                });

                if (inTitleTokens) return true;

                const inCategory = normalizeSearchText(song.category).includes(normQuery);
                const inLyrics = song.sections.some(sec =>
                    sec.lines.some(line => normalizeSearchText(line.replace(/\[.*?\]/g, '')).includes(normQuery))
                );
                return inCategory || inLyrics;
            });
        }

        function renderSongCard(song) {
            const isFav = favorites.includes(song.id);
            const previewLine = (song.sections[0]?.lines[0] || '').replace(/\[.*?\]/g, '');
            return `
                <article class="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-brand-300 dark:hover:border-gold-500/50 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer" onclick="openSongDetail('${song.id}')">
                    <div>
                        <div class="flex items-start justify-between gap-2 mb-3">
                            <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-200">${song.category}</span>
                            <div class="flex items-center gap-1">
                                
                                    ${isAdmin ? `
                                    <button onclick="event.stopPropagation(); openEditSongById('${song.id}')" class="cda-btn-action p-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-400/30" title="Editar coro">
                                        <i data-lucide="pencil" class="w-4 h-4"></i>
                                    </button>
                                    <button onclick="event.stopPropagation(); deleteSongById('${song.id}')" class="cda-btn-action p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-400/30" title="Eliminar coro">
                                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                                    </button>
                                    ` : ''}
                                <button
                                    onclick="event.stopPropagation(); toggleFavorite('${song.id}')"
                                    class="p-1.5 -mr-1.5 -mt-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                    aria-label="Marcar como favorito"
                                >
                                    <i data-lucide="heart" class="w-5 h-5 ${isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-400 group-hover:text-rose-400'}"></i>
                                </button>
                                    <button onclick="event.stopPropagation(); openAssignDestModal('${song.id}')" class="cda-btn-action p-1.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-700 dark:text-gold-300 border border-brand-400/30" title="Agregar a categoría o lista de culto">
                                        <i data-lucide="folder-plus" class="w-4 h-4"></i>
                                    </button>
                            </div>
                        </div>
                        <h3 class="font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-gold-400 transition-colors leading-snug mb-1.5">${song.title}</h3>
                        <p class="text-sm text-slate-500 dark:text-slate-400 line-clamp-1 italic">"${previewLine}..."</p>
                    </div>
                    <div class="flex items-center justify-between mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                        <span class="inline-flex items-center gap-1.5 font-mono font-bold text-brand-700 dark:text-gold-400 bg-brand-50/70 dark:bg-gold-500/10 px-2.5 py-1 rounded-lg">
                            <i data-lucide="music-2" class="w-3.5 h-3.5"></i>
                            Tono: ${song.key}
                        </span>
                        <span class="text-slate-400 dark:text-slate-500 font-medium">${song.tempo}</span>
                    
                            <div class="mt-2 flex items-center gap-1.5" onclick="event.stopPropagation()">
                                <select ${isAdmin ? '' : 'style="display:none"'} onchange="assignSongCategory('${song.id}', this.value)" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-700 dark:text-slate-200" title="Asignar categoría">
                                    ${['Alabanza','Adoración','Júbilo','Avivamiento','Himnos'].map(c => `<option value="${c}" ${song.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                                </select>
                                <select onchange="if(this.value){ addSongToSetlistById(this.value, '${song.id}'); this.value=''; }" class="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-700 dark:text-slate-200" title="Agregar a lista de culto">
                                    <option value="">+ Lista de culto</option>
                                    ${setlists.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}
                                </select>
                            </div></div>
                </article>
            `;
        }

        function renderCatalog() {
            const filtered = getFilteredSongs();
            const grid = document.getElementById('catalogGrid');
            const empty = document.getElementById('catalogEmptyState');
            document.getElementById('songCountLabel').textContent = `${filtered.length} ${filtered.length === 1 ? 'coro disponible' : 'coros disponibles'}`;

            if (filtered.length === 0) {
                grid.innerHTML = '';
                empty.classList.remove('hidden');
            } else {
                empty.classList.add('hidden');
                grid.innerHTML = filtered.map(renderSongCard).join('');
            }
            safeRefreshIcons();
        }

        function toggleFavorite(songId) {
            const idx = favorites.indexOf(songId);
            if (idx > -1) {
                favorites.splice(idx, 1);
                showToast('Quitado de favoritos', 'info');
            } else {
                favorites.push(songId);
                showToast('Agregado a favoritos', 'success');
            }
            saveState();
            if (activeTab === 'catalog') renderCatalog();
            if (activeTab === 'favorites') renderFavorites();
            if (activeTab === 'detail' && currentSongId === songId) updateDetailFavBtn();
        }

        function toggleCurrentSongFavorite() {
            if (currentSongId) toggleFavorite(currentSongId);
        }

        function renderFavorites() {
            const favSongs = songs.filter(s => favorites.includes(s.id));
            const grid = document.getElementById('favoritesGrid');
            const empty = document.getElementById('favoritesEmptyState');
            if (favSongs.length === 0) {
                grid.innerHTML = '';
                empty.classList.remove('hidden');
            } else {
                empty.classList.add('hidden');
                grid.innerHTML = favSongs.map(renderSongCard).join('');
            }
            safeRefreshIcons();
        }

        function transposeChord(chord, steps) {
            if (!chord || steps === 0) return chord;
            return chord.split('/').map(part => {
                const match = part.match(/^([A-G][#b]?)(.*)$/);
                if (!match) return part;
                let root = match[1];
                const suffix = match[2];
                if (FLAT_TO_SHARP[root]) root = FLAT_TO_SHARP[root];
                const idx = NOTES_SHARP.indexOf(root);
                if (idx === -1) return part;
                const newIdx = (idx + steps + 120) % 12;
                return NOTES_SHARP[newIdx] + suffix;
            }).join('/');
        }

        function parseChordLine(rawLine, steps, showChordsFlag) {
            const regex = /\[([^\]]+)\]/g;
            let result = '';
            let lastIndex = 0;
            let match;
            let currentChord = '';

            while ((match = regex.exec(rawLine)) !== null) {
                const textSegment = rawLine.slice(lastIndex, match.index);
                if (textSegment || currentChord) {
                    const chordDisplay = showChordsFlag ? transposeChord(currentChord, steps) : '';
                    result += `<span class="chord-pair">${showChordsFlag ? `<span class="chord-label text-brand-600 dark:text-gold-400">${chordDisplay || '&nbsp;'}</span>` : ''}<span class="lyrics-text">${textSegment || '&nbsp;'}</span></span>`;
                }
                currentChord = match[1];
                lastIndex = regex.lastIndex;
            }

            const remaining = rawLine.slice(lastIndex);
            if (remaining || currentChord) {
                const chordDisplay = showChordsFlag ? transposeChord(currentChord, steps) : '';
                result += `<span class="chord-pair">${showChordsFlag ? `<span class="chord-label text-brand-600 dark:text-gold-400">${chordDisplay || '&nbsp;'}</span>` : ''}<span class="lyrics-text">${remaining || '&nbsp;'}</span></span>`;
            }

            return `<div class="chord-line">${result}</div>`;
        }

        function openSongDetail(songId) {
            const song = songs.find(s => s.id === songId);
            if (!song) return;
            currentSongId = songId;
            transposeSteps = 0;

            document.getElementById('detailTitle').textContent = song.title;
            document.getElementById('detailCategory').textContent = song.category;
            document.getElementById('detailTempo').innerHTML = `<i data-lucide="activity" class="w-3 h-3"></i><span>${song.tempo}</span>`;
            document.getElementById('detailOriginalKey').textContent = song.key;

            updateDetailFavBtn();
            renderSongLyrics();
            switchTab('detail');
        }

        function updateDetailFavBtn() {
            const btn = document.getElementById('detailFavBtn');
            const isFav = favorites.includes(currentSongId);
            btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 ${isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-500'}"></i>`;
            safeRefreshIcons();
        }

        function renderSongLyrics() {
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;

            document.getElementById('currentKeyBadge').textContent = transposeChord(song.key, transposeSteps);
            const container = document.getElementById('detailLyricsContainer');
            container.style.fontSize = `${readerFontSize}px`;
            document.getElementById('fontSizeLabel').textContent = readerFontSize;

            container.innerHTML = song.sections.map(sec => `
                <div>
                    <h4 class="text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400 mb-3 pb-1 border-b border-slate-100 dark:border-slate-800 inline-block">${sec.label}</h4>
                    <div class="space-y-1">
                        ${sec.lines.map(line => parseChordLine(line, transposeSteps, showChords)).join('')}
                    </div>
                </div>
            `).join('');
        }

        function toggleChords() {
            showChords = !showChords;
            const btn = document.getElementById('toggleChordsBtn');
            const label = document.getElementById('toggleChordsLabel');
            label.textContent = showChords ? 'Acordes: SÍ' : 'Acordes: NO';
            btn.className = showChords
                ? 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-medium border transition-all bg-brand-700 text-white border-brand-700 dark:bg-gold-500 dark:text-slate-950 dark:border-gold-500'
                : 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-medium border transition-all bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';
            renderSongLyrics();
        }

        function transpose(delta) {
            transposeSteps += delta;
            renderSongLyrics();
        }

        function changeFontSize(delta) {
            readerFontSize = Math.min(34, Math.max(14, readerFontSize + delta));
            renderSongLyrics();
        }

        function openPresentationMode() {
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;
            document.getElementById('presTitle').textContent = song.title;
            document.getElementById('presMeta').textContent = `${song.category} · Tono: ${transposeChord(song.key, transposeSteps)}`;
            renderPresentationContent(song);
            document.getElementById('presentationModal').classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
        }

        function renderPresentationContent(song) {
            const container = document.getElementById('presContent');
            container.style.fontSize = `${presFontSize}px`;
            container.innerHTML = song.sections.map(sec => `
                <div>
                    <div class="text-sm font-bold uppercase tracking-[0.2em] text-gold-400/80 mb-3">${sec.label}</div>
                    <div class="space-y-2 leading-snug font-medium text-white">
                        ${sec.lines.map(line => `<p>${line.replace(/\[.*?\]/g, '')}</p>`).join('')}
                    </div>
                </div>
            `).join('');
        }

        function changePresFontSize(delta) {
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;
            presFontSize = Math.min(56, Math.max(20, presFontSize + delta));
            renderPresentationContent(song);
        }

        function closePresentationMode() {
            document.getElementById('presentationModal').classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }

        function renderSetlists() {
            const container = document.getElementById('setlistsContainer');
            const empty = document.getElementById('setlistsEmptyState');

            if (setlists.length === 0) {
                container.innerHTML = '';
                empty.classList.remove('hidden');
                return;
            }
            empty.classList.add('hidden');

            container.innerHTML = setlists.map(list => {
                const itemsHtml = list.songIds.length === 0
                    ? `<p class="text-sm text-slate-400 italic py-4 text-center">No hay coros en esta lista todavía.</p>`
                    : list.songIds.map((sid, idx) => {
                        const song = songs.find(s => s.id === sid);
                        if (!song) return '';
                        const removeBtnHtml = `<button onclick=\"removeSongFromSetlist('${list.id}', '${song.id}')\" class=\"p-1 rounded-lg text-slate-400 hover:text-rose-500\" title=\"Quitar\"><i data-lucide=\"trash-2\" class=\"w-4 h-4\"></i></button>`;
                        return `
                            <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <button onclick="openSongDetail('${song.id}')" class="flex-1 flex items-center gap-3 text-left min-w-0">
                                    <span class="w-6 h-6 rounded-lg bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-gold-400 text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
                                    <div class="min-w-0">
                                        <p class="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">${song.title}</p>
                                        <p class="text-xs text-slate-500 dark:text-slate-400">${song.category} · Tono ${song.key}</p>
                                    </div>
                                </button>
                                <div class="flex items-center gap-1 shrink-0">
                                    <button onclick="moveSongInSetlist('${list.id}', ${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30" title="Subir">
                                        <i data-lucide="chevron-up" class="w-4 h-4"></i>
                                    </button>
                                    <button onclick="moveSongInSetlist('${list.id}', ${idx}, 1)" ${idx === list.songIds.length - 1 ? 'disabled' : ''} class="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30" title="Bajar">
                                        <i data-lucide="chevron-down" class="w-4 h-4"></i>
                                    </button>
                                    ${removeBtnHtml}
                                </div>
                            </div>
                        `;
                    }).join('');

                const deleteListBtnHtml = `<button onclick=\"openEditSetlistModal('${list.id}')\" class=\"p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10\" title=\"Editar lista\"><i data-lucide=\"pencil\" class=\"w-4 h-4\"></i></button> <button onclick=\"deleteSetlist('${list.id}')\" class=\"p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10\" title=\"Eliminar lista\"><i data-lucide=\"trash\" class=\"w-4 h-4\"></i></button>`;

                return `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col">
                        <div class="flex items-start justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                            <div>
                                <h3 class="font-bold text-lg text-brand-900 dark:text-white">${list.name}</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">${list.description || 'Lista de servicio'} · ${list.songIds.length} coros</p>
                            </div>
                            ${deleteListBtnHtml}
                        </div>
                        <div class="space-y-2 flex-1">${itemsHtml}</div>
                    </div>
                `;
            }).join('');

            safeRefreshIcons();
        }

        function openCreateSetlistModal() {
            document.getElementById('createSetlistModal').classList.remove('hidden');
        }

        function closeCreateSetlistModal() {
            document.getElementById('createSetlistModal').classList.add('hidden');
            document.getElementById('newSetlistName').value = '';
            document.getElementById('newSetlistDesc').value = '';
        }

        function submitNewSetlist(e) {
            e.preventDefault();
            const name = document.getElementById('newSetlistName').value.trim();
            const desc = document.getElementById('newSetlistDesc').value.trim();
            if (!name) return;
            setlists.unshift({ id: 'list-' + Date.now(), name, description: desc || 'Lista personalizada', songIds: [] });
            saveState();
            closeCreateSetlistModal();
            renderSetlists();
            showToast(`Lista "${name}" creada`, 'success');
        }

        function deleteSetlist(listId) {
            // Permitido para usuario y administrador en Listas de Culto
            setlists = setlists.filter(l => l.id !== listId);
            saveState();
            renderSetlists();
            showToast('Lista eliminada', 'info');
        }

        function moveSongInSetlist(listId, index, direction) {
            const list = setlists.find(l => l.id === listId);
            if (!list) return;
            const newIdx = index + direction;
            if (newIdx < 0 || newIdx >= list.songIds.length) return;
            const temp = list.songIds[index];
            list.songIds[index] = list.songIds[newIdx];
            list.songIds[newIdx] = temp;
            saveState();
            renderSetlists();
        }

        function removeSongFromSetlist(listId, songId) {
            // Permitido para usuario y administrador en Listas de Culto
            const list = setlists.find(l => l.id === listId);
            if (!list) return;
            list.songIds = list.songIds.filter(id => id !== songId);
            saveState();
            renderSetlists();
            showToast('Coro quitado de la lista', 'info');
        }

        function openAddToSetlistModal(songId) {
            songToAssignSetlist = songId;
            const container = document.getElementById('addToSetlistOptions');
            if (setlists.length === 0) {
                container.innerHTML = `<p class="text-sm text-slate-500 text-center py-4">Primero crea una lista en la pestaña "Listas de Culto".</p>`;
            } else {
                container.innerHTML = setlists.map(list => {
                    const included = list.songIds.includes(songId);
                    return `
                        <button onclick="toggleSongInSetlist('${list.id}')" class="w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                            included
                                ? 'bg-brand-50 dark:bg-brand-500/20 border-brand-300 dark:border-gold-500/50 text-brand-800 dark:text-gold-300'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-300'
                        }">
                            <span class="font-medium text-sm">${list.name}</span>
                            <i data-lucide="${included ? 'check-circle-2' : 'circle'}" class="w-5 h-5 ${included ? 'text-brand-600 dark:text-gold-400' : 'text-slate-400'}"></i>
                        </button>
                    `;
                }).join('');
            }
            document.getElementById('addToSetlistModal').classList.remove('hidden');
            safeRefreshIcons();
        }

        function toggleSongInSetlist(listId) {
            const list = setlists.find(l => l.id === listId);
            if (!list || !songToAssignSetlist) return;
            const idx = list.songIds.indexOf(songToAssignSetlist);
            if (idx > -1) {
                // Permitido para usuario y administrador en Listas de Culto
                list.songIds.splice(idx, 1);
                showToast(`Quitado de "${list.name}"`, 'info');
            } else {
                list.songIds.push(songToAssignSetlist);
                showToast(`Agregado a "${list.name}"`, 'success');
            }
            saveState();
            openAddToSetlistModal(songToAssignSetlist);
        }

        function closeAddToSetlistModal() {
            document.getElementById('addToSetlistModal').classList.add('hidden');
        }

        function openAddSongModal() {
            // Permitido en Lista de Coros
            document.getElementById('addSongModal').classList.remove('hidden');
        }

        function closeAddSongModal() {
            document.getElementById('addSongModal').classList.add('hidden');
            document.getElementById('addSongForm').reset();
        }

        function submitNewSong(e) {
            e.preventDefault();
            // Permitido en Lista de Coros

            const title = document.getElementById('newSongTitle').value.trim();
            const category = document.getElementById('newSongCategory').value;
            const key = document.getElementById('newSongKey').value;
            const tempo = document.getElementById('newSongTempo').value.trim() || '100 BPM';
            const rawLyrics = document.getElementById('newSongLyrics').value.trim();

            if (!title || !rawLyrics) return;

            const blocks = rawLyrics.split(/\n\s*\n/);
            const sections = blocks.map((block, i) => {
                const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
                let label = `Parte ${i + 1}`;
                if (lines.length > 1 && /^(estrofa|coro|puente|verso|pre-coro)/i.test(lines[0])) {
                    label = lines.shift();
                }
                return { label, lines };
            });

            songs.unshift({ id: 'song-' + Date.now(), title, category, key, tempo, sections });
            saveState();
            closeAddSongModal();
            switchTab('catalog');
            showToast(`"${title}" guardado en el catálogo`, 'success');
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg transition-all transform translate-y-0 ${
                type === 'success'
                    ? 'bg-brand-900 text-white dark:bg-gold-500 dark:text-slate-950'
                    : 'bg-slate-800 text-white dark:bg-slate-700'
            }`;
            toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-4 h-4 shrink-0"></i><span>${message}</span>`;
            container.appendChild(toast);
            safeRefreshIcons();
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(-8px)';
                setTimeout(() => toast.remove(), 250);
            }, 2600);
        }
    

        let customSongs = [];
        try { customSongs = JSON.parse(localStorage.getItem('cda_custom_songs')) || []; } catch (e) { customSongs = []; }
        let editingSongId = null;

        function syncCustomSongsStorage() {
            customSongs = songs.filter(s => s.isCustom);
            localStorage.setItem('cda_custom_songs', JSON.stringify(customSongs));
        }

        (function mergeCustomOnBoot() {
            if (Array.isArray(customSongs) && customSongs.length > 0) {
                const existingIds = new Set(songs.map(s => s.id));
                customSongs.forEach(cs => {
                    if (!existingIds.has(cs.id)) songs.unshift(cs);
                });
            }
        })();

        function updateDetailAdminButtons() {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            const delAllBtn = document.getElementById('adminDeleteAllSongsBtn');
            if (delAllBtn) {
                delAllBtn.classList.toggle('hidden', !adminFlag);
                delAllBtn.classList.toggle('flex', adminFlag);
            }
            const editBtn = document.getElementById('adminEditSongBtn');
            const delBtn = document.getElementById('adminDeleteSongBtn');
            const show = Boolean(adminFlag && currentSongId);
            if (editBtn) {
                editBtn.classList.toggle('hidden', !show);
                editBtn.style.display = show ? 'inline-flex' : 'none';
            }
            if (delBtn) {
                delBtn.classList.toggle('hidden', !show);
                delBtn.style.display = show ? 'inline-flex' : 'none';
            }
        }

        const _origApplyRoleUI_v4 = typeof applyRoleUI === 'function' ? applyRoleUI : null;
        applyRoleUI = function() {
            if (_origApplyRoleUI_v4) _origApplyRoleUI_v4();
            const bulkBtn = document.getElementById('adminBulkBtnDesktop');
            if (bulkBtn) bulkBtn.classList.toggle('hidden', !isAdmin);
            const navDesk = document.getElementById('adminSavedSongsNavDesktop');
            const navMob = document.getElementById('adminSavedSongsNavMobile');
            if (navDesk) {
                navDesk.classList.toggle('hidden', !isAdmin);
                navDesk.style.display = isAdmin ? '' : 'none';
            }
            if (navMob) {
                navMob.classList.toggle('hidden', !isAdmin);
                navMob.style.display = isAdmin ? '' : 'none';
            }
            if (!isAdmin && typeof activeTab !== 'undefined' && activeTab === 'savedSongs') {
                switchTab('catalog');
            }
            updateDetailAdminButtons();
        };

        const _origOpenSongDetail_v4 = typeof openSongDetail === 'function' ? openSongDetail : null;
        openSongDetail = function(songId) {
            if (_origOpenSongDetail_v4) _origOpenSongDetail_v4(songId);
            updateDetailAdminButtons();
        };

        function sectionsToText(sections) {
            return (sections || []).map(sec => [sec.label, ...(sec.lines || [])].join('\n')).join('\n\n');
        }

        function textToSections(rawLyrics) {
            const blocks = rawLyrics.split(/\n\s*\n/);
            return blocks.map((block, i) => {
                const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
                let label = `Parte ${i + 1}`;
                if (lines.length > 1 && /^(estrofa|coro|puente|verso|pre-coro)/i.test(lines[0])) {
                    label = lines.shift();
                }
                return { label, lines };
            });
        }

        submitNewSong = function(e) {
            e.preventDefault();
            // Permitido en Lista de Coros
            const title = document.getElementById('newSongTitle').value.trim();
            const category = document.getElementById('newSongCategory').value;
            const key = document.getElementById('newSongKey').value;
            const tempo = document.getElementById('newSongTempo').value.trim() || '100 BPM';
            const rawLyrics = document.getElementById('newSongLyrics').value.trim();
            if (!title || !rawLyrics) return;

            const newSong = {
                id: 'song-' + Date.now(),
                title, category, key, tempo,
                isCustom: true,
                sections: textToSections(rawLyrics)
            };
            songs.unshift(newSong);
            syncCustomSongsStorage();
            saveState();
            closeAddSongModal();
            switchTab('catalog');
            showToast(`"${title}" guardado y sincronizado con coros-guardados.html`, 'success');
        };

        function openEditSongById(songId) {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (!adminFlag) {
                showToast('Solo el administrador puede editar coros', 'info');
                openAdminPinModal();
                return;
            }
            // Permitido en Lista de Coros
            currentSongId = songId;
            openEditSongModal();
        }

        function deleteSongById(songId) {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (!adminFlag) {
                showToast('Solo el administrador puede eliminar coros', 'info');
                openAdminPinModal();
                return;
            }
            // Permitido en Lista de Coros
            currentSongId = songId;
            deleteCurrentSong();
        }

        function openEditSongModal() {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (!adminFlag) {
                showToast('Solo el administrador puede editar coros', 'info');
                openAdminPinModal();
                return;
            }
            // Permitido en Lista de Coros
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;
            editingSongId = song.id;
            document.getElementById('editSongTitle').value = song.title;
            document.getElementById('editSongCategory').value = song.category || 'Alabanza';
            document.getElementById('editSongKey').value = song.key || 'G';
            document.getElementById('editSongTempo').value = song.tempo || '100 BPM';
            document.getElementById('editSongLyrics').value = sectionsToText(song.sections);
            document.getElementById('editSongModal').classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
        }

        function closeEditSongModal() {
            document.getElementById('editSongModal').classList.add('hidden');
            editingSongId = null;
        }

        function submitEditSong(e) {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (!adminFlag || !editingSongId) return;
            e.preventDefault();
            if (!editingSongId) return;
            const idx = songs.findIndex(s => s.id === editingSongId);
            if (idx === -1) return;

            songs[idx] = {
                ...songs[idx],
                title: document.getElementById('editSongTitle').value.trim(),
                category: document.getElementById('editSongCategory').value,
                key: document.getElementById('editSongKey').value.trim() || 'G',
                tempo: document.getElementById('editSongTempo').value.trim() || '100 BPM',
                isCustom: true,
                sections: textToSections(document.getElementById('editSongLyrics').value.trim())
            };
            syncCustomSongsStorage();
            saveState();
            closeEditSongModal();
            openSongDetail(songs[idx].id);
            showToast('Coro actualizado', 'success');
        }

        function deleteCurrentSong() {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';
            if (!adminFlag) {
                showToast('Solo el administrador puede eliminar coros', 'info');
                openAdminPinModal();
                return;
            }
            // Permitido en Lista de Coros
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;
            if (!confirm(`¿Eliminar "${song.title}" del catálogo?`)) return;

            songs = songs.filter(s => s.id !== currentSongId);
            favorites = favorites.filter(id => id !== currentSongId);
            setlists.forEach(l => { l.songIds = l.songIds.filter(id => id !== currentSongId); });
            currentSongId = null;
            updateDetailAdminButtons();
            syncCustomSongsStorage();
            saveState();
            switchTab('catalog');
            showToast('Coro eliminado', 'info');
        }

        function openBulkImportModal() {
            const sel = document.getElementById('bulkSetlistSelect');
            if (sel && Array.isArray(setlists)) {
                sel.innerHTML = '<option value="">— No agregar a lista —</option>' +
                    setlists.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
            }
            if (!isAdmin) return openAdminPinModal();
            document.getElementById('bulkImportModal').classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
        }

        function closeBulkImportModal() {
            document.getElementById('bulkImportModal').classList.add('hidden');
        }

        async function extractDocxText(file) {
            const buf = await file.arrayBuffer();
            const zip = await JSZip.loadAsync(buf);
            const xmlFile = zip.file('word/document.xml');
            if (!xmlFile) return '';
            const xmlText = await xmlFile.async('string');
            const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
            const paragraphs = Array.from(doc.getElementsByTagName('w:p'));
            return paragraphs.map(p => Array.from(p.getElementsByTagName('w:t')).map(t => t.textContent).join('')).join('\n').trim();
        }

        async function extractPdfPages(file) {
            if (!window.pdfjsLib) {
                throw new Error('PDF.js no está cargado (verifica conexión o recurso local).');
            }
            if (pdfjsLib.GlobalWorkerOptions) {
                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            }
            const buf = await file.arrayBuffer();
            const loadingTask = pdfjsLib.getDocument({ data: buf });
            const pdf = await loadingTask.promise;
            const pages = [];

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const content = await page.getTextContent();
                const items = content.items || [];

                // Reconstruir líneas respetando coordenadas Y para evitar que el texto se mezcle
                const linesMap = new Map();
                for (const it of items) {
                    const str = (it.str || '').trim();
                    if (!str) continue;
                    const y = it.transform ? Math.round(it.transform[5] / 4) * 4 : 0;
                    const x = it.transform ? it.transform[4] : 0;
                    if (!linesMap.has(y)) linesMap.set(y, []);
                    linesMap.get(y).push({ x, str });
                }

                const sortedYs = Array.from(linesMap.keys()).sort((a, b) => b - a);
                const lines = sortedYs.map(y => {
                    const row = linesMap.get(y).sort((a, b) => a.x - b.x);
                    return row.map(r => r.str).join(' ').replace(/\s+/g, ' ').trim();
                }).filter(Boolean);

                const rawPageText = lines.join('\n').trim();
                if (!rawPageText) continue;

                // Detectar título y número de himnario si existen en la página
                let title = `Coro ${pageNum}`;
                let hymnalRef = '';
                const filteredLines = [];

                for (const line of lines) {
                    if (/^Celebremos Su Gloria$/i.test(line) || /^\d{1,3}$/.test(line)) {
                        continue;
                    }
                    const himnMatch = line.match(/Himnario\s*n\.º\s*(\d+)/i);
                    if (himnMatch) {
                        hymnalRef = himnMatch[1];
                        continue;
                    }
                    filteredLines.push(line);
                }

                let songNumber = hymnalRef ? String(parseInt(hymnalRef, 10)) : String(pageNum);
                let rawTitle = `CORO ${songNumber}`;
                if (filteredLines.length > 0) {
                    const firstLine = filteredLines[0];
                    const numTitleMatch = firstLine.match(/^(\d+)\s+(.+)$/);
                    if (numTitleMatch) {
                        if (!hymnalRef) songNumber = numTitleMatch[1];
                        rawTitle = numTitleMatch[2].trim().toUpperCase();
                        filteredLines.shift();
                    } else if (firstLine.length <= 80 && filteredLines.length > 1) {
                        rawTitle = firstLine.trim().toUpperCase();
                        filteredLines.shift();
                    }
                }
                title = `${songNumber}   ${rawTitle}`;

                const cleanedText = filteredLines.join('\n').trim() || rawPageText;
                pages.push({
                    pageNum,
                    title,
                    hymnalRef,
                    text: cleanedText
                });
            }

            return pages;
        }

        function pageTextToSections(rawText, hymnalRef) {
            const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
            const sections = [];
            let current = { label: 'Estrofa 1', lines: [] };
            let stanzaCount = 1;

            for (const line of lines) {
                if (/^C\s*O\s*R\s*O$/i.test(line) || /^CORO$/i.test(line)) {
                    if (current.lines.length) sections.push(current);
                    current = { label: 'Coro', lines: [] };
                    continue;
                }
                const numVerse = line.match(/^(\d+)\.\s*(.+)$/);
                if (numVerse) {
                    if (current.lines.length) sections.push(current);
                    current = { label: `Estrofa ${numVerse[1]}`, lines: [numVerse[2].trim()] };
                    continue;
                }
                current.lines.push(line);
            }
            if (current.lines.length) sections.push(current);

            if (!sections.length) {
                return [{ label: hymnalRef || 'Letra', lines: lines.length ? lines : [rawText] }];
            }
            return sections.map((sec, idx) => {
                if (!sec.label && idx === 0) sec.label = `Estrofa ${stanzaCount}`;
                return sec;
            });
        }

        async function processBulkFiles() {
            if (!isAdmin) return showToast('Solo el administrador puede importar', 'info');
            const input = document.getElementById('bulkFilesInput');
            const status = document.getElementById('bulkStatusBox');
            const files = Array.from(input.files || []);
            if (!files.length) {
                status.textContent = 'Selecciona un archivo PDF para importar.';
                return;
            }
            let added = 0;
            const logs = [];

            for (const file of files) {
                const name = file.name.toLowerCase();
                try {
                    if (!name.endsWith('.pdf') && file.type !== 'application/pdf') {
                        logs.push(`! ${file.name}: solo se permite importar archivos PDF.`);
                        continue;
                    }
                    status.textContent = `Leyendo ${file.name} (1 coro por hoja)...`;
                    const pages = await extractPdfPages(file);
                    if (!pages.length) {
                        logs.push(`! ${file.name}: sin texto extraíble en sus páginas.`);
                        continue;
                    }

                    const chosenCat = document.getElementById('bulkCategorySelect')?.value || 'Himnos';
                    const chosenListId = document.getElementById('bulkSetlistSelect')?.value || '';
                    const saveHtmlTab = document.getElementById('bulkSaveToHtmlTab')?.checked !== false;

                    // Insertar en orden para conservar la numeración original
                    const newSongs = pages.map((p, i) => ({
                        id: 'song-' + Date.now() + '-' + p.pageNum + '-' + Math.random().toString(36).slice(2, 6),
                        title: p.title,
                        category: chosenCat,
                        key: 'G',
                        tempo: '100 BPM',
                        isCustom: saveHtmlTab,
                        pageNumber: p.pageNum,
                        sections: pageTextToSections(p.text, p.hymnalRef)
                    }));

                    songs = [...newSongs, ...songs];
                    if (chosenListId) {
                        const targetList = setlists.find(l => l.id === chosenListId);
                        if (targetList) {
                            const existing = new Set(targetList.songIds);
                            newSongs.forEach(ns => {
                                if (!existing.has(ns.id)) targetList.songIds.push(ns.id);
                            });
                        }
                    }
                    added += newSongs.length;
                    logs.push(`✓ ${file.name}: ${newSongs.length} coro(s) en ${chosenCat}${chosenListId ? ' + lista de culto' : ''}${saveHtmlTab ? ' + Código HTML' : ''}`);
                } catch (err) {
                    logs.push(`✗ ${file.name}: ${err.message}`);
                }
            }

            syncCustomSongsStorage();
            saveState();
            renderCatalog();
            status.innerHTML = logs.join('<br>') + `<br><strong>Total agregados: ${added}</strong>`;
            if (added > 0) showToast(`${added} coro(s) importado(s) desde PDF`, 'success');
        }

        window.addEventListener('storage', (e) => {
            if (e.key === 'cda_custom_songs') {
                const latestCustom = JSON.parse(e.newValue || '[]');
                const nonCustom = songs.filter(s => !s.isCustom);
                songs = [...latestCustom, ...nonCustom];
                saveState();
                if (activeTab === 'catalog') renderCatalog();
                if (activeTab === 'favorites') renderFavorites();
            }
        });

    

        const SONGS_HTML_KEY = 'cda_songs_html';
        const SONGS_AUDIT_KEY = 'cda_songs_audit_log';
        let songsAuditLog = [];
        try { songsAuditLog = JSON.parse(localStorage.getItem(SONGS_AUDIT_KEY)) || []; } catch (e) { songsAuditLog = []; }

        function escapeHtmlAttr(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function buildSongsHtmlSnippet(list) {
            const items = (list || []).map(song => {
                const sectionsHtml = (song.sections || []).map(sec => {
                    const linesHtml = (sec.lines || []).map(l => `      <p>${escapeHtmlAttr(l)}</p>`).join('\n');
                    return `    <div class="section" data-label="${escapeHtmlAttr(sec.label)}">\n      <h4>${escapeHtmlAttr(sec.label)}</h4>\n${linesHtml}\n    </div>`;
                }).join('\n');
                return [
                    `  <article class="coro-item" data-id="${escapeHtmlAttr(song.id)}" data-category="${escapeHtmlAttr(song.category)}" data-key="${escapeHtmlAttr(song.key)}" data-tempo="${escapeHtmlAttr(song.tempo || '')}">`,
                    `    <h3>${escapeHtmlAttr(song.title)}</h3>`,
                    sectionsHtml,
                    `  </article>`
                ].join('\n');
            }).join('\n\n');

            return [
                `<!-- Generado automáticamente por Coros de Alabanza -->`,
                `<section id="coros-guardados-html">`,
                items,
                `</section>`
            ].join('\n');
        }

        function recordSongAudit(action, songTitle, songId) {
            songsAuditLog.unshift({
                id: 'aud-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
                action,
                title: songTitle,
                songId,
                at: new Date().toLocaleString('es-CO')
            });
            songsAuditLog = songsAuditLog.slice(0, 60);
            localStorage.setItem(SONGS_AUDIT_KEY, JSON.stringify(songsAuditLog));
        }

        function syncSongsHtmlTab() {
            const htmlSnippet = buildSongsHtmlSnippet(songs);
            localStorage.setItem(SONGS_HTML_KEY, htmlSnippet);
            syncCustomSongsStorage();

            const badge = document.getElementById('savedSongsCountBadgeDesktop');
            if (badge) badge.textContent = songs.length;

            const meta = document.getElementById('savedSongsHtmlMeta');
            if (meta) meta.textContent = `${songs.length} coros · ${htmlSnippet.length} caracteres`;

            const textarea = document.getElementById('generatedSongsHtmlCode');
            if (textarea) textarea.value = htmlSnippet;

            const logEl = document.getElementById('songsAuditLogList');
            if (logEl) {
                if (!songsAuditLog.length) {
                    logEl.innerHTML = '<p class="text-slate-400 italic">Sin movimientos registrados aún.</p>';
                } else {
                    const colorMap = {
                        CREADO: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
                        EDITADO: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
                        ELIMINADO: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                    };
                    logEl.innerHTML = songsAuditLog.map(entry => `
                        <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                            <div class="flex items-center justify-between gap-2 mb-1">
                                <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${colorMap[entry.action] || 'bg-slate-200 text-slate-700'}">${entry.action}</span>
                                <span class="text-[10px] text-slate-400">${escapeHtmlAttr(entry.at)}</span>
                            </div>
                            <p class="font-semibold text-slate-800 dark:text-slate-100 truncate">${escapeHtmlAttr(entry.title)}</p>
                        </div>
                    `).join('');
                }
            }
        }

        function copyGeneratedSongsHtml() {
            const code = buildSongsHtmlSnippet(songs);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(() => showToast('Código HTML copiado', 'success')).catch(() => {});
            }
        }

        function downloadGeneratedSongsHtml() {
            const snippet = buildSongsHtmlSnippet(songs);
            const fullDoc = [
                '<!DOCTYPE html>',
                '<html lang="es">',
                '<head><meta charset="UTF-8"><title>Coros Guardados (HTML)</title></head>',
                '<body>',
                snippet,
                '</body>',
                '</html>'
            ].join('\n');
            const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'coros-guardados.html';
            a.click();
            showToast('Archivo coros-guardados.html descargado', 'success');
        }

        // Hook CRUD actions to generate & persist HTML + audit log
        const _origSubmitNewSong_v5 = submitNewSong;
        submitNewSong = function(e) {
            const title = (document.getElementById('newSongTitle')?.value || '').trim();
            _origSubmitNewSong_v5(e);
            if (title) recordSongAudit('CREADO', title, songs[0]?.id || '');
            syncSongsHtmlTab();
        };

        const _origSubmitEditSong_v5 = submitEditSong;
        submitEditSong = function(e) {
            const targetId = editingSongId;
            const title = (document.getElementById('editSongTitle')?.value || '').trim();
            _origSubmitEditSong_v5(e);
            if (targetId) recordSongAudit('EDITADO', title || targetId, targetId);
            syncSongsHtmlTab();
        };

        const _origDeleteCurrentSong_v5 = deleteCurrentSong;
        deleteCurrentSong = function() {
            const song = songs.find(s => s.id === currentSongId);
            const title = song ? song.title : currentSongId;
            const sid = currentSongId;
            const beforeLen = songs.length;
            _origDeleteCurrentSong_v5();
            if (songs.length < beforeLen) {
                recordSongAudit('ELIMINADO', title || sid, sid);
                syncSongsHtmlTab();
            }
        };

        const _origSwitchTab_v5 = switchTab;
        switchTab = function(tab) {
            if (tab === 'savedSongs' && !isAdmin) {
                showToast('Acceso restringido a Modo Admin', 'info');
                tab = 'catalog';
            }
            _origSwitchTab_v5(tab);
            if (tab === 'savedSongs' && isAdmin) {
                syncSongsHtmlTab();
                safeRefreshIcons();
            }
        };

        window.addEventListener('DOMContentLoaded', () => {
            syncSongsHtmlTab();
        });

    

        let _deleteConfirmResolver = null;
        function askDeleteConfirm(songTitle) {
            return new Promise((resolve) => {
                _deleteConfirmResolver = resolve;
                const msg = document.getElementById('confirmDeleteMessage');
                if (msg) msg.textContent = `¿Eliminar "${songTitle}" del catálogo y regenerar el HTML?`;
                const modal = document.getElementById('confirmDeleteModal');
                if (modal) modal.classList.remove('hidden');
                safeRefreshIcons();
            });
        }
        function resolveDeleteConfirm(accepted) {
            const modal = document.getElementById('confirmDeleteModal');
            if (modal) modal.classList.add('hidden');
            if (_deleteConfirmResolver) {
                const fn = _deleteConfirmResolver;
                _deleteConfirmResolver = null;
                fn(Boolean(accepted));
            }
        }

        // Override showToast with sleek glassmorphism card + action button support
        showToast = function(message, type = 'success', actionLabel = null, onAction = null) {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            const palettes = {
                success: {
                    border: 'border-emerald-500/35',
                    bg: 'bg-slate-900/95 dark:bg-slate-900/95 text-white',
                    icon: 'check-circle-2',
                    iconColor: 'text-emerald-400',
                    pill: 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                },
                edit: {
                    border: 'border-amber-400/40',
                    bg: 'bg-slate-900/95 dark:bg-slate-900/95 text-white',
                    icon: 'pencil',
                    iconColor: 'text-amber-400',
                    pill: 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30'
                },
                delete: {
                    border: 'border-rose-500/40',
                    bg: 'bg-slate-900/95 dark:bg-slate-900/95 text-white',
                    icon: 'trash-2',
                    iconColor: 'text-rose-400',
                    pill: 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                },
                info: {
                    border: 'border-indigo-400/35',
                    bg: 'bg-slate-900/95 dark:bg-slate-900/95 text-white',
                    icon: 'sparkles',
                    iconColor: 'text-indigo-300',
                    pill: 'bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/30'
                }
            };
            const p = palettes[type] || palettes.info;
            const toast = document.createElement('div');
            toast.className = `cda-toast pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border ${p.border} ${p.bg} shadow-2xl min-w-[270px] max-w-sm`;

            const iconWrap = document.createElement('span');
            iconWrap.className = `w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center shrink-0 ${p.iconColor}`;
            iconWrap.innerHTML = `<i data-lucide="${p.icon}" class="w-4 h-4"></i>`;

            const textEl = document.createElement('span');
            textEl.className = 'text-xs sm:text-sm font-medium flex-1 leading-snug';
            textEl.textContent = message;

            toast.appendChild(iconWrap);
            toast.appendChild(textEl);

            if (actionLabel && typeof onAction === 'function') {
                const actBtn = document.createElement('button');
                actBtn.type = 'button';
                actBtn.className = `cda-btn-action px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 ${p.pill}`;
                actBtn.textContent = actionLabel;
                actBtn.onclick = () => {
                    onAction();
                    toast.remove();
                };
                toast.appendChild(actBtn);
            }

            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors';
            closeBtn.innerHTML = '<i data-lucide="x" class="w-3.5 h-3.5"></i>';
            closeBtn.onclick = () => toast.remove();
            toast.appendChild(closeBtn);

            container.appendChild(toast);
            safeRefreshIcons();

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(16px)';
                toast.style.transition = 'all 0.22s ease';
                setTimeout(() => toast.remove(), 240);
            }, 3800);
        };

        // Enhance edit & delete flows with modern toast + quick "Ver HTML" button
        const _origSubmitEditSong_v6 = submitEditSong;
        submitEditSong = function(e) {
            const title = (document.getElementById('editSongTitle')?.value || '').trim();
            _origSubmitEditSong_v6(e);
            showToast(`"${title || 'Coro'}" editado y guardado en HTML`, 'edit', 'Ver HTML', () => switchTab('savedSongs'));
        };

        deleteCurrentSong = async function() {
            // Permitido en Lista de Coros
            const song = songs.find(s => s.id === currentSongId);
            if (!song) return;
            const accepted = await askDeleteConfirm(song.title);
            if (!accepted) return;

            const deletedTitle = song.title;
            const deletedId = song.id;
            songs = songs.filter(s => s.id !== deletedId);
            favorites = favorites.filter(id => id !== deletedId);
            setlists.forEach(l => { l.songIds = l.songIds.filter(id => id !== deletedId); });
            currentSongId = null;
            if (typeof renderCategoryChips === 'function') renderCategoryChips();
            syncResponsiveRoleRestrictions();
            updateDetailAdminButtons();
            syncCustomSongsStorage();
            saveState();
            recordSongAudit('ELIMINADO', deletedTitle, deletedId);
            syncSongsHtmlTab();
            switchTab('catalog');
            showToast(`"${deletedTitle}" eliminado del catálogo`, 'delete', 'Ver HTML', () => switchTab('savedSongs'));
        };

    

        const HTML_STORE_SONGS_KEY = 'cda_custom_songs';
        const HTML_STORE_DOC_KEY = 'cda_coros_guardados_html_doc';

        function buildCorosGuardadosHtmlDocument() {
            const customList = songs.filter(s => s.isCustom);
            const allList = songs;
            const snippet = typeof buildSongsHtmlSnippet === 'function' ? buildSongsHtmlSnippet(allList) : '';
            const safeCustomJson = JSON.stringify(customList).replace(/</g, '\\u003c');
            const safeAllJson = JSON.stringify(allList).replace(/</g, '\\u003c');
            const safeSnippet = snippet.replace(/<\/script>/gi, '<\\/script>');

            return [
                '<!DOCTYPE html>',
                '<html lang="es" class="light">',
                '<head>',
                '    <meta charset="UTF-8">',
                '    <meta name="viewport" content="width=device-width, initial-scale=1.0">',
                '    <title>Coros Guardados (HTML)</title>',
                '    <script src="https://cdn.tailwindcss.com"></' + 'script>',
                '    <script>tailwind.config = { darkMode: "class" }</' + 'script>',
                '</head>',
                '<body class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen p-6">',
                '    <div class="max-w-5xl mx-auto space-y-5">',
                '        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">',
                '            <div>',
                '                <h1 class="text-xl font-bold">Coros Guardados en HTML</h1>',
                '                <p class="text-xs text-slate-500">Actualizado: ' + new Date().toLocaleString('es-CO') + ' · Total: ' + allList.length + ' coros (' + customList.length + ' personalizados)</p>',
                '            </div>',
                '            <div class="flex gap-2">',
                '                <a href="index.html" class="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-semibold">Volver a index.html</a>',
                '                <button onclick="downloadThisHtml()" class="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-sm font-semibold">Descargar HTML</button>',
                '            </div>',
                '        </div>',
                '        <div id="corosRendered" class="space-y-4"></div>',
                '        <details class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">',
                '            <summary class="cursor-pointer text-sm font-semibold">Ver código HTML embebido</summary>',
                '            <textarea id="htmlSourceBox" rows="16" readonly class="mt-3 w-full p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs"></textarea>',
                '        </details>',
                '    </div>',
                '    <script id="cda-custom-songs-data" type="application/json">' + safeCustomJson + '</' + 'script>',
                '    <script id="cda-all-songs-data" type="application/json">' + safeAllJson + '</' + 'script>',
                '    <script>',
                '        const embeddedSnippet = ' + JSON.stringify(safeSnippet) + ';',
                '        function initSavedHtmlView() {',
                '            if (localStorage.getItem("cda_theme") === "dark") document.documentElement.classList.add("dark");',
                '            const rawCustom = document.getElementById("cda-custom-songs-data")?.textContent || "[]";',
                '            try { localStorage.setItem("cda_custom_songs", rawCustom); } catch (e) {}',
                '            const box = document.getElementById("htmlSourceBox");',
                '            if (box) box.value = embeddedSnippet;',
                '            const songsData = JSON.parse(document.getElementById("cda-all-songs-data")?.textContent || "[]");',
                '            const wrap = document.getElementById("corosRendered");',
                '            if (wrap) {',
                '                wrap.innerHTML = songsData.map(s => `<article class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5"><div class="flex items-center justify-between mb-2"><h2 class="font-bold text-lg">${s.title}</h2><span class="text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-amber-300">${s.category || "Alabanza"} · Tono ${s.key || "G"}</span></div>${(s.sections||[]).map(sec => `<div class="mt-3"><h3 class="text-xs font-bold uppercase text-amber-600 dark:text-amber-400">${sec.label}</h3>${(sec.lines||[]).map(l => `<p class="text-sm font-mono whitespace-pre-wrap">${l}</p>`).join("")}</div>`).join("")}</article>`).join("");',
                '            }',
                '        }',
                '        function downloadThisHtml() {',
                '            const blob = new Blob([document.documentElement.outerHTML], { type: "text/html;charset=utf-8" });',
                '            const a = document.createElement("a");',
                '            a.href = URL.createObjectURL(blob);',
                '            a.download = "coros-guardados.html";',
                '            a.click();',
                '        }',
                '        window.addEventListener("DOMContentLoaded", initSavedHtmlView);',
                '    </' + 'script>',
                '</body>',
                '</html>'
            ].join('\n');
        }

        function saveCorosToHtmlStore() {
            syncCustomSongsStorage();
            const htmlDoc = buildCorosGuardadosHtmlDocument();
            try {
                localStorage.setItem(HTML_STORE_DOC_KEY, htmlDoc);
            } catch (e) {}
            if (typeof syncSongsHtmlTab === 'function') {
                syncSongsHtmlTab();
            }
        }

        const _origSaveState_v8 = saveState;
        saveState = function() {
            _origSaveState_v8();
            saveCorosToHtmlStore();
        };

        // Reemplazar descarga de coros-guardados.html para incluir los coros embebidos en el HTML
        downloadGeneratedSongsHtml = function() {
            const fullDoc = buildCorosGuardadosHtmlDocument();
            const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'coros-guardados.html';
            a.click();
            showToast('coros-guardados.html actualizado con los coros embebidos', 'success');
        };

        window.addEventListener('DOMContentLoaded', () => {
            saveCorosToHtmlStore();
        });

// === script block 8 ===
document.addEventListener('DOMContentLoaded', () => {
            ['roleToggleBtnDesktop', 'roleToggleBtnMobile'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.onclick = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRoleButtonClick();
                    };
                }
            });
        });

// === script block 9 ===
function syncResponsiveRoleRestrictions() {
            const adminFlag = Boolean(isAdmin) || sessionStorage.getItem('cda_admin') === 'true';

            // Badges & role buttons (mobile + desktop)
            const badgeMobile = document.getElementById('roleBadgeMobile');
            if (badgeMobile) {
                badgeMobile.textContent = adminFlag ? 'Modo Admin' : 'Modo Usuario';
                badgeMobile.className = adminFlag
                    ? 'text-[10px] font-semibold text-gold-600 dark:text-gold-400'
                    : 'text-[10px] font-semibold text-slate-500 dark:text-slate-400';
            }
            const roleBtnMobile = document.getElementById('roleToggleBtnMobile');
            if (roleBtnMobile) {
                roleBtnMobile.className = adminFlag
                    ? 'p-2 rounded-xl bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-400/40'
                    : 'p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
            }

            // Mobile admin buttons (Import PDF, Delete All, Add Song)
            const bulkMob = document.getElementById('adminBulkBtnMobile');
            if (bulkMob) {
                bulkMob.classList.toggle('hidden', !adminFlag);
                bulkMob.style.display = adminFlag ? 'inline-flex' : 'none';
            }
            const delAllMob = document.getElementById('adminDeleteAllBtnMobile');
            if (delAllMob) {
                delAllMob.classList.toggle('hidden', !adminFlag);
                delAllMob.style.display = adminFlag ? 'inline-flex' : 'none';
            }
            const addMob = document.getElementById('adminAddSongBtnMobile');
            if (addMob) {
                addMob.classList.toggle('hidden', false);
                addMob.style.display = 'inline-flex';
            }

            // Desktop admin buttons
            const bulkDesk = document.getElementById('adminBulkBtnDesktop');
            if (bulkDesk) {
                bulkDesk.classList.toggle('hidden', !adminFlag);
                bulkDesk.style.display = adminFlag ? 'flex' : 'none';
            }
            const delAllDesk = document.getElementById('adminDeleteAllSongsBtn');
            if (delAllDesk) {
                delAllDesk.classList.toggle('hidden', !adminFlag);
                delAllDesk.style.display = adminFlag ? 'inline-flex' : 'none';
            }

            // Bottom nav & sidebar HTML tab (admin only)
            const navDesk = document.getElementById('adminSavedSongsNavDesktop');
            const navMob = document.getElementById('adminSavedSongsNavMobile');
            if (navDesk) {
                navDesk.classList.toggle('hidden', !adminFlag);
                navDesk.style.display = adminFlag ? '' : 'none';
            }
            if (navMob) {
                navMob.classList.toggle('hidden', !adminFlag);
                navMob.style.display = adminFlag ? 'flex' : 'none';
            }

            if (!adminFlag && typeof activeTab !== 'undefined' && activeTab === 'savedSongs') {
                switchTab('catalog');
            }
        }


        window.addEventListener('resize', () => {
            if (typeof syncResponsiveRoleRestrictions === 'function') syncResponsiveRoleRestrictions();
        });
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof syncResponsiveRoleRestrictions === 'function') syncResponsiveRoleRestrictions();
        });

// === script block 10 (id=cda-responsive-enhancer-v25) ===
(function() {
  function applyLayoutFixes() {
    try {
      const header = document.querySelector('header');
      if (header) {
        header.classList.add('cda-header-row');
        const titleWrap = header.querySelector('div');
        if (titleWrap) titleWrap.classList.add('cda-header-title');
      }
      const catContainer = document.getElementById('categoryFilters') || document.querySelector('[data-category-filters]');
      if (catContainer) {
        catContainer.classList.add('cda-categories-bar');
      }
      document.querySelectorAll('article .flex.items-center.justify-between, article .flex.flex-wrap.items-center.gap-2').forEach(el => {
        if (el.querySelector('select')) {
          el.classList.add('cda-card-footer');
        }
      });
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyLayoutFixes);
  } else {
    applyLayoutFixes();
  }
  const obs = new MutationObserver(() => applyLayoutFixes());
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

// === script block 11 (id=cda-sidebar-enhancer-v26) ===
(function() {
  function fixSidebar() {
    try {
      const aside = document.querySelector('aside') || document.getElementById('sidebar');
      if (!aside) return;
      if (window.innerWidth >= 768) {
        aside.classList.remove('hidden', '-translate-x-full', 'translate-x-full');
        aside.style.display = 'flex';
        aside.style.transform = 'none';
      }
      // Make sure mobile menu button toggles sidebar cleanly
      const toggleBtn = document.getElementById('mobileMenuBtn') || document.querySelector('[data-menu-toggle]');
      if (toggleBtn && !toggleBtn.dataset.v26Bound) {
        toggleBtn.dataset.v26Bound = '1';
        toggleBtn.addEventListener('click', function(e) {
          e.stopPropagation();
          aside.classList.toggle('open');
          aside.classList.toggle('hidden');
          aside.classList.toggle('-translate-x-full');
        });
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fixSidebar);
  } else {
    fixSidebar();
  }
  window.addEventListener('resize', fixSidebar);
  const obs = new MutationObserver(() => fixSidebar());
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

// === script block 12 (id=cda-responsive-enhancer-v27) ===
(function() {
  function ensureBackdrop() {
    let backdrop = document.getElementById('cdaSidebarBackdropV27');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'cdaSidebarBackdropV27';
      backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.45);z-index:45;display:none;';
      document.body.appendChild(backdrop);
    }
    return backdrop;
  }

  function syncResponsive() {
    try {
      const aside = document.querySelector('aside') || document.getElementById('sidebar');
      const backdrop = ensureBackdrop();
      const isMobile = window.innerWidth < 768;

      if (aside) {
        if (!isMobile) {
          aside.classList.remove('open', 'hidden', '-translate-x-full', 'translate-x-full');
          aside.style.display = 'flex';
          aside.style.transform = 'none';
          backdrop.style.display = 'none';
        } else {
          const isOpen = aside.classList.contains('open');
          backdrop.style.display = isOpen ? 'block' : 'none';
        }
      }

      const header = document.querySelector('header');
      if (header) {
        header.classList.add('cda-header-row');
        const firstDiv = header.querySelector('div');
        if (firstDiv) firstDiv.classList.add('cda-header-title');
      }

      const catBar = document.getElementById('categoryFilters') || document.querySelector('[data-category-filters]');
      if (catBar) catBar.classList.add('cda-categories-bar');

      document.querySelectorAll('article').forEach(card => {
        card.querySelectorAll('div').forEach(d => {
          if (d.querySelector('select') && (d.classList.contains('flex') || d.className.includes('justify-between') || d.className.includes('gap-2'))) {
            d.classList.add('cda-card-footer');
          }
        });
      });

      const toggleBtn = document.getElementById('mobileMenuBtn') || document.querySelector('[data-menu-toggle]');
      if (toggleBtn && !toggleBtn.dataset.v27Bound) {
        toggleBtn.dataset.v27Bound = '1';
        toggleBtn.addEventListener('click', function(e) {
          e.stopPropagation();
          if (!aside) return;
          const willOpen = !aside.classList.contains('open');
          aside.classList.toggle('open', willOpen);
          aside.classList.toggle('hidden', !willOpen);
          backdrop.style.display = willOpen ? 'block' : 'none';
        });
        backdrop.addEventListener('click', function() {
          if (!aside) return;
          aside.classList.remove('open');
          aside.classList.add('hidden');
          backdrop.style.display = 'none';
        });
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncResponsive);
  } else {
    syncResponsive();
  }
  window.addEventListener('resize', syncResponsive);
  const obs = new MutationObserver(() => syncResponsive());
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
