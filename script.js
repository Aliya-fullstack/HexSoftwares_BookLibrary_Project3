const COVER_IMAGES = {
  'Fiction': ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=75', 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&q=75', 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&q=75'],
  'Non-Fiction': ['https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=75', 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=75', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=75'],
  'Sci-Fi': ['https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&q=75', 'https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=400&q=75', 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=75'],
  'Fantasy': ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=75', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=75', 'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&q=75'],
  'Mystery': ['https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=75', 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=400&q=75', 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=75'],
  'Romance': ['https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&q=75', 'https://images.unsplash.com/photo-1529502669403-c073b74fcefb?w=400&q=75', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=75'],
  'Thriller': ['https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=75', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=75', 'https://images.unsplash.com/photo-1491841651911-c44484bf7530?w=400&q=75'],
  'Biography': ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=75', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75', 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=75'],
  'History': ['https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&q=75', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=75'],
  'Self-Help': ['https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=75', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=75', 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&q=75'],
  'Philosophy': ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=75', 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=75', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=75'],
  'Poetry': ['https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&q=75', 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&q=75', 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=75'],
  'Other': ['https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&q=75', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=75', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=75']
};

function getCoverImg(genre, id) {
  if (!genre) genre = 'Other';
  const pool = COVER_IMAGES[genre] || COVER_IMAGES['Other'];
  const idx = Math.abs(hashCode(id || '')) % pool.length;
  return pool[idx];
}
function hashCode(str) { let h = 0; for (let c of str) { h = (Math.imul(31, h) + c.charCodeAt(0)) | 0 } return h; }

// ===== DATA =====
let books = JSON.parse(localStorage.getItem('librarium_books') || '[]');
let borrowHistory = JSON.parse(localStorage.getItem('librarium_borrows') || '[]');
let currentFilter = 'all';
let currentView = 'grid';
let editingId = null;
let slideIdx = 0;

// ===== SAVE/LOAD =====
function save() { localStorage.setItem('librarium_books', JSON.stringify(books)); localStorage.setItem('librarium_borrows', JSON.stringify(borrowHistory)); }

// ===== TOAST =====
function toast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span><span>${msg}</span>`;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ===== STATS =====
function updateStats() {
  const total = books.length;
  const borrowed = books.filter(b => b.status === 'borrowed').length;
  const fav = books.filter(b => b.rating >= 4).length;
  const genres = new Set(books.map(b => b.genre)).size;
  const reading = books.filter(b => b.status === 'reading').length;
  ['stat-total', 'hs-total', 'fv-total'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = total; });
  ['stat-borrowed'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = borrowed; });
  ['stat-fav', 'hs-fav'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = fav; });
  ['stat-genres', 'hs-genres'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = genres; });
  document.getElementById('fv-reading').textContent = reading;
}

// ===== GENRE TAGS =====
function updateTags() {
  const genres = ['all', ...new Set(books.map(b => b.genre))];
  const container = document.getElementById('genre-tags');
  container.innerHTML = genres.map(g => `<span class="tag${(g === currentFilter ? ' active' : '')}" onclick="filterByTag('${g}',this)">${g === 'all' ? 'All' : g}</span>`).join('');
}
function filterByTag(genre, el) {
  currentFilter = genre;
  document.querySelectorAll('#genre-tags .tag').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderLibrary();
}

// ===== FEATURED SLIDER =====
function renderFeatured() {
  const track = document.getElementById('featured-track');
  const empty = document.getElementById('featured-empty');
  const sorted = [...books].sort((a, b) => b.dateAdded - a.dateAdded).slice(0, 8);
  if (!sorted.length) { track.parentElement.style.display = 'none'; empty.classList.remove('hidden'); return; }
  track.parentElement.style.display = ''; empty.classList.add('hidden');
  track.innerHTML = sorted.map(b => {
    const stars = '★'.repeat(b.rating) + '☆'.repeat(5 - b.rating);
    const img = b.coverImg || getCoverImg(b.genre, b.id);
    return `<div class="featured-card" onclick="openDetail('${b.id}')">
      <div class="featured-cover">
        <img src="${img}" alt="Cover of ${escHtml(b.title)} by ${escHtml(b.author)}" loading="lazy">
        <div class="featured-cover-overlay"></div>
        <div class="featured-cover-badge">${escHtml(b.genre)}</div>
      </div>
      <div class="featured-body">
        <div class="featured-genre">${escHtml(b.genre)}</div>
        <div class="featured-title">${escHtml(b.title)}</div>
        <div class="featured-author">${escHtml(b.author)}</div>
        <div class="featured-stars">${stars}</div>
      </div>
    </div>`;
  }).join('');
  updateSlideCounter();
}

function slideLeft() {
  const track = document.getElementById('featured-track');
  const cardW = 304;
  slideIdx = Math.max(0, slideIdx - 1);
  track.style.transform = `translateX(-${slideIdx * cardW}px)`;
  updateSlideCounter();
}
function slideRight() {
  const track = document.getElementById('featured-track');
  const cards = track.children.length;
  const cardW = 304;
  const visible = Math.floor(track.parentElement.offsetWidth / cardW) || 1;
  slideIdx = Math.min(cards - visible, slideIdx + 1);
  if (slideIdx < 0) slideIdx = 0;
  track.style.transform = `translateX(-${slideIdx * cardW}px)`;
  updateSlideCounter();
}
function updateSlideCounter() {
  const el = document.getElementById('slide-counter');
  const track = document.getElementById('featured-track');
  if (el && track) el.textContent = `${slideIdx + 1} / ${track.children.length}`;
}

// ===== LIBRARY =====
function renderLibrary() {
  const grid = document.getElementById('books-grid');
  const q = document.getElementById('search-input').value.toLowerCase();
  const sort = document.getElementById('sort-select').value;
  const statusF = document.getElementById('status-filter').value;
  let filtered = books.filter(b => {
    const matchQ = b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    const matchG = currentFilter === 'all' || b.genre === currentFilter;
    const matchS = statusF === 'all' || b.status === statusF;
    return matchQ && matchG && matchS;
  });
  filtered.sort((a, b) => {
    if (sort === 'date-desc') return b.dateAdded - a.dateAdded;
    if (sort === 'date-asc') return a.dateAdded - b.dateAdded;
    if (sort === 'alpha-asc') return a.title.localeCompare(b.title);
    if (sort === 'alpha-desc') return b.title.localeCompare(a.title);
    if (sort === 'rating-desc') return b.rating - a.rating;
    if (sort === 'rating-asc') return a.rating - b.rating;
    return 0;
  });
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-state-img"><img src="=70https://images.unsplash.com/photo-1512820790803-83ca734da794?w=240&q" alt="Empty shelf waiting for books"></div>
      <h3>No books found</h3>
      <p>${books.length ? 'Try a different search or filter.' : 'Your library is empty.'}</p>
      <button class="btn btn-primary" onclick="openAddModal()">Add Your First Book</button>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(b => bookCardHTML(b)).join('');
}

function bookCardHTML(b) {
  const stars = '★'.repeat(b.rating) + '☆'.repeat(5 - b.rating);
  const statusLabel = { available: 'Available', reading: 'Reading', borrowed: 'Borrowed' }[b.status] || b.status;
  const img = b.coverImg || getCoverImg(b.genre, b.id);
  if (currentView === 'list') {
    return `<div class="book-card" onclick="openDetail('${b.id}')">
      <div class="book-cover">
        <img src="${img}" alt="Cover of ${escHtml(b.title)}" loading="lazy">
      </div>
      <div class="book-body">
        <div class="book-genre-badge">${escHtml(b.genre)}</div>
        <div class="book-title">${escHtml(b.title)}</div>
        <div class="book-author">${escHtml(b.author)}</div>
        <div class="book-footer">
          <span class="book-rating">${stars}</span>
          <span class="book-status status-${b.status}">${statusLabel}</span>
        </div>
      </div>
      <div class="list-actions">
        <button class="list-action-btn" onclick="event.stopPropagation();openEdit('${b.id}')" title="Edit">✎</button>
        <button class="list-action-btn" onclick="event.stopPropagation();deleteBook('${b.id}')" title="Delete" style="color:var(--red)">✕</button>
      </div>
    </div>`;
  }
  return `<div class="book-card" onclick="openDetail('${b.id}')">
    <div class="book-cover">
      <img src="${img}" alt="Cover of ${escHtml(b.title)} by ${escHtml(b.author)}" loading="lazy">
      <div class="book-cover-overlay"></div>
      <div class="book-actions-overlay">
        <button class="book-action-btn" onclick="event.stopPropagation();openEdit('${b.id}')" title="Edit">✎</button>
        <button class="book-action-btn" onclick="event.stopPropagation();openDetail('${b.id}')" title="View">👁</button>
        <button class="book-action-btn" onclick="event.stopPropagation();deleteBook('${b.id}')" title="Delete" style="color:var(--red)">✕</button>
      </div>
    </div>
    <div class="book-body">
      <div class="book-genre-badge">${escHtml(b.genre)}</div>
      <div class="book-title">${escHtml(b.title)}</div>
      <div class="book-author">${escHtml(b.author)}</div>
      <div class="book-footer">
        <span class="book-rating">${stars}</span>
        <span class="book-status status-${b.status}">${statusLabel}</span>
      </div>
    </div>
  </div>`;
}

function setView(v) {
  currentView = v;
  const grid = document.getElementById('books-grid');
  grid.className = v === 'list' ? 'books-grid list-view' : 'books-grid';
  document.getElementById('grid-btn').classList.toggle('active', v === 'grid');
  document.getElementById('list-btn').classList.toggle('active', v === 'list');
  renderLibrary();
}

// ===== BORROW TABLE =====
function renderBorrows() {
  const tbody = document.getElementById('borrow-tbody');
  const empty = document.getElementById('borrow-empty');
  const borrowed = books.filter(b => b.status === 'borrowed');
  const history = borrowHistory.filter(b => {
    const book = books.find(bk => bk.id === b.bookId);
    return book && book.status !== 'borrowed';
  });
  const rows = [...borrowed.map(b => ({ book: b, borrower: b.borrower || 'Unknown', date: b.borrowDate || b.dateAdded, active: true })), ...borrowHistory.map(h => { const book = books.find(bk => bk.id === h.bookId) || { title: h.bookTitle, genre: 'Other', id: h.bookId }; return { book, borrower: h.borrower, date: h.date, active: false }; })];
  if (!rows.length) { tbody.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  tbody.innerHTML = rows.map(row => {
    const img = row.book.coverImg || getCoverImg(row.book.genre, row.book.id);
    const d = new Date(row.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:0">
        <div class="book-thumb-sm"><img src="${img}" alt="${escHtml(row.book.title)}" loading="lazy"></div>
        <strong>${escHtml(row.book.title || 'Unknown')}</strong>
      </div></td>
      <td>${escHtml(row.borrower)}</td>
      <td>${d}</td>
      <td><span class="book-status ${row.active ? 'status-borrowed' : 'status-available'}">${row.active ? 'Out' : 'Returned'}</span></td>
      <td>${row.active ? `<button class="btn btn-sm" style="background:rgba(76,175,132,.12);color:var(--green);border:1px solid rgba(76,175,132,.25);font-size:.75rem" onclick="returnBook('${row.book.id}')">Mark Returned</button>` : '—'}</td>
    </tr>`;
  }).join('');
}

