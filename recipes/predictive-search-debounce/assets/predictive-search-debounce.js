(() => {
  const searchInput = document.querySelector('[data-predictive-search-input]');
  if (!searchInput) return;

  let debounceTimer;
  let activeController;

  searchInput.addEventListener('input', function(e) {
    const query = e.target.value;
    if (query.length < 2) return;

    // Cancel the pending debounce and any fetch still in flight.
    clearTimeout(debounceTimer);
    if (activeController) activeController.abort();

    debounceTimer = setTimeout(async () => {
      activeController = new AbortController();
      try {
        const res = await fetch(
          `/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product`,
          { signal: activeController.signal }
        );
        const data = await res.json();
        renderSuggestions(data.resources.results.products);
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    }, 150);
  });

  function renderSuggestions(products) {
    const list = document.querySelector('.search-suggestions');
    if (!list) return;
    const fragment = document.createDocumentFragment();
    products.forEach(product => {
      const row = document.createElement('div');
      row.className = 'search-suggestion';
      if (product.image) {
        const img = new Image();
        img.src = product.image;
        img.loading = 'lazy';
        img.width = 40;
        img.height = 40;
        row.appendChild(img);
      }
      row.append(product.title);
      fragment.appendChild(row);
    });
    list.replaceChildren(fragment);
  }
})();
