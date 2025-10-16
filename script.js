const API_URL = 'https://randomuser.me/api/?nat=us,gb,au,ca,id&inc=name,location,email,phone,picture,dob,registered,login&noinfo';

const avatar = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const titleEl = document.getElementById('title');
const infoGrid = document.getElementById('infoGrid');
const refreshBtn = document.getElementById('refreshBtn');
const emailBtn = document.getElementById('emailBtn');
const phoneBtn = document.getElementById('phoneBtn');
const mapsBtn = document.getElementById('mapsBtn');

async function fetchUser(){
  nameEl.textContent = 'Loading...';
  titleEl.textContent = 'Fetching random user data...';
  infoGrid.innerHTML = '';

  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const user = data.results[0];
    renderUser(user);
  } catch (error) {
    nameEl.textContent = 'Failed to fetch user 😢';
    titleEl.textContent = 'Check your connection or try again.';
  }
}

function renderUser(user){
  const fullName = `${capitalize(user.name.first)} ${capitalize(user.name.last)}`;
  const city = capitalize(user.location.city);
  const country = capitalize(user.location.country);
  const email = user.email;
  const phone = user.phone;
  const dob = new Date(user.dob.date).toLocaleDateString();
  const age = user.dob.age;

  avatar.src = user.picture.large;
  nameEl.textContent = fullName;
  titleEl.textContent = `${age} • ${city}, ${country}`;

  infoGrid.innerHTML = `
    <div class="info-row"><div class="info-label">Email</div><div class="info-value">${email}</div></div>
    <div class="info-row"><div class="info-label">Phone</div><div class="info-value">${phone}</div></div>
    <div class="info-row"><div class="info-label">Birth Date</div><div class="info-value">${dob}</div></div>
    <div class="info-row"><div class="info-label">Location</div><div class="info-value">${city}, ${country}</div></div>
    <div class="info-row"><div class="info-label">Username</div><div class="info-value">${user.login.username}</div></div>
  `;

  emailBtn.href = `mailto:${email}`;
  phoneBtn.href = `tel:${phone}`;
  mapsBtn.href = `https://www.google.com/maps/search/${encodeURIComponent(city + ', ' + country)}`;
}

function capitalize(str){ return str.charAt(0).toUpperCase() + str.slice(1); }

refreshBtn.addEventListener('click', fetchUser);
fetchUser();
