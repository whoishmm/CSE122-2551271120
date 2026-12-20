const o = {
h1: document.getElementById("h1"),
h2: document.getElementById("h2"),
m1: document.getElementById("m1"),
m2: document.getElementById("m2"),
s1: document.getElementById("s1"),
s2: document.getElementById("s2"),
greeting: document.getElementById("greeting")
};

function anhSo(chuSo) {
return "images/0" + chuSo + ".gif";
}

function capNhatCap(imgChuc, imgDon, so) {
const chuoi = String(so).padStart(2, "0");
imgChuc.src = anhSo(Number(chuoi.charAt(0)));
imgDon.src = anhSo(Number(chuoi.charAt(1)));
}

function loiChao(gio) {
if (gio >= 5 && gio < 11) {
return "Chào buổi sáng";
}
if (gio >= 11 && gio < 13) {
return "Chào buổi trưa";
}
if (gio >= 13 && gio < 19) {
return "Chào buổi chiều";
}
return "Chào buổi tối";
}

function chayDongHo() {
const bayGio = new Date();
capNhatCap(o.h1, o.h2, bayGio.getHours());
capNhatCap(o.m1, o.m2, bayGio.getMinutes());
capNhatCap(o.s1, o.s2, bayGio.getSeconds());
o.greeting.textContent = loiChao(bayGio.getHours());
}

chayDongHo();
setInterval(chayDongHo, 1000);
