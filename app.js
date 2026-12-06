(() => {
  const search = document.querySelector('#search');
  if (!search) return;
  const rows = [...document.querySelectorAll('.note-row')];
  const buttons = [...document.querySelectorAll('[data-category]')].filter(el => el.tagName === 'BUTTON');
  let category = '';
  function filter() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    rows.forEach(row => {
      row.hidden = Boolean((category && row.dataset.category !== category) || !row.dataset.search.toLocaleLowerCase().includes(query));
      if (!row.hidden) count++;
    });
    buttons.forEach(button => {
      const selected = button.dataset.category === category;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelector('#notes-empty').hidden = rows.length !== 0 || Boolean(query || category);
    document.querySelector('#no-results').hidden = count !== 0 || (!query && !category);
    document.querySelector('#result-count').textContent = `找到 ${count} 篇笔记`;
  }
  search.addEventListener('input', filter);
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    filter();
  }));
  document.querySelector('#reset-search').addEventListener('click', () => {
    search.value = '';
    category = '';
    filter();
    search.focus();
  });
  const navLinks = [...document.querySelectorAll('nav a')];
  function activate() {
    const section = location.hash || '#notes';
    navLinks.forEach(link => {
      if (link.hash === section) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', activate);
  activate();
  filter();
})();
