// スライダー
const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    }
});

// AOS
AOS.init({
    duration: 1000,
    once: true
});

// フォーム送信
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("お問い合わせを受け付けました。");
});
