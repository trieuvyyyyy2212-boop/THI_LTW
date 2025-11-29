window.addEventListener("scroll", () => {
    const header = document.getElementById("mainHeader") || document.getElementById("productHeader");
    if (window.scrollY > 30) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
});
// Thư viện ảnh trang chủ
function changeImageHome(img) {
    document.getElementById("bigImageHome").src = img.src;
}
