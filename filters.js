const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button[data-filter]');
const projects = document.querySelectorAll('#project-list > [data-status]');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const project of projects) {
      project.hidden = filter !== 'all' && project.dataset.status !== filter;
    }
  });
}

filters.hidden = false;
