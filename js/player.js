document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const storyId = params.get('id') || 'red-riding-hood';

  const titleEl = document.getElementById('story-header-title');
  const textEl = document.getElementById('scene-text');
  const choicesEl = document.getElementById('choices-container');
  const artWrapper = document.getElementById('scene-art-wrapper');
  const artImg = document.getElementById('scene-image');
  const endingBanner = document.getElementById('ending-badge');
  const endingSummary = document.getElementById('ending-summary');
  const restartBtn = document.getElementById('restart-btn');

  let storyData = null;

  function renderScene(sceneId) {
    const scene = storyData.scenes[sceneId];
    if (!scene) return;

    if (scene.image) {
      artImg.src = scene.image;
      artImg.alt = scene.imageAlt || storyData.title;
      artWrapper.classList.remove('is-hidden');
    } else {
      artWrapper.classList.add('is-hidden');
      artImg.src = '';
    }

    textEl.innerHTML = '';
    scene.paragraphs.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      textEl.appendChild(p);
    });

    if (scene.ending) {
      endingSummary.textContent = scene.ending;
      endingBanner.classList.remove('is-hidden');
    } else {
      endingBanner.classList.add('is-hidden');
    }

    choicesEl.innerHTML = '';
    scene.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = choice.label;
      btn.addEventListener('click', () => {
        renderScene(choice.next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      choicesEl.appendChild(btn);
    });
  }

  try {
    const response = await fetch(`data/${storyId}.json`);
    storyData = await response.json();
    titleEl.textContent = storyData.title;
    document.title = `${storyData.title} | The Lantern & Tail`;

    restartBtn.addEventListener('click', () => renderScene(storyData.start));
    renderScene(storyData.start);
  } catch (err) {
    textEl.innerHTML = `<p>Unable to load this tale. Return to the story shelf and try again.</p>`;
  }
});
