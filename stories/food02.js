
const battleText = document.getElementById("battle-text");
const userInput = document.getElementById("user-input");

// ======================================
// 문장 입력 영역
// 이 안에 문장을 자유롭게 추가하면 돼.
// 문장 끝은 . ? ! 중 하나를 사용해.
// 문장 개수 제한 없음.
// ======================================

const RAW_TEXT = `
나는 얼굴이 무지 부은 거 말고는 다 괜찮은데. 또 모든 사람들이 양심이나 선한 방향으로 사는 건 아니니까. 나 중2병 프로이트가 된 것마냥 파괴가 매력적이게 느껴져. 8월은 방학이야? 나의 꿈의 웨딩주얼ㄹ리세트 얻어낼 생각에 침고여. 같이 롤하다가 싸워가지고 낼쯤 얘기해바야할거가태 넌 절대 남자친구랑 롤하지마라⸱⸱⸱ 롤은 질병이다⸱⸱⸱.  얼린 블루베리가 식사는 아니겠지? 푸짐(저거 두 그릇)? 두부두부하심(positive). 내 동거인은 아랍 그 자첸데 =본인 아랍 원래 안좋아햇음. <<생각들면 넌 좃댄거임. 내가 대역죄인이야⸱⸱⸱⸱⸱⸱. 하늘 공기는 어떠니. 영하 44도. 또 혈당스파이크로 낮잠자줬니? 좌석번호 플로어 4 17구역 15. 어제 3시 이후로 아무것도 안 먹어서. 이거 고기가 약간 포상 그거갓애 좃뱅이포상. 너 연예인대도 절대우리카톡내용을까발리지안을게. 이건 피드다. 근데 올리기 귀찮아. 그럼 이제 겨울에 뒷북치는 거지. 눈 밑에 뭐라고 부르지 그 메롱할때 보이는 빨간 곳. 나도 더현대같은곳 가면 1-2층은 눈깔고다니고 좀 윗층에 나이키 아디다스 이런거 나오면 그제서야 고개들고다님. 2시 반에 센트럴시티 도착해. 일단 한시반 기차 탈 것 같긴 해. 케이쿠는 용산제빵소에 샀어 우리의 추억공간. 우리 30살때까지만 설날이 존재했으면 좋겠다. 얼어죽어도 클스마스는 예뻐야해… 크림만 있더라. 4는 넘 기엽고요 5는 딱 올해 느낌나서 좋네요. 연한 연두 느낌 회색빛이 5% 첨가된. 아니 나 11시59분 딱 맞춰서 보내려고 했는데. 은행점검. 나 용기컨셉 모임 가야하는데. 야시장 바이브. 여권 모셔놔. 환전 얼마 할거야? 아직도 현금받는대. 일어나서 알바를 신청하시오. 팔랑팔랑 귀 팔랑 (귀 이모지). infj 남자가 연락을 7시간동안 안보는거 어테생각해. 만나기로 한 정각에 가. 가족들 밥 다 차리는데 말하는 싸가지가 머임. 오늘의 요리사. 복숭아 아이스티. 찜하기. 텔레파시. 한참 얌전하다가. 그거슨 파산! Maybe? (잘모르겟균). 좀비고를 무시하다니! Oh. Sorry boy. 에스프레소만먹고 썯 꺼지라 해두 대. 아니다 나 말차 먹을래 아이스로. 괜찮아 언니분도 익숙하실거야. 3 4 8 10도. ㄷ ㄷㄷㄷ힉! 햇빛도 쐬고. 아 그 투쟁하는. 밝기 낮춰서. 나는 생계유지 글렀다는 박탈감만. 그건 이제 준비운동처럼 내뱉은 말이고 세번째를 위해 오로지. 뭔가 현대적인 이름 써야하는거아냐ㅠ 까릴레오 뮝셰르 딴츄르단도 삼종세트 ㅊㅊ. 엄마는 페미니즘 이전에 이 삶에 대해⸱⸱⸱ 한번 융핮적으로 접근래볼게! 오만하시다. 개큰배라 들고 뭐하시니 진짜. 릴스를 똥처럼 싸주면안돼? 라이카시네마와서 영화쪼지고 좋느 카페 ㄱ ㄱ  ㄱ ㄱ  ㄱ. 여름에 불시에. 저 가상인물에 사랑에 빠진 컨셉이었어. 오는 게 있으면 주는 것도 있어야죠 ~ ㅎ. 아 레퍼런스미 미쳤다. 거기 사장님이(더보기). 그냥 이 기회에 미소 직원이 스스로 되어봐. 어 ~ 츄르는 있는데 고양이가 돼볼래? 이혼숙려캠프처럼? 나 숨맑은집 평촌점. Yes. 정각입니다. 기깔나게. 태어났네. 식곤증도 같이 오겠네. 오늘은 패쓰. 술로 마비시키려고. 지루하고 따뜻해요. 앞구르기. 목소리도 웅얼웅얼대서 알아먹질 못하겠네. 이제 브레이크. 감자 삶아놓을까. 계란국 개짬. 진짜 천사같다. 나도 봤어야 하는데. 저 바보같은 눈. 실제로도 바보일걸. 알바생은 안중에 없지. 저거 원숭이 내복. 어디서 항상 똑같은 걸 사오지. 청소기 들고 다니는 사람이 어딨어. 프리패스가 뭐에여? 그 천육백, 나에겐 소중하다. 귀여운 실수. 나는 이제 호수 도착. 지금 내렸고 3-1 앞 의자야. 나는 폰 빠데리가 9퍼야. 이 어플 깔았으니 나도 이제 러너. 기장님 마이크 안 끄셔서 아까부터 구수한 대화 소리가 울려퍼지고 있어. 아무것도 안 보이는데. 3_3 <- it’s me. I야 My야? 나비다 vs 벌레다 라는 주제로 진지하게 싸워. 살짝 msg친거같긴하거든. Shut yo ass up I’m old bruh. 챗지피티 번역: 닥쳐 나 늙었거든 ㅋㅋ. 차에서 진짜 길게 자버렸어 눈뜨니까 주차장이야. 아닌가 시간개념이 점점 사라지고 있는 건가. 피곤이라는 생각을 버려야 해. 밥 먹을거면 올라가면서 시킬까? 완전 정각에 딱 끝났네! 배달 도착 시간이 내 기상 시간이야. 기본임티만 쓰니까 아줌마같애. 뾰족은 아니야. 보라색이 몇 개 없어서. 고혹적이게 고혹적이게 뭔지 알지. 만약 내가 연락이 안 되면 경복궁역 2번 출구에서 날 찾아. 올블랙. 스벅에서 음료 안 시키고 자는 여자. 김치도 샀지. 좋아 그걸로. 죽과 같이 온 꿀떡마냥. 최근 몇개월간 하나님에게 구걸만 했다. 무한반복 들으면서 밀크티와 함께 각성한다. 찐찐찐찐 최종 만들고. 오늘도 맥아리없는 목소리로 잘 있다 갑니다. 라스트오더만 지키면 돼. 서울대장정을 감수할 수 있다면. 비가 너무 와 친구도 우산도 읎어. 손님 있어? 522번이야! 9시로 변경했어. 생각보다 현상시간이 길어져서. 근데 아마 갈 확률이 5%. 일종의 직원. 그냥 살짝 떠 봤어. 조심히 들어가~ 돈덩어리들. 알바비는 아직? 입학 첫날 그 동네 쪽방 갔다가 기겁했던 게 생각이 난다. 빵회사 다닐 때는 1500원이었는데. 줄 길게 섰길래 나도 그만. 머리 어떻게 할 것이냐? 사 놓은 거 다 먹을 때까지 계속 볶음밥이다. 오래되고 마이 닳은 거 버리는 거지. 누가? 근데 어디가? 코트는 안 입고 갔네. 나중에 세탁소 가서 잘라. 비싸 보이는데⸱⸱⸱. 삼룡이네 가게 있던 자리인데 무지 바뻐 퀵이 계속 들어와. Love means never having to say you’re sorry. 찬 식품 조심. 호우경보가 발령되었다. 외출을 주의해라. 날씨가  너무  더워서  병나기 쉬우니 적당히 에어컨  을 켜놓고  자주 환기시키고  이온수를 마시고  탄산음료 나 가루음식은 주의를  해라. 분명 이유가 있다? 날씨가 너무  나빼고  눈이 많이  온다 따뜻하게 입고  길 조심해서 다녀라. 네 저는 이거 하나예요. 낡아도 되는구나. 효녀행동 +1. 잘쓸게요(내가샀지만). 비위 안 좋아지는 거 맞더라. 군눈인 눈군인. 400원 모잘라. 나는 강아지 만지면 간지럽던데. 나 일본 갈 짐 싸는데 얘 내 캐리어에 오줌싸놈 줘패고싶어 키우지마. 원래 열 살때 3층은 너무너무 궁금한 미지의 영역이야. 왜 다 고층을 좋아하니, 그냥 집의 일부일 뿐인데. 너 근데 내가 준 만화책 군포에 있냐? 듣도보도못한이름. 나 다단계라고 소문난걸까? 백수겸 프리겸. 2003인가. 깡으로 장사하시네. 디지몬도 없고. 연어 먹으러갔다가 너가 회 떠지지말구. 산낙지는 못봤지만 내일 타코야끼라도 사먹겟슨. 더 힘든 길을. 아닌가. 걍 옆길 정도인가. 궁전제과. 거기도 좋죠. 독이든 성배. 도깨비터. 시고르 고양이 당도최고. 된장통에 있는건 단추 농축액인가요. 조난뷰. 다구리목격사진. 무슨 헌터시험도 아니고. 가챠운 망함. 일단 천사는 아녔어요. 홍상수st. 누구냐. 언놈이야. 암튼 옆동네. 구름입니다(일부 맞음). 칙촉의 악마. 드르렁할 용기. 열대병 씨디 빌림. 그말취소해요. 또 더워짐. 지금 약간 고비. 라이크 그레고르 잠자⸱⸱⸱(카프카는 출근 야무지게 했었지만). 도태라⸱⸱⸱. 시간 왜 이래요? 아이폰 오류라고 해줘요. 논밭만 보면 떠오르는 이와이슌지. 최악인데 최고인 영화. 누가보면 14일의 일요일에 쾌변해피인줄 알겠어요. 주체가 누구든 행복하면 그만. 일단 홀리게 하면 조오쵸. 고마워요 쿠키요정. 잠옷을 입어야 하는 거야? 그 친구에게는 눈썹이 시급하다. 너무 착순이라서 아 세상 살아가기 힘들다. 뭐야 저 수제비. 부럽다 저 권력. 슬라임 (100점). 더 웅장한 시계소리가 들릴거야. 좀 많이 루즈하긴 해. 이제 퇴고도 해야겠네. 셋 다 그대로 직진. 목이없어. 엿보고싶군. 황금비율. 근데 오늘 너무무리했는데 노동해서. 그 정도의 일이었구나. 둥둥둥. 사실 나도 그동안 멘헤라타임 겪느라 교환독서 시작을 못했음. 내발로지옥불로걸어갑니다. 밥 먹고 손가락만 그리나벼. 살목지는 코믹이었지. 곡성이 그건가, 한국영화? 걔가 누구지? 내 안경 페티시의 시작 쿄우야. 9월에 볼 거야. 자괴감+죄송한마음. 난 일인 이역인줄 모르고 한 사람인줄 알았어. 246선배가 누구애? 이런것도요? 난 원플원으로 두 개 샀는데 작년에 산 거 아직도 안 먹음. 아까 버정가는 길 찍은 건데 Ai공포나폴리탄 영상 모 이런거가틈. 나의 여름 피날레. 나 지금 다이소에 양념장 사가려고 왔는데 없네. 분신 세컨드 폰. 내가 날씨요괴야 사실. 입만 산 여자. 반성하고가요. 근육량이 1kg나 줄음. 난 비 오는 거 좋긴 해. 근데 왤케 저화질이야. 빠지? 호수? 반입금지 당할 것 같아. 일 안 하는데 성격 더러운 사람은 진짜 더러운 사람이야. 금잔디 세탁. 논리적이다. 멸망했는데 쫀득하게 왓츠인마이백 찍는거 멸망한 세계에서 인스타 하는 나같다. 우주는 오ㅑ 빚을 갚은가. 내가 오늘 먹은게 차돌된장의 맛이 맞았을까? 오 혼밥왕. 학교랑 1미터씩 가까워질수록 정신이 어지러움. 그때의 가난과 불행이 느껴짐. 왜냐고 바지 붙잡고 싶은 마음. 너에게 웃음주어 기 뻐⸱⸱⸱. 서랍에 쏙 넣어주이소. 에어비엔비에 찜질방이 있더라. 근데 카운터가 추워야 끝까지 가더라. 나 자신을 용납할수가 없도다. 여차저차 오긴 했는데 비와서 유동이 없다 불행해 상태 시작. 옆집 사장님이 오셔서 주차장에 꽁초를 버리지 말아달라고 부탁하시더라고. 프레첼 미친놈이네 진짜. 평생 먹고싶어 동결건조해서 후손들에게 이 맛을 알리고 싶어. 사촌동생미 있으시다. 올리브 나뭇잎이 있어서 꽂아둠. 사랑이 이뤄진대. 다들 자연바람 느끼세요. 몇시간동안 한 것의 결과물: 7초. 미친. 나 역사 너무 무지해서 고등학교 교과서 읽고 있어. 아직 이승만임. 대한민국 세워졌네. 뿔어터질거 같아서 자장밥으로 시켰어. 예비 대학생 필독 도서 2권 추천. 토요일엔 시흥? 이제 잘 찾아올 수 있겠지? 내일 셤도 잘 보고 계속 행운과 함께 댄스 ^^. 허걱~~ 초밥 sold out.
`;

