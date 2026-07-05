// Rolagem suave entre seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Função utilitária para criar elementos com classes
function el(tag, className, text){
  const node = document.createElement(tag);
  if(className) node.className = className;
  if(text !== undefined) node.textContent = text;
  return node;
}

// Carrega data.json e popula as seções
fetch('data.json')
  .then(r => {
    if(!r.ok) throw new Error('Falha ao carregar data.json');
    return r.json();
  })
  .then(data => {
    buildEntregas(data.releases || []);
    buildCerts(data.certifications || []);
    buildEstudos(data.studies || []);
  })
  .catch(err => {
    console.error(err);
    const entregas = document.getElementById('entregas-container');
    entregas.textContent = 'Erro ao carregar dados. Verifique data.json';
  });

/* Entregas */
function buildEntregas(releases){
  const container = document.getElementById('entregas-container');
  if(!releases.length){
    container.appendChild(el('p', '', 'Nenhuma release cadastrada.'));
    return;
  }

  releases.forEach(rel => {
    const relDetails = el('details');
    const relSummary = el('summary', '', rel.name || 'Release');
    relDetails.appendChild(relSummary);

    (rel.sprints || []).forEach(sprint => {
      const sprDetails = el('details');
      const sprSummary = el('summary', '', sprint.name || 'Sprint');
      sprDetails.appendChild(sprSummary);

      const projectGrid = el('div', 'project-grid');
      (sprint.projects || []).forEach(p => {
        const card = el('div', 'project-card');

        const img = document.createElement('img');
        img.src = p.image || 'https://via.placeholder.com/400x240?text=Projeto';
        img.alt = p.title || 'Projeto';
        img.onerror = function(){ this.src = 'https://via.placeholder.com/400x240?text=No+Image'; };

        const title = el('h4', '', p.title || 'Projeto');
        const desc = el('p', 'project-desc', p.description || '');
        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(desc);

        if(p.tags && p.tags.length){
          const tagList = el('div', 'tag-list');
          p.tags.forEach(tag => {
            const span = el('span', 'tag', tag);
            tagList.appendChild(span);
          });
          card.appendChild(tagList);
        }
		
		if (p.difficulty) {
		  const difficultyContainer = el('div', 'difficulty');
		  for (let i = 1; i <= 5; i++) {
			const star = el('span', 'star', i <= p.difficulty ? '★' : '☆');
			difficultyContainer.appendChild(star);
		  }
		  card.appendChild(difficultyContainer);
		}

        if(p.link){
          const link = el('a', 'project-link', 'Ver mais');
          link.href = p.link;
          link.target = "_blank";
          card.appendChild(link);
        }

        projectGrid.appendChild(card);
      });

      sprDetails.appendChild(projectGrid);
      relDetails.appendChild(sprDetails);
    });

    container.appendChild(relDetails);
  });
}

/* Certificações */
function buildCerts(certs){
  const container = document.getElementById('cert-container');
  if(!certs.length){
    container.appendChild(el('p', '', 'Nenhuma certificação cadastrada.'));
    return;
  }

  const grid = el('div', 'cert-grid');
  certs.forEach(cert => {
    const card = el('div', 'cert-card');
    const img = document.createElement('img');
    img.alt = cert.name || 'badge';
    img.src = cert.image || 'https://via.placeholder.com/80?text=Badge';
    img.onerror = function(){ this.src = 'https://via.placeholder.com/80?text=No+Img'; };
    const title = el('p', '', cert.name || '');
    card.appendChild(img);
    card.appendChild(title);
    grid.appendChild(card);
	if (typeof cert.progress !== "undefined") {
	  const progressBar = el('div', 'progress-bar');
	  const progressFill = el('div', 'progress-fill');
	  progressFill.style.width = cert.progress + "%";
	  progressBar.appendChild(progressFill);
	  card.appendChild(progressBar);
	}
  });

  container.appendChild(grid);
}

/* Estudos */
function buildEstudos(studies){
  const container = document.getElementById('estudos-container');
  if(!studies.length){
    container.appendChild(el('p', '', 'Nenhum estudo cadastrado.'));
    return;
  }

  studies.forEach(s => {
    const details = el('details');
    const summary = el('summary', '', s.topic || 'Tópico');
    details.appendChild(summary);

    const ul = el('ul');
    (s.subtopics || []).forEach(sub => {
      const li = el('li', '', sub);
      ul.appendChild(li);
    });

    details.appendChild(ul);
    container.appendChild(details);
  });
}
