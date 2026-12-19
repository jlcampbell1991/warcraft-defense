// src/story.js
export const STORY_TEXT = `A Somali man who attempted to enter the United Kingdom illegally has sued the British government, alleging that authorities failed to rescue him after his dinghy capsized in the English Channel. According to the filing, the man set out from the French coast in a small inflatable boat, and when it capsized he entered the water, where he says a passing rescue craft ignored his distress and left him to drift until a fishing vessel recovered him; the suit claims the failure to rescue caused him lasting harm and the loss of his dinghy. Legal commentators have been unsparing in their reaction, comparing the case to a burglar who hurts himself breaking into a home and then sues the homeowner. "It is like the burglar who sues you when they hurt themselves breaking into your house," one commentary argued, while noting that courts are unlikely to impose a duty of rescue on people who enter a country unlawfully. The case is expected to test the limits of maritime rescue obligations and the duties a state owes to those who arrive illegally.`;

export function showStory() {
  // If an overlay already exists, just show it
  let overlay = document.getElementById('storyOverlay');
  if (overlay) {
    overlay.style.display = 'flex';
    return;
  }
  overlay = document.createElement('div');
  overlay.id = 'storyOverlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.background = 'rgba(0,0,0,0.85)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '2000';
  overlay.style.color = 'white';
  overlay.style.padding = '20px';
  overlay.style.boxSizing = 'border-box';
  overlay.style.textAlign = 'center';

  const container = document.createElement('div');
  container.style.maxWidth = '800px';
  container.style.background = '#222';
  container.style.padding = '20px';
  container.style.borderRadius = '8px';
  container.style.boxShadow = '0 0 10px #000';

  const title = document.createElement('h2');
  title.textContent = 'News Story';
  container.appendChild(title);

  const paragraph = document.createElement('p');
  paragraph.textContent = STORY_TEXT;
  container.appendChild(paragraph);

  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Close';
  closeBtn.style.marginTop = '12px';
  closeBtn.style.padding = '6px 12px';
  closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
  });
  container.appendChild(closeBtn);

  overlay.appendChild(container);
  document.body.appendChild(overlay);
}
