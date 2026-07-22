document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('search-main-input');
  const searchResults = document.getElementById('search-results');
  const recentSearches = document.getElementById('recent-searches');

  const urlQuery = getUrlParam('q');
  if (urlQuery && searchInput) {
    searchInput.value = urlQuery;
    performSearch(urlQuery);
  }

  if (searchInput) {
    searchInput.addEventListener('input', debounce(function() {
      const q = this.value.trim();
      if (q.length >= 2) {
        performSearch(q);
      } else {
        searchResults.innerHTML = '';
        if (recentSearches) recentSearches.style.display = 'block';
      }
    }, 300));

    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = this.value.trim();
        if (q) {
          saveRecentSearch(q);
          performSearch(q);
        }
      }
    });
  }

  renderRecentSearches();
});

function performSearch(query) {
  const resultsContainer = document.getElementById('search-results');
  const recentSearches = document.getElementById('recent-searches');
  if (!resultsContainer) return;

  if (recentSearches) recentSearches.style.display = 'none';

  const q = query.toLowerCase();
  const results = PRODUCTS.filter(p => {
    return p.name.toLowerCase().includes(q) ||
           p.nameBn.includes(q) ||
           p.category.toLowerCase().includes(q) ||
           (p.description && p.description.toLowerCase().includes(q)) ||
           (p.features && p.features.some(f => f.toLowerCase().includes(q)));
  });

  if (results.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state" style="padding:40px;">
        <div class="icon">🔍</div>
        <h3>No results found</h3>
        <p class="text-bn">"${query}" এর জন্য কোনো ফলাফল পাওয়া যায়নি</p>
        <p style="color:var(--text-muted);font-size:13px;">Try different keywords or browse our categories</p>
      </div>`;
    return;
  }

  let html = `<p style="margin-bottom:16px;color:var(--text-secondary);font-size:14px;">${results.length} result${results.length > 1 ? 's' : ''} for "<strong>${query}</strong>"</p>`;
  html += '<div class="grid-4">';
  results.forEach(product => {
    html += renderProductCard(product, true);
  });
  html += '</div>';
  resultsContainer.innerHTML = html;
}

function saveRecentSearch(query) {
  let searches = JSON.parse(localStorage.getItem('carebox_recent_searches') || '[]');
  searches = searches.filter(s => s !== query);
  searches.unshift(query);
  if (searches.length > 8) searches = searches.slice(0, 8);
  localStorage.setItem('carebox_recent_searches', JSON.stringify(searches));
}

function renderRecentSearches() {
  const container = document.getElementById('recent-searches');
  if (!container) return;
  const searches = JSON.parse(localStorage.getItem('carebox_recent_searches') || '[]');
  if (searches.length === 0) {
    container.style.display = 'none';
    return;
  }
  container.innerHTML = `
    <h4 style="font-size:14px;margin-bottom:12px;color:var(--text-secondary);">Recent Searches</h4>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${searches.map(s => `
        <a href="search.html?q=${encodeURIComponent(s)}" style="display:inline-flex;align-items:center;gap:6px;padding:6px 14px;background:var(--bg-white);border:1px solid var(--border);border-radius:var(--radius-full);font-size:13px;color:var(--text-secondary);transition:var(--transition);">
          🔍 ${s}
        </a>
      `).join('')}
    </div>`;
}
