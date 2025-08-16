// تفعيل مكتبة AOS
AOS.init({
  duration: 1000,
  once: true,
});

// التعامل مع إرسال الفورم
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    Swal.fire({
      icon: "error",
      title: "خطأ",
      text: "يرجى ملء جميع الحقول",
      confirmButtonText: "حسناً",
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "تم الإرسال بنجاح!",
    text: "شكرًا لتواصلك معنا، سنرد عليك قريبًا.",
    confirmButtonText: "رائع",
  });

  document.getElementById("contactForm").reset();
});

// زر العودة للأعلى
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// تشغيل عداد الأرقام عند الظهور
const counters = document.querySelectorAll(".counter");
let started = false;

function startCounters() {
  if (started) return;
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const speed = target / 200; // سرعة العداد
    const update = () => {
      if (count < target) {
        count += speed;
        counter.textContent = Math.ceil(count);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });
  started = true;
}

window.addEventListener("scroll", () => {
  const statsSection = document.getElementById("stats");
  const sectionTop = statsSection.offsetTop - window.innerHeight + 200;
  if (window.scrollY > sectionTop) {
    startCounters();
  }
});
