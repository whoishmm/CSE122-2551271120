const THU = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy",
];

const el = {
  year: document.getElementById("year"),
  month: document.getElementById("month"),
  day: document.getElementById("day"),
  weekday: document.getElementById("weekday"),
  greeting: document.getElementById("greeting"),
  form: document.getElementById("form-date"),
  ngay: document.getElementById("ngay"),
  thang: document.getElementById("thang"),
  nam: document.getElementById("nam"),
  error: document.getElementById("error"),
};

function loiChao(gio) {
  if (gio >= 5 && gio < 11) {
    return "Chào buổi sáng!";
  }
  if (gio >= 11 && gio < 13) {
    return "Chào buổi trưa!";
  }
  if (gio >= 13 && gio < 19) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối!";
}

function taoNgay(ngay, thang, nam) {
  if (
    !Number.isInteger(ngay) ||
    !Number.isInteger(thang) ||
    !Number.isInteger(nam)
  ) {
    return null;
  }
  if (thang < 1 || thang > 12 || nam < 1 || nam > 9999) {
    return null;
  }
  const date = new Date(nam, thang - 1, ngay);
  const hopLe =
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay;
  return hopLe ? date : null;
}

function inLich(date) {
  el.year.textContent = String(date.getFullYear());
  el.month.textContent = "Tháng " + (date.getMonth() + 1);
  el.day.textContent = String(date.getDate());
  el.weekday.textContent = THU[date.getDay()];
}

el.form.addEventListener("submit", function (event) {
  event.preventDefault();
  const date = taoNgay(
    Number(el.ngay.value),
    Number(el.thang.value),
    Number(el.nam.value),
  );
  if (date === null) {
    el.error.textContent = "Ngày không hợp lệ, vui lòng nhập lại.";
    return;
  }
  el.error.textContent = "";
  inLich(date);
});

function khoiDong() {
  const macDinh = taoNgay(
    Number(el.ngay.value),
    Number(el.thang.value),
    Number(el.nam.value),
  );
  inLich(macDinh === null ? new Date() : macDinh);
  el.greeting.textContent = loiChao(new Date().getHours());
}

khoiDong();
