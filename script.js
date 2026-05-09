// SCROLL ANIMATIONS

const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', revealSections);

function revealSections(){

  reveals.forEach(section => {

    const revealTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(revealTop < windowHeight - 100){
      section.classList.add('active');
    }

  });

}

revealSections();

// TRANSLATIONS

function setLanguage(language){

  const elements = document.querySelectorAll('[data-en]');

  elements.forEach(element => {

    if(language === 'en'){
      element.textContent = element.dataset.en;
    }

    if(language === 'fr'){
      element.textContent = element.dataset.fr;
    }

    if(language === 'ar'){
      element.textContent = element.dataset.ar;
    }

  });

}

// ADMIN DASHBOARD

const adminForm = document.getElementById('admin-form');

if(adminForm){

  adminForm.addEventListener('submit', e => {

    e.preventDefault();

    alert('Menu item added successfully');

    adminForm.reset();

  });

}