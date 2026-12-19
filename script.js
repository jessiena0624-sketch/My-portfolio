
// 1. 다크 모드 버튼 요소를 가져와요.
const themeToggleBtn = document.querySelector("#theme-toggle-btn");

// 2. 다크 모드 버튼을 클릭하면 실행해요.
themeToggleBtn.addEventListener("click", () => {

    // body에 dark-mode 클래스가 있으면 제거하고, 없으면 추가해요.
    document.body.classList.toggle("dark-mode");

    // 현재 다크 모드 상태에 따라 버튼 글자를 변경해요.
    if (document.body.classList.contains("dark-mode")) {
        themeToggleBtn.textContent = "☀️ 라이트 모드로 보기";
    } else {
        themeToggleBtn.textContent = "🌙 다크 모드로 보기";
    }

});


// 3. 이메일 복사하기 버튼 요소를 가져와요.
const copyEmailBtn = document.querySelector("#copy-email-btn");

// 4. 이메일 복사하기 버튼을 클릭하면 실행해요.
copyEmailBtn.addEventListener("click", () => {

    // 이메일 복사 완료 안내창을 띄워요.
    alert("이메일 주소가 클립보드에 복사되었습니다!");

});
