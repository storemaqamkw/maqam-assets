// js/desert-curtain.js

document.addEventListener("DOMContentLoaded", () => {
    const curtain = document.getElementById('maqam-desert-curtain');

    // التأكد من وجود الستارة قبل تنفيذ أي شيء
    if (!curtain) return;

    // المرحلة الأولى: بعد جزء من الثانية، أظهر اللوجو ببطء
    setTimeout(() => {
        curtain.classList.add('show-logo');
    }, 100);

    // المرحلة الثانية: بعد ثانيتين ونصف، ارفع الستارة لفوق لكشف الموقع
    setTimeout(() => {
        // اختياري: ممكن نخفي اللوجو الأول قبل الرفع
        // curtain.classList.remove('show-logo'); 
        
        curtain.classList.add('is-hidden');
    }, 2500); // 2500 ميلي ثانية = 2.5 ثانية انتظار
});