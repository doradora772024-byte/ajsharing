const STORAGE_KEY = 'dailyReminderAppData';
const messageInput = document.getElementById('message');
const timeInput = document.getElementById('time');
const form = document.getElementById('reminderForm');
const currentReminder = document.getElementById('currentReminder');
const clearBtn = document.getElementById('clearBtn');
const testBtn = document.getElementById('testBtn');

let lastTriggeredDate = null;

function loadReminder() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (!saved) return;
  messageInput.value = saved.message;
  timeInput.value = saved.time;
  updateStatus(saved);
}

function saveReminder(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  updateStatus(data);
}

function updateStatus(data) {
  currentReminder.textContent = `${data.message} at ${data.time} (daily)`;
}

function triggerReminder(message) {
  alert(`🔔 Reminder: ${message}`);
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Daily Reminder', { body: message });
  }
}

function checkReminder() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (!saved) return;
  const now = new Date();
  const hhmm = now.toTimeString().slice(0, 5);
  const today = now.toISOString().slice(0, 10);

  if (hhmm === saved.time && lastTriggeredDate !== today) {
    lastTriggeredDate = today;
    triggerReminder(saved.message);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = { message: messageInput.value.trim(), time: timeInput.value };
  if (!data.message || !data.time) return;
  saveReminder(data);
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
});

clearBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  messageInput.value = '';
  timeInput.value = '';
  currentReminder.textContent = 'No reminder set yet.';
  lastTriggeredDate = null;
});

testBtn.addEventListener('click', () => {
  const message = messageInput.value.trim() || 'This is your daily reminder.';
  triggerReminder(message);
});

loadReminder();
setInterval(checkReminder, 1000);
