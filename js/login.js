// elememt của trang 
const formlogin = document.getElementById("formlogin");
const emailElement = document.getElementById("email");
const passwordElement = document.getElementById("password");
const alertError = document.getElementById("alertError");

// lắng nghe sự kiện submit form đăng nhập tài khoản
formlogin.addEventListener("submit", function (e) {
    e.preventDefault();


    // validate dữ liệu đầu vào 

    // lấy dữ liệu từ local về
    const usersLocal = JSON.parse(localStorage.getItem("users")) || [];


    // tìm kiếm email và password mà người dùng nhập vào có tồn tại trên local không
    const findUser = usersLocal.find(
        user => user.email === emailElement.value &&
            user.password === passwordElement.value
    );

    if (!findUser) {
        // nếu khoogn đúng thì thông báo cho người dùng nhập lại dữu liệu
        alertError.style.display = "block";
    }
    else {
        // nếu đúng thì đăng nhập thành công và chueeyrn về trang chủ
        window.location.href = "index.html";
    

    // lưu thông tin của user đăng nhập lên local
    localStorage.setItem("userLogin", JSON.stringify(findUser));

    }

});