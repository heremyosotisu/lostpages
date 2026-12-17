
const writingArea = document.getElementById("writing-area");
const userInput = document.getElementById("user-input");
const bottomText = document.getElementById("bottom-text");

let committedText = "";
let composingText = "";
let silenceDots = "";
let composing = false;
let silenceTimer = null;
let lastComposition = "";
let typedText = "";

const DELAY = 500;

// 아래쪽 이미지 목록
const images = [
    "images/bubu1.png",
    "images/bubu2.png",
    "images/bubu3.png",
    "images/bubu4.png",
    "images/bubu5.png",
    "images/bubu6.png",
    "images/bubu7.png",
    "images/bubu8.png",
    "images/bubu9.png",
    "images/bubu10.png",
    "images/bubu11.png"
];

// 이미지 표시
let messageIndex = 0;

function showMessage(index) {
    const img = document.createElement("img");

    img.src = images[index];
    img.alt = "artwork";

    // 새 이미지가 완전히 로딩된 다음 교체
    img.onload = () => {
        bottomText.innerHTML = "";
        bottomText.appendChild(img);
    };
}

// 첫 화면에 첫 번째 이미지 표시
showMessage(0);

// 화면 갱신
function renderText() {
    writingArea.textContent =
        committedText + composingText + silenceDots;
}

// 이미 생성된 마침표 확정
function flushDots() {
    committedText += silenceDots;
    silenceDots = "";
}

// 타이머 정지
function stopSilence() {
    clearTimeout(silenceTimer);
}

// 타이머 시작
function startSilence() {
    stopSilence();

    silenceTimer = setTimeout(() => {
        silenceDots += ". ";
        renderText();
        startSilence();
    }, DELAY);
}

// 명령어 확인
function checkCommand() {
    const text = typedText.toLowerCase();

    if (text.includes("start") || text.includes("시작")) {
        window.location.href = "./next.html";
    }
}

// 한글 조합 시작
userInput.addEventListener("compositionstart", () => {
    composing = true;
    lastComposition = "";

    flushDots();
    stopSilence();
    renderText();
});

// 한글 조합 중 실시간 표시
userInput.addEventListener("compositionupdate", (event) => {
    composingText = event.data;

    renderText();
    startSilence();
});

// 한글 조합 완료
userInput.addEventListener("compositionend", (event) => {
    composing = false;

    const finalText = event.data || composingText;

    committedText += finalText;
    typedText += finalText;

    composingText = "";
    lastComposition = finalText;

    userInput.value = "";

    renderText();
    checkCommand();
    startSilence();
});

// 일반 입력 및 영문 입력
userInput.addEventListener("input", (event) => {

    if (composing || event.isComposing) {
        composingText = userInput.value;
        renderText();
        return;
    }

    if (!userInput.value) return;

    const value = userInput.value;

    // 한글 조합 완료 후 중복 입력 방지
    if (value === lastComposition) {
        lastComposition = "";
        userInput.value = "";
        return;
    }

    lastComposition = "";

    flushDots();

    committedText += value;
    typedText += value;

    userInput.value = "";

    renderText();
    checkCommand();
    startSilence();
});

// 화면 클릭 시 입력 활성화
document.addEventListener("click", () => {
    userInput.focus();
});

userInput.focus();
startSilence();

// 엔터를 누르면 다음 이미지 표시
userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();

        messageIndex = (messageIndex + 1) % images.length;
        showMessage(messageIndex);
    }
});
