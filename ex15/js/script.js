const exprEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keysEl = document.getElementById("keys");

let expr = "";
let justDone = false;
let doneShown = "";

const TOAN_TU = "+-*/%";

function isOperator(k) {
  return TOAN_TU.indexOf(k) !== -1;
}

function laTruDonVi(v, i) {
  return v === "-" && (i === 0 || "+-*/(".indexOf(expr[i - 1]) !== -1);
}

function kiTuCuoi() {
  return expr.charAt(expr.length - 1);
}

function demKieu(s, mo, dong) {
  let n = 0;
  for (const k of s) {
    if (k === mo) {
      n++;
    } else if (k === dong) {
      n--;
    }
  }
  return n;
}

function soDangTao() {
  let s = "";
  for (let i = expr.length - 1; i >= 0; i--) {
    const k = expr.charAt(i);
    if (/[0-9.]/.test(k)) {
      s = k + s;
    } else {
      break;
    }
  }
  return s;
}

function doUuTien(k) {
  if ("+-".indexOf(k) !== -1) {
    return 1;
  }
  if ("*/%".indexOf(k) !== -1) {
    return 2;
  }
  return 0;
}

function toanTuTrongNgoacNhat() {
  let viTriMo = -1;
  let n = 0;
  for (let i = 0; i < expr.length; i++) {
    const k = expr.charAt(i);
    if (k === "(") {
      n++;
      viTriMo = i;
    } else if (k === ")") {
      n--;
    }
  }
  if (viTriMo === -1 || n <= 0) {
    return "";
  }
  let op = "";
  for (let i = viTriMo + 1; i < expr.length; i++) {
    const k = expr.charAt(i);
    if (isOperator(k)) {
      op = k;
    }
  }
  return op;
}

function pretty(s) {
  return s.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
}

function tokenHoa(s) {
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const k = s.charAt(i);
    if (k === " ") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(k)) {
      let num = "";
      let dau = 0;
      while (i < s.length && /[0-9.]/.test(s.charAt(i))) {
        if (s.charAt(i) === ".") {
          dau++;
          if (dau > 1) {
            throw new Error("cú pháp");
          }
        }
        num += s.charAt(i);
        i++;
      }
      if (num === "." || !/[0-9]/.test(num)) {
        throw new Error("cú pháp");
      }
      tokens.push({ loai: "so", giaTri: Number(num) });
      continue;
    }
    if ("+-*/%()".indexOf(k) !== -1) {
      tokens.push({ loai: "kt", giaTri: k });
      i++;
      continue;
    }
    throw new Error("cú pháp");
  }
  return tokens;
}

function phanTich(s) {
  const tokens = tokenHoa(s);
  let viTri = 0;

  function xem() {
    return tokens[viTri];
  }

  function laToanTu(cacKy) {
    const t = xem();
    return Boolean(t) && t.loai === "kt" && cacKy.indexOf(t.giaTri) !== -1;
  }

  function biecKy(tu) {
    if (!laToanTu(tu)) {
      throw new Error("cú pháp");
    }
    viTri++;
  }

  function bieuThuc() {
    let kq = hangTu();
    while (laToanTu("+-")) {
      const op = xem().giaTri;
      viTri++;
      const p = hangTu();
      kq = op === "+" ? kq + p : kq - p;
    }
    return kq;
  }

  function hangTu() {
    let kq = thuaSo();
    while (laToanTu("*/%")) {
      const op = xem().giaTri;
      viTri++;
      const p = thuaSo();
      if (op === "*") {
        kq *= p;
      } else if (op === "/") {
        if (p === 0) {
          throw new Error("chia0");
        }
        kq /= p;
      } else {
        if (p === 0) {
          throw new Error("chia0");
        }
        kq %= p;
      }
    }
    return kq;
  }

  function thuaSo() {
    if (laToanTu("+-")) {
      const dau = xem().giaTri;
      viTri++;
      const g = thuaSo();
      return dau === "-" ? -g : g;
    }
    return toSo();
  }

  function toSo() {
    if (xem() && xem().loai === "kt" && xem().giaTri === "(") {
      biecKy("(");
      const g = bieuThuc();
      biecKy(")");
      return g;
    }
    const t = xem();
    if (!t || t.loai !== "so") {
      throw new Error("cú pháp");
    }
    viTri++;
    return t.giaTri;
  }

  const ketQua = bieuThuc();
  if (viTri !== tokens.length) {
    throw new Error("cú pháp");
  }
  return ketQua;
}

