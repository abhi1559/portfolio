const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// --- EDIT YOUR INTERNSHIPS HERE ---
// Copy and paste a { ... } block inside the brackets to add a new internship.
const internships = [
  {
    company: "1Stop.ai, Bengaluru",
    badge: "2 Months",
    role: "Summer Intern – Educational Technology Division",
    points: [
      "Gained practical exposure to technology-based development and project-oriented work.",
      "Applied technical knowledge and problem-solving skills in an internship environment."
    ]
  },
  {
    company: "SystemTron",
    badge: "ML Intern",
    role: "Machine Learning Internship",
    points: [
      "Worked on a Movie Rating Prediction project using Python and machine learning techniques.",
      "Practiced data preprocessing, data analysis, visualization, model development, and evaluation."
    ]
  }
];

const internshipList = document.getElementById('internshipList');
internships.forEach(item => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-header">
      <h3>${item.company}</h3>
      <span class="badge">${item.badge}</span>
    </div>
    <p class="role">${item.role}</p>
    <ul>
      ${item.points.map(point => `<li>${point}</li>`).join('')}
    </ul>
  `;
  internshipList.appendChild(card);
});

// --- EDIT YOUR CERTIFICATES HERE ---
// To add a new certificate, add a new line inside the brackets below.
// You can also add a link (or leave link empty "" if you don't have one).
const certificates = [
  { title: "NPTEL – Internet of Things (IoT)", link: "" },
  { title: "Infosys Springboard – Machine Learning using Python", link: "" },
  { title: "Infosys Springboard – Java Programming Fundamentals", link: "" },
  { title: "Infosys Springboard – Data Visualization", link: "" }
];

const certList = document.getElementById('certList');
certificates.forEach(cert => {
  const li = document.createElement('li');
  if (cert.link) {
    li.innerHTML = `<a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-link">${cert.title} &#8599;</a>`;
  } else {
    li.textContent = cert.title;
  }
  certList.appendChild(li);
});