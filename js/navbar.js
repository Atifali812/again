
    document.addEventListener("DOMContentLoaded", () => {
      const menuToggle = document.getElementById("menu-toggle");
      const sidebar = document.getElementById("sidebar");
      const closeBtn = document.getElementById("close-btn");
      
      menuToggle.addEventListener("click", () => {
        sidebar.classList.add("active");
        document.body.style.overflow = "hidden";
      });
      
      closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
        document.body.style.overflow = "auto";
      });
      
      // Handle dropdowns on desktop
      const dropdowns = document.querySelectorAll(".has-dropdown, .has-mega-menu");
      dropdowns.forEach(item => {
        item.addEventListener("mouseenter", () => {
          item.classList.add("active");
        });
        item.addEventListener("mouseleave", () => {
          item.classList.remove("active");
        });
      });
      
      // Handle mobile dropdowns
      const mobileDropdownToggles = document.querySelectorAll(".has-dropdown-mobile > a");
      mobileDropdownToggles.forEach(toggle => {
        toggle.addEventListener("click", (e) => {
          e.preventDefault();
          const parentLi = toggle.parentElement;
          parentLi.classList.toggle("active");
        });
      });
      
      // Handle mobile sub-dropdowns
      const mobileSubDropdownToggles = document.querySelectorAll(".mega-menu-mobile-list > li > a");
      mobileSubDropdownToggles.forEach(toggle => {
        toggle.addEventListener("click", (e) => {
          // Check if there is a sub-dropdown to toggle
          if (toggle.nextElementSibling && toggle.nextElementSibling.classList.contains('sub-dropdown-mobile')) {
            e.preventDefault();
            const parentLi = toggle.parentElement;
            parentLi.classList.toggle("active");
            // Rotate the icon
            const icon = toggle.querySelector('.sub-dropdown-icon-mobile');
            if (icon) {
              icon.classList.toggle('rotate');
            }
          }
        });
      });
    });
