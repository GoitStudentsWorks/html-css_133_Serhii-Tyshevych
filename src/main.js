const menu = document.querySelector('#mobile-menu');
const openButton = document.querySelector('.header-btn-burger');
const closeButton = document.querySelector('.mobile-menu-btn');

if (menu && openButton && closeButton) {
  const setMenuState = isOpen => {
    menu.classList.toggle('is-open', isOpen);
    openButton.setAttribute('aria-expanded', String(isOpen));
  };

  openButton.addEventListener('click', () => {
    setMenuState(true);
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => {
    setMenuState(false);
    openButton.focus();
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuState(false);
      openButton.focus();
    }
  });
}
