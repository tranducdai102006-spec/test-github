// lấy dữ liệu trên local
const userLogin = JSON.parse(localStorage.getItem("userLogin"));

const userLoginElement = document.getElementById("userLogin");

// hiển thị thông tin user đã đăng nhập
if (userLogin && userLoginElement) {
    // hiển thị tên của user đang đăng nhập trên local
    userLoginElement.innerHTML = `${userLogin.username}`;
}
else  {
     userLoginElement.innerHTML = "";
}