// ======================================
// 설정
// ======================================

const SPEED = 100;
const SILENCE_DELAY = 1000;
const HANGUL_STAGE_SPEED = 100;

let sentences = [];
let sentenceIndex = 0;
let storyIndex = 0;

let textParts = [];

let composing = false;
let activeUserPart = null;
let isUserTyping = false;

let silenceTimer = null;
let websiteTimer = null;

let activeWebsitePart = null;
let activeWebsiteStages = [];
let activeWebsiteStageIndex = 0;


// ======================================
// 문장 분리 및 랜덤 섞기
// ======================================

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function prepareSentences() {
    const separated = RAW_TEXT.match(/[^.!?]*[.!?]+/g) || [];

    sentences = shuffle(
        separated
            .map(sentence => sentence.trim())
            .filter(sentence => sentence.length > 0)
    );
}

prepareSentences();


// ======================================
// 화면 갱신
// ======================================

function renderText() {
    battleText.innerHTML = "";

    textParts.forEach(part => {
        const span = document.createElement("span");

        span.className =
            part.type === "user"
                ? "user-words"
                : "website-words";

        span.textContent = part.text;
        battleText.appendChild(span);
    });

    // 자동 스크롤
    battleText.lastElementChild?.scrollIntoView({
        behavior: "auto",
        block: "end"
    });
}


