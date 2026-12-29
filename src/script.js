// Smooth scrolling for navigation links

export function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// Get current year for footer

export function getCurrentYear() {
  return new Date().getFullYear();
}


// Validate email address

export function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);
}


// Open external links safely

export function openExternalLink(url) {
  if (url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}