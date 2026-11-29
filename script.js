(() => {
  const aboutButton = document.querySelector('[data-open-about]');
  const aboutDialog = document.querySelector('#about-dialog');
  aboutButton.addEventListener('click', () => aboutDialog.showModal());
  aboutDialog.querySelector('[data-close-about]').addEventListener('click', () => aboutDialog.close());

  const contactForm = document.querySelector('#contact-form');
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const projectType = fields.get('projectType') || 'Video editing';
    const subject = `Portfolio inquiry — ${projectType}`;
    const body = `${fields.get('message')}\n\n${fields.get('name')}\n${fields.get('email')}`;
    const recipient = contactForm.getAttribute('action');
    window.location.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const projects = portfolioProjects.map((project) => ({
    ...project,
    video: resolvePortfolioVideo(project),
  }));
  const featuredProjects = projects.filter((project) => project.featured);
  const featured = featuredProjects.length ? featuredProjects : projects.slice(0, 3);
  const projectIndex = document.querySelector('#project-index');
  const projectTemplate = document.querySelector('#project-template');
  const workFilters = document.querySelector('#work-filters');
  const workEmpty = document.querySelector('#work-empty');

  if (!projects.length) {
    document.querySelectorAll('#featured, a[href="#featured"]').forEach((item) => { item.hidden = true; });
    workEmpty.hidden = false;
    return;
  }

  const projectImage = document.querySelector('.project-image');
  const projectTitle = document.querySelector('#project-title');
  const projectType = document.querySelector('#project-type');
  const projectDuration = document.querySelector('#project-duration');
  const projectDescription = document.querySelector('#project-description');
  const projectMediaLabel = document.querySelector('#project-media-label');
  const previousButton = document.querySelector('#previous-project');
  const nextButton = document.querySelector('#next-project');
  const viewButton = document.querySelector('#view-project');
  const featuredStill = document.querySelector('#featured-still');
  const featureMedia = featuredStill.parentElement;
  const featuredPlay = featuredStill.querySelector('.screen-play');
  const featuredPicker = document.querySelector('#featured-picker');

  const dialog = document.querySelector('#project-dialog');
  const dialogImage = document.querySelector('#dialog-image');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogDescription = document.querySelector('#dialog-description');
  const dialogType = document.querySelector('#dialog-type');
  const dialogVideo = document.querySelector('#dialog-video');
  const dialogFrame = document.querySelector('#dialog-frame');
  const dialogExternal = document.querySelector('#dialog-external');
  let activeIndex = 0;
  let dialogTrigger = viewButton;

  function setPoster(image, project, describe) {
    image.hidden = !project.image;
    if (project.image) image.src = project.image;
    else image.removeAttribute('src');
    image.alt = describe ? project.imageAlt || '' : '';
  }

  function renderFeatured(index, rememberSelection = true) {
    activeIndex = index;
    const project = featured[index];
    const action = project.video ? 'Watch video' : 'View still';

    setPoster(projectImage, project, true);
    featureMedia.toggleAttribute('data-portrait', Boolean(project.portrait));
    projectTitle.textContent = project.title;
    projectType.textContent = project.type;
    projectDuration.textContent = project.duration || '';
    projectDuration.hidden = !project.duration;
    projectDescription.textContent = project.description || '';
    projectDescription.hidden = !project.description;
    projectMediaLabel.hidden = !project.isSample;
    featuredPlay.hidden = !project.video;
    viewButton.textContent = action;
    viewButton.setAttribute('aria-label', `${action}: ${project.title}`);
    featuredStill.setAttribute('aria-label', `${action}: ${project.title}`);
    pickerButtons.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });

    if (rememberSelection && window.location.protocol !== 'file:') {
      const url = new URL(window.location.href);
      url.searchParams.set('project', project.slug);
      window.history.replaceState(window.history.state, '', url);
    }
  }

  function indexFromUrl() {
    const slug = new URLSearchParams(window.location.search).get('project');
    return Math.max(0, featured.findIndex((project) => project.slug === slug));
  }

  function moveFeatured(offset) {
    renderFeatured((activeIndex + offset + featured.length) % featured.length);
  }

  function openProject(project, trigger) {
    const { video } = project;
    dialogTrigger = trigger;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description || '';
    dialogDescription.hidden = !project.description;
    dialogType.textContent = project.isSample ? `${project.type} / Concept still` : project.type;
    dialogVideo.hidden = video?.kind !== 'video';
    dialogFrame.hidden = !video || video.kind === 'video';
    dialogExternal.hidden = !video?.externalUrl;
    if (video?.externalUrl) dialogExternal.href = video.externalUrl;

    if (video?.kind === 'video') {
      dialogVideo.src = video.url;
      dialogVideo.poster = project.image || '';
    } else if (video) {
      dialogFrame.title = `${project.title} video player`;
      dialogFrame.src = video.url;
    }
    if (video) dialogImage.hidden = true;
    else setPoster(dialogImage, project, true);

    dialog.showModal();
  }

  const pickerButtons = featured.map((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'featured-option';
    const image = document.createElement('img');
    setPoster(image, project, false);
    const label = document.createElement('span');
    label.textContent = project.title;
    button.append(image, label);
    button.addEventListener('click', () => renderFeatured(index));
    featuredPicker.append(button);
    return button;
  });

  const indexProjects = projects.filter((project) => project.showInIndex !== false);
  const cards = indexProjects.map((project) => {
    const card = projectTemplate.content.firstElementChild.cloneNode(true);
    card.toggleAttribute('data-portrait', Boolean(project.portrait));
    setPoster(card.querySelector('img'), project, false);
    card.querySelector('.card-play').hidden = !project.video;
    card.querySelector('.card-title').textContent = project.title;
    const cardType = card.querySelector('.card-type');
    cardType.textContent = project.isSample ? `${project.type} · Concept still` : project.type;
    card.addEventListener('click', () => openProject(project, card));
    projectIndex.append(card);
    return { card, category: project.category || project.type };
  });
  workEmpty.hidden = cards.length > 0;

  const categories = [...new Set(cards.map(({ category }) => category).filter(Boolean))];
  if (categories.length > 1) {
    for (const category of ['', ...categories]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = category || 'All work';
      button.setAttribute('aria-pressed', String(!category));
      button.addEventListener('click', () => {
        for (const filter of workFilters.querySelectorAll('button')) {
          filter.setAttribute('aria-pressed', String(filter === button));
        }
        for (const entry of cards) entry.card.hidden = Boolean(category && entry.category !== category);
      });
      workFilters.append(button);
    }
    workFilters.hidden = false;
  }

  if (featured.length < 2) {
    previousButton.parentElement.hidden = true;
    featuredPicker.hidden = true;
  }
  previousButton.addEventListener('click', () => moveFeatured(-1));
  nextButton.addEventListener('click', () => moveFeatured(1));
  viewButton.addEventListener('click', () => openProject(featured[activeIndex], viewButton));
  featuredStill.addEventListener('click', () => openProject(featured[activeIndex], featuredStill));

  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialogVideo.hasAttribute('src')) {
      dialogVideo.pause();
      dialogVideo.removeAttribute('src');
      dialogVideo.load();
    }
    dialogFrame.removeAttribute('src');
    dialogExternal.removeAttribute('href');
    dialogTrigger.focus();
  });

  renderFeatured(indexFromUrl(), false);
  window.addEventListener('popstate', () => renderFeatured(indexFromUrl(), false));
})();