// ======================================
// 텍스트 추가
// ======================================

function addPart(text, type) {
    if (!text) return;

    const lastPart = textParts[textParts.length - 1];

    if (lastPart && lastPart.type === type) {
        lastPart.text += text;
    } else {
        textParts.push({ type, text });
    }

    renderText();
}


// ======================================
// 웹사이트 멈추기
// ======================================

function stopWebsite() {
    clearTimeout(websiteTimer);
}


// ======================================
// 사용자 입력 시작
// ======================================

function userStartedTyping() {
    isUserTyping = true;

    clearTimeout(silenceTimer);
    stopWebsite();
}


// ======================================
// 입력 후 3초 뒤 웹사이트 재개
// ======================================

function scheduleWebsiteResume() {
    clearTimeout(silenceTimer);

    silenceTimer = setTimeout(() => {
        isUserTyping = false;
        websiteSpeak();
    }, SILENCE_DELAY);
}


// ======================================
// 한글 음절 조합 단계
// ======================================

function getHangulStages(char) {
    const code = char.charCodeAt(0) - 0xAC00;

    const cho = Math.floor(code / 588);
    const jung = Math.floor((code % 588) / 28);
    const jong = code % 28;

    const L = String.fromCharCode(0x1100 + cho);
    const V = String.fromCharCode(0x1161 + jung);
    const T = jong
        ? String.fromCharCode(0x11A7 + jong)
        : "";

    const stages = [
        L,
        (L + V).normalize("NFC")
    ];

    if (jong) {
        stages.push((L + V + T).normalize("NFC"));
    }

    return stages;
}