function returnBook(id) {
  const b = books.find(x => x.id === id);
  if (!b) return;
  borrowHistory.push({ bookId: b.id, bookTitle: b.title, borrower: b.borrower || 'Unknown', date: b.borrowDate || b.dateAdded });
  b.status = 'available'; b.borrower = ''; b.borrowDate = null;
  save(); renderAll(); toast('Book marked as returned!');
}

// ===== MODAL =====
function openAddModal() {
  editingId = null;
  document.getElementById('modal-title').textContent = 'Add New Book';
  document.getElementById('save-btn').textContent = 'Add Book';
  document.getElementById('book-form').reset();
  document.getElementById('s3').checked = true;
  document.getElementById('borrower-group').style.display = 'none';
  document.getElementById('f-cover').value = '';
  document.getElementById('book-modal').classList.add('open');
}
function openEdit(id) {
  const b = books.find(x => x.id === id); if (!b) return;
  editingId = id;
  document.getElementById('modal-title').textContent = 'Edit Book';
  document.getElementById('save-btn').textContent = 'Save Changes';
  document.getElementById('f-title').value = b.title;
  document.getElementById('f-author').value = b.author;
  document.getElementById('f-genre').value = b.genre;
  document.getElementById('f-status').value = b.status;
  document.getElementById('f-notes').value = b.notes || '';
  document.getElementById('f-cover').value = b.coverImg || '';
  document.getElementById('f-borrower').value = b.borrower || '';
  document.querySelector(`input[name="rating"][value="${b.rating}"]`).checked = true;
  document.getElementById('borrower-group').style.display = b.status === 'borrowed' ? 'block' : 'none';
  document.getElementById('f-status').onchange = () => { document.getElementById('borrower-group').style.display = document.getElementById('f-status').value === 'borrowed' ? 'block' : 'none'; };
  document.getElementById('book-modal').classList.add('open');
}
function closeModal() { document.getElementById('book-modal').classList.remove('open'); }
document.getElementById('f-status').addEventListener('change', function () {
  document.getElementById('borrower-group').style.display = this.value === 'borrowed' ? 'block' : 'none';
});

