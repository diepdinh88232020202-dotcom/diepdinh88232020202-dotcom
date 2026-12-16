
document.addEventListener("DOMContentLoaded", function () {
    const ngay = new Date();

    document.getElementById("ngay").textContent =
        "Ngày truy cập: " + ngay.toLocaleDateString("vi-VN");
});