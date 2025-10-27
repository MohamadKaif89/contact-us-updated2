const hamburger = document.querySelector('.hamburger');
  const mobilenav = document.querySelector('.mob-navbar-container');
  const closebtn = document.querySelector('.close-x-button');

  hamburger.addEventListener('click', () => {
    mobilenav.classList.add('active');
    hamburger.style.display = 'none';
  });

  closebtn.addEventListener('click', () => {
    mobilenav.classList.remove('active');
    hamburger.style.display = 'block';
  });

