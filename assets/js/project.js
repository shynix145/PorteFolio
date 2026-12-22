/* Couleur commune à toutes les cartes projets.
   solid = fond, accent / accentLight = titre "Technologies" et bouton. */
const CARD_THEME = { solid: '#dfe2e6', accent: '#1f2933', accentLight: '#3e4c59' };

const projects = [
  {
    title: 'Uply',
    type: 'Application PHP (projet d\'équipe)',
    year: 2026,
    image: 'assets/img/projetstudio-uply.webp',
    description: '« Adopte un étudiant » : les étudiants en recherche de stage ou d\'alternance présentés en badges à retourner et à swiper.',
    role: 'structure MVC et routeur, base de données, sécurité (XSS, validation des profils), espace admin.',
    techs: ['PHP 8', 'MySQL', 'SCSS', 'JavaScript'],
    url: 'https://uply.infinityfreeapp.com/',
    codeUrl: 'https://github.com/shynix145/ProjetStudio',
  },
  {
    title: 'Capsule temporelle',
    type: 'Application PHP (POO / MVC)',
    year: 2026,
    image: 'assets/img/capsule-temporelle.webp',
    description: 'On écrit un message à quelqu\'un et on le scelle : il ne peut l\'ouvrir qu\'à la date choisie. Mur des capsules avec filtres par état et destinataire, thèmes, formulaire validé côté serveur.',
    techs: ['PHP', 'MySQL', 'SCSS'],
    url: 'https://capsule.infinityfreeapp.com/?i=1',
    codeUrl: 'https://github.com/shynix145/CapsulePhp',
  },
  {
    title: 'Location de vélos',
    type: 'Application PHP (POO / MVC)',
    year: 2026,
    image: 'assets/img/location-velo.webp',
    description: 'On choisit un vélo dans le catalogue, on indique ses dates et on envoie une demande de réservation à la journée. Un espace employés, avec connexion, sert à valider les demandes.',
    techs: ['PHP', 'MySQL', 'CSS'],
    url: 'http://velolocation.infinityfree.me/',
  },
  {
    title: 'Projet 4',
    type: 'Site web',
    year: 2026,
    image: 'assets/img/codeur.webp',
    description: 'Courte description du projet : son but, ce que tu as réalisé et ce que tu as appris.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://example.com/projet-4',
  },
  {
    title: 'Projet 5',
    type: 'Application PHP',
    year: 2026,
    image: 'assets/img/codeur.webp',
    description: 'Courte description du projet : son but, ce que tu as réalisé et ce que tu as appris.',
    techs: ['PHP', 'MySQL'],
    url: 'https://example.com/projet-5',
  },
  {
    title: 'Projet 6',
    type: 'Site web',
    year: 2026,
    image: 'assets/img/codeur.webp',
    description: 'Courte description du projet : son but, ce que tu as réalisé et ce que tu as appris.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://example.com/projet-6',
  },
];

/* ---------- Génération des cartes ---------- */
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

/* Thème par carte : clés possibles dans `theme` → variables CSS */
const THEME_VARS = {
  border:      ['--card-border'],                    // bordure
  bgLight:     ['--card-bg-light'],                  // couleur claire de l'intérieur
  bgDark:      ['--card-bg-dark'],                   // couleur foncée de l'intérieur
  solid:       ['--card-bg-light', '--card-bg-dark'],// intérieur uni (raccourci)
  accent:      ['--card-accent'],                    // titre + bouton
  accentLight: ['--card-accent-light'],              // dégradé du bouton
};

const themeStyle = (theme = {}) =>
  Object.entries(theme)
    .filter(([key]) => THEME_VARS[key])
    .flatMap(([key, value]) => THEME_VARS[key].map((v) => `${v}: ${escapeHtml(value)}`))
    .join('; ');

const renderHeader = (p) => `
  <div class="card-header">
    <span class="card-stage">PROJET</span>
    <h3 class="card-name">${escapeHtml(p.title)}</h3>
    <span class="card-hp"><small>An</small>${escapeHtml(p.year)}</span>
  </div>`;

const renderFooter = (index, total) => `
  <footer class="card-footer">
    <span class="card-illus">Illus. Léonin</span>
    <span class="card-number"><b class="card-reg">D</b>${index + 1}/${total}</span>
  </footer>`;

const renderProject = (p, index, total) => `
  <article class="project" style="${themeStyle(CARD_THEME)}; --deal-delay: ${index * 120}ms"
     aria-label="Projet ${escapeHtml(p.title)}">
    <div class="project-inner">

      <div class="card-face card-front">
        <div class="card-frame">
          <div class="card-shine"><div class="holo-glare"></div></div>
          ${renderHeader(p)}
          <div class="card-art">
            <img class="card-art-img" src="${escapeHtml(p.image)}" alt="Aperçu du projet ${escapeHtml(p.title)}" draggable="false" loading="lazy">
          </div>
          <div class="card-info">${escapeHtml(p.type)}</div>

          <section class="move">
            <div class="move-head"><h4 class="move-name">Description</h4></div>
            <p class="move-text">${escapeHtml(p.description)}</p>
            ${p.role ? `<p class="move-text move-role"><strong>Mon rôle :</strong> ${escapeHtml(p.role)}</p>` : ''}
          </section>

          <section class="move">
            <div class="move-head">
              <span class="move-tag move-tag-ability">Stack</span>
              <h4 class="move-name move-name-ability">Technologies</h4>
            </div>
            <ul class="project-tags">
              ${p.techs.map((t) => `<li class="project-tag">${escapeHtml(t)}</li>`).join('')}
            </ul>
          </section>

          <div class="project-actions">
            <a class="project-cta" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Voir le projet</a>
            ${p.codeUrl ? `<a class="project-cta project-cta-code" href="${escapeHtml(p.codeUrl)}" target="_blank" rel="noopener noreferrer">Voir le code</a>` : ''}
          </div>
          ${renderFooter(index, total)}
        </div>
      </div>

    </div>
  </article>`;

/* Une carte encore vide (lien d'exemple ou sans lien) n'est pas affichée.
   Pour la montrer, il suffit de mettre un vrai lien dans `url`. */
const isFilled = (p) => Boolean(p.url) && !p.url.includes('example.com');
const visibleProjects = projects.filter(isFilled);

const grid = document.getElementById('projects-grid');
grid.innerHTML = visibleProjects.map((p, i) => renderProject(p, i, visibleProjects.length)).join('');

/* Reflet holo qui suit la souris */
grid.querySelectorAll('.project').forEach((card) => {
  const glare = card.querySelector('.holo-glare');
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    glare.style.transform = `translate(${(e.clientX - rect.left) * -0.5}px, ${(e.clientY - rect.top) * -0.5}px)`;
  });
});

/* Les cartes apparaissent quand la grille arrive à l'écran */
new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    grid.classList.add('is-dealt');
    obs.disconnect();
  }
}, { threshold: 0.15 }).observe(grid);
