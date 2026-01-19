// Show selected section and hide others
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.remove('active');
  });

  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.classList.add('active');
  }
}

// Test JavaScript button on Home section
function showMessage() {
  alert("JavaScript is working correctly!");
}

// Toggle light/dark theme
function toggleTheme() {
  const body = document.body;

  if (body.classList.contains('dark-theme')) {
    body.classList.remove('dark-theme');
  } else {
    body.classList.add('dark-theme');
  }
}

// Contact form validation
function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const result = document.getElementById('result');

  if (name === "" || email === "" || message === "") {
    result.style.color = "red";
    result.textContent = "Please fill in all fields.";
    return false;
  }

  // Simple email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    result.style.color = "red";
    result.textContent = "Please enter a valid email address.";
    return false;
  }

  result.style.color = "green";
  result.textContent = "Form submitted successfully!";
  return false; // Prevent actual form submission (demo purpose)
}

