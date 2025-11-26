// lấy ra các element của trang

const formregister = document.getElementById("formregister");
const usernameElement = document.getElementById("username");
const emailElement = document.getElementById("email");
const passwordElement = document.getElementById("password");
const repasswordElement = document.getElementById("repassword");
const addressElement = document.getElementById("address");

// element liên quan đến lỗi
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const repasswordError = document.getElementById("repasswordError");

// lấy dữ liệu từ localStorage
const usersLocal = JSON.parse(localStorage.getItem("users")) || [];

/* Validate diadj chỉ email
* @param {*} email: chuổi email người dùng nhập vào
* @return: dữ liệu nếu email đúng định dạng, undifined nếu email không đúng định dạng            
*/

function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
};


// lắng nghe sự kiện submit form đăng ký tài khoản
formregister.addEventListener("submit", function (event) {
    // ngăn chặn hành vi submit mặc định của form
    event.preventDefault();

    if (!usernameElement.value) {
        // hiển thị lỗi
        usernameError.style.display = "block";
    }
    // ẩn lỗi
    else {
        usernameError.style.display = "none";
    }

    if (!emailElement.value) {
        // hiển thị lỗi
        emailError.style.display = "block";
    }
    // ẩn lỗi
    else {
        emailError.style.display = "none";
        // kiểm tra định dạng email
        if (!validateEmail(emailElement.value)) {
            emailError.style.display = "block";
            emailError.innerHTML = "Địa chỉ email không đúng định dạng.";
        }
    }
    // validate dữ liệu đầu vào 

    if (!passwordElement.value) {
        // hiển thị lỗi
        passwordError.style.display = "block";
    }
    // ẩn lỗi
    else {
        passwordError.style.display = "none";
    }

    if (!repasswordElement.value) {
        // hiển thị lỗi
        repasswordError.style.display = "block";
    }
    // ẩn lỗi
    else {
        repasswordError.style.display = "none";
    }

    if (passwordElement.value !== repasswordElement.value) {
        repasswordError.style.display = "block";
        repasswordError.innerHTML = "Mật khẩu không khớp.";
    }

    // Gửi dữ liệu từ form lên localStorage
    if (
        usernameElement.value &&
        emailElement.value &&
        passwordElement.value &&
        repasswordElement.value &&
        (passwordElement.value === repasswordElement.value) &&
        validateEmail(emailElement.value)
    ) {
        // lấy dữ liệu từ form và gộp thành đối tượng user
        const user = {
            userId: Math.ceil(Math.random() * 1000000000),
            username: usernameElement.value,
            email: emailElement.value,
            password: passwordElement.value,
            address: addressElement.value
        };
        // push user vào trong mảng userLocal
        usersLocal.push(user);

        // lưu trữ dữ liệu lên local
        localStorage.setItem("users", JSON.stringify(usersLocal));

        // chuyển hướng về trang đăng nhập
        setTimeout(function () {
            window.location.href = "login.html";

        }, 1000);
    }

});
