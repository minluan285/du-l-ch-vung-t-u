window.onload = function() {
    alert("Chào mừng bạn đến với Website Du Lịch Vũng Tàu 2026!");
}
function kiemTraForm() {
    let hoten = document.getElementById("hoten").value;

    if (hoten == "") {
        alert("Vui lòng nhập họ tên!");
        return false;
    }

    alert("Đăng ký thành công!");
    return true;
}
function hienThiGio() {
    let now = new Date();
    document.getElementById("dongho").innerHTML =
        now.toLocaleString("vi-VN");
}

setInterval(hienThiGio, 1000);