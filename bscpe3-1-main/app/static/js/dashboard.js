const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const money = (value) => `PHP ${Number(value).toFixed(2)}`;

function reminderMarkup(task) { return `<article class="announcement-item ${task.completed ? 'completed' : ''}"><div class="announcement-meta"><span>${new Date(task.deadline).toLocaleDateString()}</span><span>${escapeHtml(task.course)}</span></div><h3>${escapeHtml(task.title)}</h3><div class="rich-content">${task.description || ''}</div><button type="button" class="button button-primary" data-complete-task="${task.id}" data-completed="${task.completed ? 'false' : 'true'}">${task.completed ? 'Mark as not done' : 'Mark as done'}</button></article>`; }

function renderDashboard(data) {
  $('#dashboardBalance').textContent = money(data.balance);
  $('#announcementFeed').innerHTML = data.reminders.length ? data.reminders.map(reminderMarkup).join('') : '<p class="muted">No reminders yet.</p>';
  setupCollapsibleRichContent($('#announcementFeed'));
  $('#upcomingDeadlines').innerHTML = data.deadlines.length ? data.deadlines.map(reminderMarkup).join('') : '<p class="muted">No upcoming deadlines.</p>';
}

async function loadDashboard() {
  const response = await fetch('/api/dashboard');
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Unable to load dashboard');
  renderDashboard(data);
}

document.querySelectorAll('[data-close]').forEach((button) => { button.onclick = () => { $(`#${button.dataset.close}`).hidden = true; }; });
$('#announcementFeed').onclick = async (event) => { const button = event.target.closest('[data-complete-task]'); if (!button) return; button.disabled = true; const response = await fetch(`/api/tasks/${button.dataset.completeTask}/complete`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed: button.dataset.completed === 'true' }) }); if (!response.ok) button.disabled = false; else await loadDashboard(); };
loadDashboard().catch((error) => { $('#announcementFeed').innerHTML = `<p class="form-error">${escapeHtml(error.message)}</p>`; });
