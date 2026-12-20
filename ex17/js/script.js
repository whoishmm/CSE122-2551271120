const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const form = document.getElementById("register-form");
const fields = {
  fullname: {
    input: document.getElementById("fullname"),
    msg: document.getElementById("fullname-msg"),
    check(value) {
      if (value.trim() === "") {
        return "✗ Họ và tên không được trống";
      }
      return null;
    },
  },
  email: {
    input: document.getElementById("email"),
    msg: document.getElementById("email-msg"),
    check(value) {
      if (!EMAIL_REGEX.test(value.trim())) {
        return "✗ Email không hợp lệ";
      }
      return null;
    },
  },
  password: {
    input: document.getElementById("password"),
    msg: document.getElementById("password-msg"),
    check(value) {
      if (value.length < 6) {
        return "✗ Mật khẩu phải có ít nhất 6 ký tự";
      }
      return null;
    },
  },
  confirm: {
    input: document.getElementById("confirm"),
    msg: document.getElementById("confirm-msg"),
    check(value) {
      if (value !== fields.password.input.value) {
        return "✗ Xác nhận mật khẩu không khớp";
      }
      return null;
    },
  },
};

const note = document.getElementById("form-note");

function validateField(key) {
  const field = fields[key];
  const error = field.check(field.input.value);
  field.input.classList.remove("valid", "invalid");
  field.msg.classList.remove("ok");
  if (error === null) {
    field.input.classList.add("valid");
    field.msg.textContent = "✓ Hợp lệ";
    field.msg.classList.add("ok");
    return true;
  }
  field.input.classList.add("invalid");
  field.msg.textContent = error;
  return false;
}

Object.keys(fields).forEach((key) => {
  fields[key].input.addEventListener("input", () => {
    validateField(key);
    if (key === "password" && fields.confirm.input.value !== "") {
      validateField("confirm");
    }
  });
});

form.addEventListener("submit", (event) => {
  const results = Object.keys(fields).map(validateField);
  if (results.includes(false)) {
    event.preventDefault();
    note.textContent = "Vui lòng sửa các lỗi trước khi gửi.";
    note.classList.remove("ok");
    return;
  }
  note.textContent = "✓ Biểu mẫu hợp lệ, dữ liệu được gửi đi.";
  note.classList.add("ok");
});
