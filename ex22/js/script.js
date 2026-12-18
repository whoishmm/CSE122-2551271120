const toggle = document.getElementById('toggle');
const label = document.querySelector('.switch-label');
const note = document.getElementById('note');

function applyTheme() {
  if (toggle.checked) {
    document.body.classList.add('toi');
    label.textContent = 'Tối';
    note.textContent = 'Đây là giao diện ở chế độ TỐI (đang bật).';
  } else {
    document.body.classList.remove('toi');
    label.textContent = 'Sáng';
    note.textContent = 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }
}

toggle.addEventListener('change', applyTheme);
applyTheme();
