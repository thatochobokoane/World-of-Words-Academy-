// World Words Academy — Interactive Menus, Marginalia, Faculty Filters & Enrolment
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Hero Expanding Menus
  const expanders = document.querySelectorAll('.expander-item');
  expanders.forEach(item => {
    const trigger = item.querySelector('.expander-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        expanders.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // Floating Marginalia Dismiss
  const closeMarginalia = document.querySelector('.marginalia-close');
  const marginaliaBox = document.querySelector('.floating-marginalia');
  if (closeMarginalia && marginaliaBox) {
    closeMarginalia.addEventListener('click', () => {
      marginaliaBox.style.display = 'none';
    });
  }

  // Filter Pills (Academics & Faculty)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-filter');
        filterCards.forEach(card => {
          if (target === 'all' || card.getAttribute('data-category').includes(target)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Enrolment Form Submission Feedback
  const enrolForm = document.getElementById('wwaEnrolForm');
  const formFeedback = document.getElementById('enrolFeedback');
  if (enrolForm && formFeedback) {
    enrolForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('applicantName').value.trim() || 'Fellow Wordsmith';
      const track = document.getElementById('applicantTrack').value;
      formFeedback.style.display = 'block';
      formFeedback.innerHTML = `<strong>Dossier Logged for ${name}:</strong> Your 2027 Bridge &amp; Conservatory application for <em>${track}</em> has been stamped by the Admissions Press. Expect an audition prompt within 48 hours.`;
      enrolForm.reset();
    });
  }
});
