import { prepareToastMessage } from './effectsLogic.js';

const SLOTS = [
  { id: 'S-1', doctor: 'Dr. Elena Rostova', dept: 'Cardiology', time: '09:30 AM' },
  { id: 'S-2', doctor: 'Dr. Marcus Chen', dept: 'Neurology', time: '10:45 AM' },
  { id: 'S-3', doctor: 'Dr. Priya Nair', dept: 'Pediatrics', time: '12:00 PM' },
  { id: 'S-4', doctor: 'Dr. Vikram Sethi', dept: 'Orthopedics', time: '02:15 PM' }
];

const grid = document.getElementById('slots-grid');
const refreshBtn = document.getElementById('simulate-load-btn');
const toastPanel = document.getElementById('toast-panel');
const toastText = document.getElementById('toast-text');
let toastTimer = null;

function showToast(msg) {
  const res = prepareToastMessage(msg);
  if (!res.valid || !toastPanel || !toastText) return;
  toastText.textContent = res.text;
  toastPanel.classList.add('show');
  toastPanel.setAttribute('aria-hidden', 'false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastPanel.classList.remove('show');
    toastPanel.setAttribute('aria-hidden', 'true');
  }, 2600);
}

function renderSlots() {
  if (!grid) return;
  grid.innerHTML = SLOTS.map(
    (s) => `
    <article class="slot-card">
      <h3>${s.doctor}</h3>
      <p class="slot-meta">${s.dept} • ${s.time}</p>
      <button class="btn-micro book-btn" data-doc="${s.doctor}" style="margin-top:0.65rem;">Book Slot</button>
    </article>`
  ).join('');

  grid.querySelectorAll('.book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Appointment requested with ${btn.getAttribute('data-doc')}`);
    });
  });
}

function simulateLoading() {
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 4 }, () => '<div class="skeleton" aria-hidden="true"></div>').join('');
  setTimeout(() => {
    renderSlots();
    showToast('Available slots refreshed');
  }, 550);
}

refreshBtn?.addEventListener('click', simulateLoading);
renderSlots();
