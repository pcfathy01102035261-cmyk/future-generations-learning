document.addEventListener('DOMContentLoaded', function() {
    // 1. التقويم: التعامل مع النقر على يوم
    const calendarDays = document.querySelectorAll('.table-calendar tbody td');
    const examDateInput = document.getElementById('examDate');

    calendarDays.forEach(day => {
        if (day.innerText !== '') { // إذا كان اليوم ليس فارغًا
            day.addEventListener('click', function() {
                // إزالة التحديد السابق
                calendarDays.forEach(d => d.classList.remove('bg-primary', 'text-white'));
                
                // إضافة تحديد لليوم الحالي
                this.classList.add('bg-primary', 'text-white');
                
                // تحديث التاريخ في النموذج
                examDateInput.value = `${this.innerText.padStart(2, '0')} يونيو 2024 - 10:00 صباحاً`;
            });
        }
    });

    // 2. تفعيل التمرير السلس للروابط الداخلية (smooth scrolling)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            if(targetId) {
                 const targetElement = document.getElementById(targetId);
                 if(targetElement) {
                     window.scrollTo({
                        top: targetElement.offsetTop - 70, // تعديل الارتفاع بسبب الهيدر الثابت
                        behavior: 'smooth'
                     });
                 }
            }
        });
    });
});
