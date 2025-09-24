// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Handle play button click
  const playButton = document.querySelector('.play-button');
  if (playButton) {
    playButton.addEventListener('click', function() {
      // Here you would typically trigger a video player
      alert('Video player would start here');
    });
  }

  // Handle like button interaction
  const likeButtons = document.querySelectorAll('.card-footer .btn:first-child');
  likeButtons.forEach(button => {
    button.addEventListener('click', function() {
      const icon = this.querySelector('i');
      const count = this.textContent.trim().split(' ')[1];
      
      if (icon.classList.contains('bi-hand-thumbs-up')) {
        icon.classList.remove('bi-hand-thumbs-up');
        icon.classList.add('bi-hand-thumbs-up-fill');
        this.innerHTML = `<i class="bi bi-hand-thumbs-up-fill me-1"></i> ${parseInt(count) + 1}`;
        this.classList.add('text-success');
      } else {
        icon.classList.remove('bi-hand-thumbs-up-fill');
        icon.classList.add('bi-hand-thumbs-up');
        this.innerHTML = `<i class="bi bi-hand-thumbs-up me-1"></i> ${parseInt(count) - 1}`;
        this.classList.remove('text-success');
      }
    });
  });

  // Mobile navigation toggle
  const mobileMenuToggle = document.querySelector('.navbar-toggler');
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      document.querySelector('.navbar-collapse').classList.toggle('show');
    });
  }

  // Smooth scrolling for sidebar links
  const sidebarLinks = document.querySelectorAll('.left-sidebar .nav-link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 90,
          behavior: 'smooth'
        });
      }
    });
  });

  // Sidebar category toggles
  const sidebarCategories = document.querySelectorAll('.sidebar-category');
  sidebarCategories.forEach(category => {
    category.addEventListener('click', function() {
      const icon = this.querySelector('i');
      icon.classList.toggle('bi-chevron-down');
      icon.classList.toggle('bi-chevron-up');
      
      // Here you would toggle visibility of category items
      // This is a placeholder for that functionality
    });
  });
});