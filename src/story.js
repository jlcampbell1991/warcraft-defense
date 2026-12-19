// src/story.js
export const STORY_TEXT = `A new red‑band trailer has arrived for The Third Parent, the upcoming horror film starring Crispin Glover, Rob Lowe, and Roselyn Sanchez. Based on the viral creepypasta stories by writer Elias Witherow, the film brings one of the internet’s most disturbing horror creations to the big screen, with Glover taking on the role of the sinister Tommy Taffy. The Third Parent will receive a nationwide theatrical release on January 22, 2027, through Bleecker Street.

The movie marks the feature directorial debut of producer David Michaels, who also wrote the screenplay. Bleecker Street acquired the North American distribution rights from Walters Media Group.

The Third Parent takes place amidst a Fourth of July celebration when a disturbing figure named Tommy Taffy emerges, disguising himself as a human to infiltrate a suburban neighborhood and impose authoritarian rule over an unsuspecting family.

Gary Michael Walters is producing the film for Walters Media Group, which retains ownership of the intellectual property. Lowe is producing with Spencer Young for Enfant Terrible, alongside Jonathan Halperyn and Daniel Kresmery for Hero Squared. Executive producers include Jack Roberts for Lesnik Entertainment, Drake Dowd and Kristen Gilot‑Dowd for Dowd Films, and Andrew Karpen and Kent Sanderson for Bleecker Street.

When the film was first announced, Bleecker Street’s Andrew Karpen and Kent Sanderson shared their enthusiasm for the project, saying, “Crispin Glover’s Tommy Taffy will be the next great horror villain. With Gary’s incredible track record as a producer and David’s strong vision, anchored by Rob Lowe and Roselyn Sanchez’ compelling performances, we believe this will be a singular and terrifying theatrical experience.”`;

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
