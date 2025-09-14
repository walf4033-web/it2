document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // تهيئة المكونات حسب الصفحة
    initPageSpecificFeatures();
    
    // تهيئة العناصر المشتركة
    initCommonFeatures();
});

// 2. الدوال المشتركة بين جميع الصفحات
function initCommonFeatures() {
    // تنشيط رابط الصفحة الحالية في القائمة
    activateCurrentNavLink();
    
    // إضافة تأثيرات التفاعل للكروت
    initCardHoverEffects();
    
    // إضافة تأثيرات لوسائل التواصل الاجتماعي
    initSocialMediaEffects();
    
    // تهيئة نماذج الاتصال
    initContactForms();
    
    // جعل الموقع متجاوباً (المتطلب 8)
    initResponsiveFeatures();
    
    // تهيئة WowSlider إذا كان موجوداً (المتطلب 6)
    initWowSlider();
}

// 3. تنشيط رابط الصفحة الحالية في القائمة
function activateCurrentNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 4. تأثيرات التمرير على الكروت (استخدام Grid/Flexbox - المتطلب 7)
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.card, .project-card, .social-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
}

// 5. تأثيرات وسائل التواصل الاجتماعي
function initSocialMediaEffects() {
    const socialLinks = document.querySelectorAll('.social-links a, .social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 6. التحقق من صحة نماذج الاتصال (المتطلب 5 - Validation)
function initContactForms() {
    const contactForm = document.getElementById('contactForm');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            if (validateContactForm(name, email, subject, message)) {
                showFormMessage('Thank you for your message! I will get back to you soon.', 'success');
                contactForm.reset();
            }
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if (validateLoginForm(email, password)) {
                showFormMessage('Login successful! Welcome back.', 'success');
                loginForm.reset();
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (validateSignupForm(name, email, password, confirmPassword)) {
                showFormMessage('Registration successful! Welcome to our community.', 'success');
                signupForm.reset();
            }
        });
    }
}

// 7. التحقق من صحة نموذج الاتصال
function validateContactForm(name, email, subject, message) {
    if (!name  !email  !subject || !message) {
        showFormMessage('Please fill all fields.', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return false;
    }
    
    return true;
}

// 8. التحقق من صحة نموذج تسجيل الدخول
function validateLoginForm(email, password) {
    if (!email || !password) {
        showFormMessage('Please fill all fields.', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return false;
    }
    
    if (password.length < 6) {
        showFormMessage('Password must be at least 6 characters long.', 'error');
        return false;
    }
    
    return true;
}

// 9. التحقق من صحة نموذج إنشاء الحساب
function validateSignupForm(name, email, password, confirmPassword) {
    if (!name  !email  !password || !confirmPassword) {
        showFormMessage('Please fill all fields.', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return false;
    }
    
    if (password.length < 6) {
        showFormMessage('Password must be at least 6 characters long.', 'error');
        return false;
    }
    
    if (password !== confirmPassword) {
        showFormMessage('Passwords do not match.', 'error');
        return false;
    }
    
    return true;
}

// 10. التحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 11. عرض رسائل النماذج (بديل عن Notification المحذوف)
function showFormMessage(message, type = 'info') {
    // إنشاء عنصر الرسالة
    const messageDiv = document.createElement('div');
    messageDiv.className = alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show;
    messageDiv.innerHTML = 
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    ;
    
    // إيجاد مكان مناسب لعرض الرسالة
    const form = document.querySelector('form');
    if (form) {
        form.parentNode.insertBefore(messageDiv, form);
        
        // إزالة الرسالة تلقائياً بعد 5 ثوان
        setTimeout(() => {
            if (messageDiv.parentNode) {
                const bsAlert = new bootstrap.Alert(messageDiv);
                bsAlert.close();
            }
        }, 5000);
    }
}

// 12. الميزات المتجاوبة (المتطلب 8 - Media Queries)
function initResponsiveFeatures() {
    // إضافة أحداث للقائمة المتنقلة في الشاشات الصغيرة
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarNav = document.querySelector('.navbar-nav');
    
    if (navbarToggler && navbarNav) {
        navbarToggler.addEventListener('click', function() {
            navbarNav.classList.toggle('show');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 992) {
                navbarNav.classList.remove('show');
            }
        });
    });
}

// 13. تهيئة WowSlider (المتطلب 6)
function initWowSlider() {
    // هذه الدالة تترك للتهيئة الفعلية إذا كان WowSlider مضافاً
    const sliders = document.querySelectorAll('.wow-slider');
    if (sliders.length > 0) {
        console.log('WowSlider detected. Initialize your slider here.');
        // كود تهيئة WowSlider سيضاف هنا
    }
}

// 14. ميزات خاصة بكل صفحة
function initPageSpecificFeatures() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'about.html':
            initAboutPage();
            break;
        case 'portfolio.html':
            initPortfolioPage();
            break;
        case 'services.html':
            initServicesPage();
            break;
        case 'contact.html':
            initContactPage();
            break;
        case 'status.html': // الصفحة الجديدة مع الفيديو
            initStatusPage();
            break;
    }
}

// 15. ميزات الصفحة الرئيسية
function initHomePage() {
    console.log('Initializing home page features');
    // إضافة أي ميزات خاصة بالصفحة الرئيسية هنا
}

// 16. ميزات صفحة About
function initAboutPage() {
    console.log('Initializing about page features');
    // إضافة أي ميزات خاصة بصفحة About هنا
}

// 17. ميزات صفحة Portfolio
function initPortfolioPage() {
    console.log('Initializing portfolio page features');
    // إضافة أي ميزات خاصة بصفحة Portfolio هنا
}

// 18. ميزات صفحة Services
function initServicesPage() {
    console.log('Initializing services page features');
    // إضافة أي ميزات خاصة بصفحة Services هنا
}

// 19. ميزات صفحة Contact
function initContactPage() {
    console.log('Initializing contact page features');
    // إضافة أي ميزات خاصة بصفحة Contact هنا
}

// 20. ميزات صفحة Status مع الفيديو (المتطلب الجديد)
function initStatusPage() {
    console.log('Initializing status page with video features');
    
    // التحكم في فيديو الصفحة
    const video = document.querySelector('.status-video');
    if (video) {
        // إضافة أحداث للتحكم بالفيديو
        video.addEventListener('play', function() {
            console.log('Video started playing');
        });
        
        video.addEventListener('ended', function() {
            console.log('Video finished playing');
        });
    }
    
    // يمكن إضافة المزيد من الميزات المتعلقة بالفيديو هنا
}

// 21. كشف حجم الشاشة وإضافة الأحداث
window.addEventListener('resize', function() {
    // إعادة تهيئة الميزات المتجاوبة عند تغيير حجم النافذة
    initResponsiveFeatures();
});
