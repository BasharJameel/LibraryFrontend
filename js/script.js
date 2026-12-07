
function moveProducts(direction) {

    const slider = document.getElementById("productsSlider");

    if (!slider) return;

    const card = slider.querySelector(".product-card");

    if (!card) return;

    const gap = 20;

    const amount = card.offsetWidth + gap;

    slider.scrollBy({
        left: direction * amount,
        behavior: "smooth"
    });
}


function moveCategoryProducts(sliderId, direction) {

    const slider = document.getElementById(sliderId);

    if (!slider) return;

    const card = slider.querySelector(".product-card");

    if (!card) return;

    const gap = 20;

    const amount = card.offsetWidth + gap;

    slider.scrollBy({
        left: direction * amount,
        behavior: "smooth"
    });
}




function openMenu() {

    const menu = document.getElementById("sideMenu");

    if (menu) {
        menu.classList.add("open");
    }
}


function closeMenu() {

    const menu = document.getElementById("sideMenu");

    if (menu) {
        menu.classList.remove("open");
    }
}


function showContactToast() {

    Toastify({

        text: "تم استلام رسالتك بنجاح، وسنتواصل معكم في أقرب وقت ممكن.",

        duration: 4000,

        gravity: "top",

        position: "center",

        close: true,

        style: {

            background: "#3f1d5a",

            borderRadius: "8px",

            fontFamily: "Arial, sans-serif",

            fontSize: "16px"

        }

    }).showToast();
}


document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            showContactToast();

            contactForm.reset();

        });

    }

});




document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            const username = document.getElementById("username");

            const password = document.getElementById("password");



            if (username.value.trim() === "") {

                event.preventDefault();

                alert("يرجى إدخال اسم المستخدم");

                username.focus();

                return;

            }


            if (username.value.trim().length < 3) {

                event.preventDefault();

                alert("اسم المستخدم يجب أن يكون 3 أحرف على الأقل");

                username.focus();

                return;

            }


            // التحقق من كلمة المرور

            if (password.value === "") {

                event.preventDefault();

                alert("يرجى إدخال كلمة المرور");

                password.focus();

                return;

            }



            if (password.value.length < 6) {

                event.preventDefault();
                alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل");

                password.focus();

                return;

            }


            alert("تم التحقق من البيانات بنجاح");

        });

    }

});



$(document).ready(function () {


    $("#forgotPasswordLink").click(function (event) {

        event.preventDefault();




        $("#forgotContent").html(
            '<p class="text-center">جاري تحميل المحتوى...</p>'
        );


        // فتح Bootstrap Modal

        $("#forgotPassword").modal("show");



        $("#forgotContent").load(
            "forget-pass.html",

            function (response, status) {


                if (status === "error") {

                    $("#forgotContent").html(
                        '<p class="text-center text-danger">تعذر تحميل المحتوى.</p>'
                    );

                }

            }

        );

    });


});


document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            const username = document.getElementById("registerUsername");
            const email = document.getElementById("registerEmail");
            const password = document.getElementById("registerPassword");
            const confirmPassword = document.getElementById("confirmPassword");

            if (username.value.trim() === "") { event.preventDefault(); alert("يرجى إدخال اسم المستخدم"); username.focus(); return; }
            if (username.value.trim().length < 3) { event.preventDefault(); alert("اسم المستخدم يجب أن يكون 3 أحرف على الأقل"); username.focus(); return; }
            if (email.value.trim() === "") { event.preventDefault(); alert("يرجى إدخال البريد الإلكتروني"); email.focus(); return; }
            if (!email.checkValidity()) { event.preventDefault(); alert("يرجى إدخال بريد إلكتروني صحيح"); email.focus(); return; }
            if (password.value === "") { event.preventDefault(); alert("يرجى إدخال كلمة المرور"); password.focus(); return; }
            if (password.value.length < 6) { event.preventDefault(); alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل"); password.focus(); return; }
            if (confirmPassword.value === "") { event.preventDefault(); alert("يرجى تأكيد كلمة المرور"); confirmPassword.focus(); return; }
            if (password.value !== confirmPassword.value) { event.preventDefault(); alert("كلمتا المرور غير متطابقتين"); confirmPassword.focus(); return; }

            event.preventDefault();
            alert("تم التحقق من البيانات بنجاح");
        });
    }
});


$(document).ready(function () {
    $("#termsLink").click(function (event) {
        event.preventDefault();
        $("#termsContent").html('<p class="text-center">جاري تحميل الشروط...</p>');
        $("#termsModal").modal("show");
        $("#termsContent").load("terms.html", function (response, status) {
            if (status === "error") {
                $("#termsContent").html('<p class="text-center text-danger">تعذر تحميل الشروط.</p>');
            }
        });
    });
});
