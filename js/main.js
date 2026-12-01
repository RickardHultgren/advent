(() => {
  const covers = document.querySelector('#covers');
  const dialog = document.querySelector('#entry-dialog');
  const closeButton = dialog.querySelector('.close-button');
  const entries = window.adventEntries || [];

  entries.forEach((entry) => {
    const cover = document.createElement('button');
    cover.type = 'button';
    cover.className = 'cover';
    cover.style.left = `${entry.position.left}%`;
    cover.style.top = `${entry.position.top}%`;
    cover.setAttribute('aria-label', `Öppna lucka ${entry.number}: ${entry.title}`);
    cover.innerHTML = `<span class="cover-number">${entry.number}</span><span class="cover-label">ÖPPNA</span><span class="cover-spark" aria-hidden="true">✳</span>`;
    cover.addEventListener('click', () => openEntry(entry));
    covers.append(cover);
  });

  function openEntry(entry) {
    document.querySelector('#entry-number').textContent = `LUCKA ${String(entry.number).padStart(2, '0')}`;
    document.querySelector('#entry-date').textContent = entry.date;
    document.querySelector('#entry-title').textContent = entry.title;
    document.querySelector('#entry-text').textContent = entry.text;
    const image = document.querySelector('#entry-image');
    image.src = entry.image;
    image.alt = entry.alt || '';
    dialog.showModal();
  }

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