// ======================================
// 웹사이트 이야기 시작
// ======================================

function websiteSpeak() {
    if (isUserTyping) return;

    if (activeWebsitePart) {
        showWebsiteStage();
        return;
    }

    // 모든 문장을 출력했으면 정지
    if (sentenceIndex >= sentences.length) {
        return;
    }

    // 현재 문장이 끝났으면 다음 문장으로
    if (storyIndex >= sentences[sentenceIndex].length) {
        sentenceIndex++;
        storyIndex = 0;

        if (sentenceIndex >= sentences.length) {
            return;
        }

        addPart(" ", "website");
    }

    const currentSentence = sentences[sentenceIndex];
    const char = currentSentence[storyIndex];

    if (!char) return;

    // 한글 음절
    if (/[가-힣]/.test(char)) {
        activeWebsiteStages = getHangulStages(char);

        activeWebsitePart = {
            type: "website",
            text: ""
        };

        textParts.push(activeWebsitePart);
        activeWebsiteStageIndex = 0;

        showWebsiteStage();
        return;
    }

    // 일반 문자 및 문장부호
    addPart(char, "website");
    storyIndex++;

    websiteTimer = setTimeout(websiteSpeak, SPEED);
}


// ======================================
// 한글 조합 단계 진행
// ======================================

