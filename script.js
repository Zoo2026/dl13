document.addEventListener('DOMContentLoaded', () => {

    // --- Teacher Login Logic ---
    const loginBtn = document.getElementById('adminLoginBtn');
    const modal = document.getElementById('loginModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const loginForm = document.getElementById('loginForm');
    const adminIdInput = document.getElementById('adminId');
    const adminPwInput = document.getElementById('adminPw');

    if (loginBtn && modal) {
        // Open Modal
        loginBtn.addEventListener('click', () => {
            modal.classList.add('active');
            adminIdInput.focus();
        });

        // Close Modal
        const closeModal = () => {
            modal.classList.remove('active');
            if (loginForm) loginForm.reset();
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Handle Login Submit
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const id = adminIdInput.value.trim();
                const pw = adminPwInput.value.trim();

                // Validation Rule: ID (4 English Chars), PW (4 Digits)
                // Relaxed for kids context but keeping basic check

                if (id === 'admn' && pw === '1234') {
                    // --- Success ---
                    alert('반갑습니다, 선생님! 🍎');

                    // Save session flag
                    sessionStorage.setItem('isAdmin', 'true');

                    // Redirect to Teacher Dashboard
                    window.location.href = 'admin.html';
                } else {
                    alert('어머! 선생님이 아니신가요? 아이디와 비밀번호를 다시 확인해주세요. 🐣');
                }
            });
        }
    }
});