function saveBook(e) {
  e.preventDefault();
  const title = document.getElementById('f-title').value.trim();
  const author = document.getElementById('f-author').value.trim();
  const genre = document.getElementById('f-genre').value;
  const status = document.getElementById('f-status').value;
  const rating = parseInt(document.querySelector('input[name="rating"]:checked')?.value || 3);
  const notes = document.getElementById('f-notes').value.trim();
  const borrower = document.getElementById('f-borrower').value.trim();
  const coverImg = document.getElementById('f-cover').value.trim();
  if (editingId) {
    const b = books.find(x => x.id === editingId);
    if (b) { Object.assign(b, { title, author, genre, status, rating, notes, borrower, coverImg: coverImg || null, borrowDate: status === 'borrowed' && !b.borrowDate ? Date.now() : b.borrowDate }); }
    toast('Book updated successfully!');
  } else {
    books.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), title, author, genre, status, rating, notes, borrower, coverImg: coverImg || null, dateAdded: Date.now(), borrowDate: status === 'borrowed' ? Date.now() : null });
    toast('Book added to your library!');
  }
  save(); closeModal(); renderAll();
}

function deleteBook(id) {
  if (!confirm('Remove this book from your library?')) return;
  books = books.filter(b => b.id !== id);
  save(); renderAll(); toast('Book removed.', 'error');
}