function showWebsiteStage() {
    if (isUserTyping) return;
    if (!activeWebsitePart) return;

    activeWebsitePart.text =
        activeWebsiteStages[activeWebsiteStageIndex];

    activeWebsiteStageIndex++;

    renderText();

    if (activeWebsiteStageIndex < activeWebsiteStages.length) {
        websiteTimer = setTimeout(
            showWebsiteStage,
            HANGUL_STAGE_SPEED
        );
    } else {
        activeWebsitePart = null;
        activeWebsiteStages = [];
        activeWebsiteStageIndex = 0;

        storyIndex++;

        websiteTimer = setTimeout(websiteSpeak, SPEED);
    }
}


// ======================================
// 사용자 키 입력
// ======================================

userInput.addEventListener("keydown", (event) => {
    if (
        event.key === "Shift" ||
        event.key === "Control" ||
        event.key === "Alt" ||
        event.key === "Meta"
    ) return;

    userStartedTyping();
});

userInput.addEventListener("keyup", () => {
    scheduleWebsiteResume();
});


// ======================================
// 한글 조합 시작
// ======================================

userInput.addEventListener("compositionstart", () => {
    composing = true;

    userStartedTyping();

    activeUserPart = {
        type: "user",
        text: ""
    };

    textParts.push(activeUserPart);
    renderText();
});


// 한글 조합 중
userInput.addEventListener("compositionupdate", (event) => {
    if (activeUserPart) {
        activeUserPart.text = event.data || "";
    }

    renderText();
});


// 한글 조합 완료
userInput.addEventListener("compositionend", (event) => {
    composing = false;

    if (activeUserPart) {
        activeUserPart.text = event.data || activeUserPart.text;
    }

    activeUserPart = null;
    userInput.value = "";

    renderText();
    scheduleWebsiteResume();
});


// ======================================
// 일반 입력
// ======================================

userInput.addEventListener("input", (event) => {
    if (composing || event.isComposing) return;

    const value = userInput.value;

    if (!value) return;

    userStartedTyping();

    addPart(value, "user");

    userInput.value = "";

    scheduleWebsiteResume();
});


// ======================================
// 화면 클릭 시 입력 활성화
// ======================================

document.addEventListener("click", () => {
    userInput.focus();
});

userInput.focus();


// ======================================
// 웹사이트 출력 시작
// ======================================

websiteSpeak();
