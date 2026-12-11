document.addEventListener('DOMContentLoaded', async () => {
  const adventureShelf = document.getElementById('adventure-shelf');
  const bedtimeShelf = document.getElementById('bedtime-shelf');

  try {
    const response = await fetch('data/stories.json');
    const stories = await response.json();

    stories.forEach((story) => {
      const card = document.createElement('article');
      card.className = 'story-card';

      const isPlayable = story.status === 'playable';

      const coverHtml = story.cover
        ? `<img class="story-cover-img" src="${story.cover}" alt="${story.title} cover">`
        : `<div class="story-cover-placeholder">Illustration Coming Soon</div>`;

      const actionHtml = isPlayable
        ? `<a href="story.html?id=${encodeURIComponent(story.id)}" class="btn btn-primary">Open Story</a>`
        : `<span class="btn btn-disabled">Coming Soon</span>`;

      card.innerHTML = `
        ${coverHtml}
        <div class="story-card-body">
          <span class="story-status-tag ${isPlayable ? '' : 'is-upcoming'}">
            ${isPlayable ? 'Ready to Read' : 'In Progress'}
          </span>
          <h3 class="story-card-title">${story.title}</h3>
          <p class="story-card-hook">${story.hook}</p>
          ${actionHtml}
        </div>
      `;

      if (story.category === 'bedtime') {
        bedtimeShelf.appendChild(card);
      } else {
        adventureShelf.appendChild(card);
      }
    });
  } catch (err) {
    adventureShelf.innerHTML = `<p class="section-subtitle">Could not load stories. Run a local server or view via GitHub Pages.</p>`;
  }
});