function dinhDang(n) {
  if (!Number.isFinite(n)) {
    throw new Error("cú pháp");
  }
  const round = Number(n.toPrecision(12));
  const s = String(round);
  return s.length > 14 ? round.toExponential(6) : s;
}

function tinh(s) {
  if (s.trim() === "") {
    return null;
  }
  let tam = s;
  const thieu = demKieu(s, "(", ")");
  if (thieu > 0) {
    tam += ")".repeat(thieu);
  }
  return dinhDang(phanTich(tam));
}

function hien() {
  exprEl.textContent =
    justDone && doneShown !== "" ? doneShown : pretty(expr) || "\u00A0";
}

function hienKetQua(giaTri, loi) {
  resultEl.classList.toggle("is-error", Boolean(loi));
  resultEl.textContent = loi || giaTri;
}

function bamSo(k) {
  if (justDone) {
    expr = "";
    justDone = false;
    doneShown = "";
  } else if (kiTuCuoi() === ")") {
    expr += "*";
  }
  expr += k;
}

function bamDauCham() {
  if (justDone) {
    expr = "";
    justDone = false;
    doneShown = "";
  }
  if (kiTuCuoi() === ")") {
    expr += "*0.";
    return true;
  }
  const dang = soDangTao();
  if (dang.indexOf(".") !== -1) {
    return false;
  }
  if (dang === "") {
    expr += "0.";
  } else {
    expr += ".";
  }
  return true;
}

function bamToanTu(k) {
  if (justDone) {
    justDone = false;
    doneShown = "";
  }
  const cuoi = kiTuCuoi();
  if (expr === "") {
    if (k === "-") {
      expr = "-";
      return true;
    }
    return false;
  }
  if (isOperator(cuoi)) {
    const vi = expr.length - 1;
    if (laTruDonVi(cuoi, vi)) {
      return false;
    }
    if (k === "-") {
      expr += "-";
      return true;
    }
    expr = expr.slice(0, -1) + k;
    return true;
  }
  if (cuoi === "(") {
    if (k === "-") {
      expr += "-";
      return true;
    }
    return false;
  }
  const mo = demKieu(expr, "(", ")");
  if (mo > 0 && /[0-9.)]/.test(cuoi)) {
    const opTrong = toanTuTrongNgoacNhat();
    if (opTrong !== "" && doUuTien(k) >= doUuTien(opTrong)) {
      expr += ")" + k;
      return true;
    }
  }
  expr += k;
  return true;
}

function bamNgoac() {
  if (justDone) {
    justDone = false;
    doneShown = "";
  }
  const cuoi = kiTuCuoi();
  const canDong = demKieu(expr, "(", ")") > 0 && /[0-9.)]/.test(cuoi);
  if (canDong) {
    expr += ")";
    return true;
  }
  if (expr === "" || isOperator(cuoi) || cuoi === "(") {
    expr += "(";
    return true;
  }
  if (/[0-9.)]/.test(cuoi)) {
    expr += "*(";
    return true;
  }
  return false;
}

function bamBang() {
  if (expr === "") {
    return;
  }
  try {
    const kq = tinh(expr);
    if (kq === null) {
      return;
    }
    doneShown = pretty(expr);
    justDone = true;
    expr = kq.indexOf("e") === -1 ? kq : "";
    hienKetQua(kq, "");
    return;
  } catch (err) {
    hienKetQua("", err.message === "chia0" ? "Lỗi: chia cho 0" : "Lỗi cú pháp");
    justDone = false;
    return;
  }
}

keysEl.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (nut === null) {
    return;
  }
  const k = nut.dataset.key;
  let thayDoi = true;
  if (k === "C") {
    expr = "";
    justDone = false;
    doneShown = "";
    resultEl.classList.remove("is-error");
    resultEl.textContent = "0";
  } else if (k === "=") {
    bamBang();
    thayDoi = false;
  } else if (/[0-9]/.test(k)) {
    bamSo(k);
  } else if (k === ".") {
    thayDoi = bamDauCham();
  } else if (isOperator(k)) {
    thayDoi = bamToanTu(k);
  } else if (k === "(") {
    thayDoi = bamNgoac();
  }
  if (thayDoi && k !== "C" && k !== "=") {
    try {
      const kq = tinh(expr);
      if (kq !== null) {
        hienKetQua(kq, "");
      }
    } catch (err) {
      if (err.message === "chia0") {
        hienKetQua("", "Lỗi: chia cho 0");
      }
    }
  }
  hien();
});

hien();
