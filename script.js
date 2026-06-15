
const themeBtn = document.getElementById('theme-btn');

if (themeBtn) { 
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            themeBtn.textContent = '라이트모드'; 
        } else {
            themeBtn.textContent = '다크모드'; 
        }
    });
}

const signupModal = document.getElementById('signup-modal');
const signupOpenBtn = document.getElementById('signup-open-btn');
const signupCloseBtn = document.getElementById('signup-close-btn');

if (signupOpenBtn && signupModal) { 
    signupOpenBtn.addEventListener('click', function(e) {
        e.preventDefault();
        signupModal.classList.add('active'); 
    });
}

if (signupCloseBtn && signupModal) {
    signupCloseBtn.addEventListener('click', function() {
        signupModal.classList.remove('active');
    });
}

const qaQuestions = document.querySelectorAll('.qa-question');

qaQuestions.forEach(function(question) {
    question.addEventListener('click', function() {
        const qaItem = this.parentElement;
        
        qaItem.classList.toggle('active');
    });
});


/* --- 로그인 및 회원가입 Validation --- */

const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        window.location.hash = '#';

        setTimeout(function() {
            alert('로그인 되었습니다.');
        }, 10);
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const pw = document.getElementById('signup-pw').value;
        const pwConfirm = document.getElementById('signup-pw-confirm').value;

        if (pw !== pwConfirm) {
            alert('비밀번호가 일치하지 않습니다. 다시 확인해주세요.');
            return;
        }

        window.location.hash = '#';

        setTimeout(function() {
            alert('회원가입이 성공적으로 완료되었습니다!');
        }, 10);
    });
}

const tabButtons = document.querySelectorAll('.tab-btn');
const bestsellerLists = document.querySelectorAll('.bestseller-list');

tabButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        tabButtons.forEach(function(b) {
            b.classList.remove('active');
        });
        
        bestsellerLists.forEach(function(list) {
            list.style.display = 'none';
        });
        this.classList.add('active');
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).style.display = 'block';
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const popup = document.getElementById('ad-popup');
    const closeBtn = document.getElementById('close-popup-btn');
    const hideTodayCheckbox = document.getElementById('hide-today-checkbox');

    // 1. 팝업 표시 여부 확인 함수
    function checkPopupVisibility() {
        // 로컬 스토리지에 저장된 날짜를 가져옴
        const hideDate = localStorage.getItem('hideAdPopupDate');
        
        // 오늘 날짜를 문자열로 가져옴 (예: "Mon Jun 15 2026")
        const today = new Date().toDateString(); 

        // 저장된 날짜와 오늘 날짜가 같으면 팝업을 숨김
        if (hideDate === today) {
            popup.classList.add('hidden');
        }
    }

    // 2. 닫기 버튼 클릭 이벤트
    closeBtn.addEventListener('click', function() {
        // '오늘 하루 보지 않기' 체크박스가 선택되어 있는지 확인
        if (hideTodayCheckbox.checked) {
            // 선택되어 있다면 오늘 날짜를 로컬 스토리지에 저장
            const today = new Date().toDateString();
            localStorage.setItem('hideAdPopupDate', today);
        }
        
        // 팝업을 화면에서 숨김
        popup.classList.add('hidden');
    });

    // 페이지 로드 시 팝업을 띄울지 말지 검사 실행
    checkPopupVisibility();
});