// ===== DETAIL MODAL =====
function openDetail(id) {
  const b = books.find(x => x.id === id); if (!b) return;
  const stars = '★'.repeat(b.rating) + '☆'.repeat(5 - b.rating);
  const img = b.coverImg || getCoverImg(b.genre, b.id);
  const statusLabel = { available: 'Available', reading: 'Currently Reading', borrowed: 'Borrowed' }[b.status] || b.status;
  document.getElementById('detail-title').textContent = b.title;
  document.getElementById('detail-body').innerHTML = `
    <div class="detail-cover">
      <img src="${img}" alt="Full cover of ${escHtml(b.title)} by ${escHtml(b.author)}">
    </div>
    <div class="detail-grid">
      <div class="detail-field"><label>Author</label><span>${escHtml(b.author)}</span></div>
      <div class="detail-field"><label>Genre</label><span>${escHtml(b.genre)}</span></div>
      <div class="detail-field"><label>Rating</label><span style="color:var(--gold)">${stars}</span></div>
      <div class="detail-field"><label>Status</label><span class="book-status status-${b.status}">${statusLabel}</span></div>
      ${b.borrower ? `<div class="detail-field full"><label>Borrowed By</label><span>${escHtml(b.borrower)}</span></div>` : ''}
    </div>
    ${b.notes ? `<div class="detail-notes">${escHtml(b.notes)}</div>` : ''}
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end">
      <button class="btn btn-ghost btn-sm" onclick="closeDetailModal();openEdit('${b.id}')">Edit Book</button>
      <button class="btn btn-danger btn-sm" onclick="closeDetailModal();deleteBook('${b.id}')">Delete</button>
    </div>`;
  document.getElementById('detail-modal').classList.add('open');
}
function closeDetailModal() { document.getElementById('detail-modal').classList.remove('open'); }

// ===== THEME =====
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('theme-btn').textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('librarium_theme', isDark ? 'light' : 'dark');
}
(() => { const t = localStorage.getItem('librarium_theme'); if (t) { document.documentElement.setAttribute('data-theme', t); document.getElementById('theme-btn').textContent = t === 'light' ? '🌙' : '☀️'; } })();

// ===== NAV =====
function setActive(el) { document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active')); el.classList.add('active'); }
function toggleMenu() { document.getElementById('mobile-menu').classList.toggle('open'); }
function closeMobileMenu() { document.getElementById('mobile-menu').classList.remove('open'); }
window.addEventListener('scroll', () => { document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 30); });

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: .1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== CLOSE MODALS ON OVERLAY =====
document.getElementById('book-modal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
document.getElementById('detail-modal').addEventListener('click', function (e) { if (e.target === this) closeDetailModal(); });

// ===== ESCAPE KEY =====
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDetailModal(); } });

// ===== HELPER =====
function escHtml(s) { if (!s) return ''; const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

// ===== RENDER ALL =====
function renderAll() { updateStats(); updateTags(); renderFeatured(); renderLibrary(); renderBorrows(); }
renderAll();