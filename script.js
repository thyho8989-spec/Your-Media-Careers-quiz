// ====== CONFIG ======
// Set this to true if you ALSO want to show Top 2 (runner-up).
const SHOW_RUNNER_UP = false;

// Tie-break priority (if multiple groups have the same highest score)
const TIE_PRIORITY = ["A", "B", "C", "D", "E", "F"];

// ====== 6 groups + program mapping + YOUR descriptions ======
const GROUPS = {
  A: {
    name: "Content & Storytelling",
    program: "Truyền thông & Quan hệ Công chúng",
    desc:
      '"Người dệt nên hồn cốt thương hiệu." Thay vì chỉ viết lách, bạn là người kiến tạo cảm xúc và dẫn dắt tư duy công chúng qua những câu chuyện. Công việc của bạn là chắt lọc chất liệu đời thường, phù phép chúng thành những kịch bản, bài viết chạm đến trái tim và thay đổi nhận thức người đọc.'
  },
  B: {
    name: "PR & Corporate Communication",
    program: "Truyền thông & Quan hệ Công chúng",
    desc:
      '"Vị đại sứ thiết lập niềm tin." Bạn là cầu nối chiến lược giữa tổ chức và cộng đồng, nắm giữ sức mạnh của thông điệp để bảo vệ và lan tỏa uy tín thương hiệu. Bạn trực tiếp điều phối hình ảnh, phát ngôn và xây dựng những mối quan hệ bền vững với báo chí cũng như các bên liên quan.'
  },
  C: {
    name: "Planning & Account Management",
    program: "Truyền thông & Quan hệ Công chúng / Tổ chức Sự kiện",
    desc:
      '"Kiến trúc sư của những chiến dịch tổng lực." Bạn sở hữu tư duy hệ thống để biến những ý tưởng bay bổng thành kế hoạch thực thi hoàn hảo. Với vai trò quản trị, bạn là người kết nối các nguồn lực, điều phối tiến độ và đảm bảo mọi dự án truyền thông về đích đúng cam kết.'
  },
  D: {
    name: "Event & Creative Experience",
    program: "Tổ chức Sự kiện",
    desc:
      '"Phù thủy của những trải nghiệm thực tế." Không chỉ dừng lại ở ý tưởng trên giấy, bạn trực tiếp nhào nặn nên những không gian sự kiện sống động và đầy cảm hứng. Bạn làm chủ hiện trường, điều phối vận hành và kiến tạo nên những khoảnh khắc bùng nổ mà khán giả có thể chạm, nghe và cảm nhận.'
  },
  E: {
    name: "Digital Content & Social Media",
    program: "Truyền thông số",
    desc:
      '"Người dẫn dắt dòng chảy nội dung số." Bạn là chuyên gia tạo sức hút trên các nền tảng từ Facebook, TikTok đến YouTube. Bằng cách thấu hiểu hành vi người dùng trực tuyến, bạn duy trì "nhịp đập" cho thương hiệu và biến mỗi tương tác của khách hàng thành một kết nối trung thành.'
  },
  F: {
    name: "Digital Marketing & Performance",
    program: "Truyền thông số",
    desc:
      '"Chiến lược gia truyền thông dựa trên con số." Bạn biến dữ liệu thành kết quả tăng trưởng thực tế thông qua các công cụ quảng cáo và phân tích hành vi. Mọi quyết định của bạn đều dựa trên sự tối ưu hóa: chạy quảng cáo thông minh, đọc vị số liệu và điều chỉnh hoạt động để đạt được hiệu quả chuyển đổi cao nhất.'
  }
};

// ====== QUESTIONS: 12 questions with 6 choices A–F ======
const QUESTIONS = [
  {
    q: "Câu 1. Khi làm bài tập nhóm, bạn thường đảm nhận vai trò nào nhất?",
    choices: {
      A: "Viết nội dung, trình bày ý tưởng bằng chữ",
      B: "Đại diện nhóm nói chuyện, thuyết trình",
      C: "Sắp xếp công việc, chia việc cho mọi người",
      D: "Nghĩ ý tưởng để bài làm nổi bật, khác biệt",
      E: "Làm poster, bài đăng hoặc nội dung cho mạng xã hội",
      F: "Theo dõi xem bài làm có đạt yêu cầu, mục tiêu không"
    }
  },
  {
    q: "Câu 2. Điều nào khiến bạn cảm thấy “đã” nhất khi hoàn thành một sản phẩm?",
    choices: {
      A: "Nội dung rõ ràng, mạch lạc, có chiều sâu",
      B: "Mọi người hiểu đúng thông điệp nhóm muốn truyền tải",
      C: "Công việc chạy trơn tru, không bị rối",
      D: "Hoạt động/sản phẩm gây ấn tượng mạnh",
      E: "Nội dung được nhiều người xem, chia sẻ",
      F: "Kết quả đạt mục tiêu, số liệu cải thiện rõ"
    }
  },
  {
    q: "Câu 3. Trong giờ học, bạn hứng thú nhất với hoạt động nào?",
    choices: {
      A: "Viết bài, làm bài phân tích",
      B: "Thảo luận, tranh luận, phát biểu ý kiến",
      C: "Lập kế hoạch, chia timeline cho nhóm",
      D: "Nghĩ ý tưởng, concept cho bài tập",
      E: "Làm nội dung online, video, bài đăng",
      F: "So sánh kết quả, đánh giá hiệu quả bài làm"
    }
  },
  {
    q: "Câu 4. Nếu lớp bạn tổ chức một sự kiện, bạn muốn làm gì nhất?",
    choices: {
      A: "Viết kịch bản, nội dung giới thiệu",
      B: "Giao tiếp với thầy cô, khách mời",
      C: "Lập kế hoạch, theo dõi tiến độ",
      D: "Lên ý tưởng chương trình, hoạt động",
      E: "Làm nội dung truyền thông cho sự kiện",
      F: "Theo dõi số lượng người tham gia, hiệu quả chương trình"
    }
  },
  {
    q: "Câu 5. Khi làm việc nhóm, bạn thấy mình mạnh nhất ở điểm nào?",
    choices: {
      A: "Diễn đạt ý tưởng bằng lời viết",
      B: "Giao tiếp, tạo thiện cảm với người khác",
      C: "Tổ chức công việc rõ ràng",
      D: "Sáng tạo ý tưởng mới",
      E: "Bắt trend, hiểu người xem thích gì",
      F: "Phân tích, đánh giá kết quả"
    }
  },
  {
    q: "Câu 6. Bạn thường được mọi người nhờ làm việc gì?",
    choices: {
      A: "Viết bài, chỉnh nội dung",
      B: "Nói chuyện, giải thích, thuyết phục",
      C: "Nhắc deadline, theo sát tiến độ",
      D: "Nghĩ ý tưởng cho bài/sự kiện",
      E: "Làm bài đăng, video, nội dung mạng xã hội",
      F: "Kiểm tra kết quả, thống kê số liệu"
    }
  },
  {
    q: "Câu 7. Khi lướt mạng xã hội, bạn thường chú ý đến…",
    choices: {
      A: "Bài viết dài, nội dung có chiều sâu",
      B: "Cách các tổ chức, thương hiệu giao tiếp",
      C: "Cách một chiến dịch được triển khai",
      D: "Ý tưởng sáng tạo, hoạt động độc đáo",
      E: "Video, trend, nội dung viral",
      F: "Quảng cáo, số liệu lượt xem/tiếp cận"
    }
  },
  {
    q: "Câu 8. Nếu phải làm một bài đăng truyền thông, bạn quan tâm nhất điều gì?",
    choices: {
      A: "Nội dung đúng, rõ ràng",
      B: "Thông điệp phù hợp hình ảnh chung",
      C: "Bài đăng có đúng mục tiêu không",
      D: "Ý tưởng có đủ nổi bật không",
      E: "Bài đăng có dễ lan truyền không",
      F: "Bài đăng có đạt hiệu quả không"
    }
  },
  {
    q: "Câu 9. Bạn thích kiểu công việc nào hơn?",
    choices: {
      A: "Ngồi viết và chỉnh nội dung",
      B: "Giao tiếp, làm việc với nhiều người",
      C: "Lập kế hoạch và điều phối công việc",
      D: "Làm việc năng động, nhiều hoạt động",
      E: "Làm nội dung online mỗi ngày",
      F: "Theo dõi kết quả và tối ưu"
    }
  },
  {
    q: "Câu 10. Khi xem một chiến dịch truyền thông, bạn để ý nhất…",
    choices: {
      A: "Câu chuyện mà chiến dịch kể",
      B: "Hình ảnh và uy tín của thương hiệu",
      C: "Cách chiến dịch được tổ chức",
      D: "Ý tưởng và hoạt động trải nghiệm",
      E: "Mức độ lan tỏa trên mạng xã hội",
      F: "Kết quả và hiệu quả truyền thông"
    }
  },
  {
    q: "Câu 11. Môi trường làm việc nào khiến bạn thấy hứng thú hơn?",
    choices: {
      A: "Yên tĩnh, tập trung vào nội dung",
      B: "Giao tiếp nhiều, làm việc với con người",
      C: "Làm việc nhóm, có kế hoạch rõ ràng",
      D: "Năng động, di chuyển nhiều",
      E: "Online, gắn với mạng xã hội",
      F: "Có mục tiêu và kết quả cụ thể"
    }
  },
  {
    q: "Câu 12. Nếu phải chọn một hướng để phát triển lâu dài, bạn nghiêng về…",
    choices: {
      A: "Viết nội dung, kể chuyện, truyền tải thông tin",
      B: "Giao tiếp, xây dựng hình ảnh",
      C: "Lập kế hoạch, quản lý công việc",
      D: "Tổ chức sự kiện, hoạt động trải nghiệm",
      E: "Làm nội dung số, mạng xã hội",
      F: "Truyền thông gắn với hiệu quả và số liệu"
    }
  }
];

// ====== App state ======
let current = 0;
let answers = Array(QUESTIONS.length).fill(null); // store letters A–F

// ====== DOM ======
const screenStart = document.getElementById("screen-start");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const btnStart = document.getElementById("btn-start");
const btnBack = document.getElementById("btn-back");
const btnNext = document.getElementById("btn-next");
const btnRetry = document.getElementById("btn-retry");

const qTitle = document.getElementById("q-title");
const choicesEl = document.getElementById("choices");
const qCount = document.getElementById("q-count");
const barFill = document.getElementById("bar-fill");

const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultProgram = document.getElementById("result-program");
const runnerupBox = document.getElementById("runnerup");
const runnerupTitle = document.getElementById("runnerup-title");
const scoreTable = document.getElementById("score-table");

// ====== Helpers ======
function show(el){ el.classList.remove("hidden"); }
function hide(el){ el.classList.add("hidden"); }

function renderQuestion(){
  const item = QUESTIONS[current];
  qTitle.textContent = item.q;

  const progress = Math.round(((current) / QUESTIONS.length) * 100);
  barFill.style.width = `${progress}%`;
  qCount.textContent = `${current + 1}/${QUESTIONS.length}`;

  choicesEl.innerHTML = "";
  const selected = answers[current];

  Object.entries(item.choices).forEach(([letter, text]) => {
    const div = document.createElement("div");
    div.className = "choice" + (selected === letter ? " selected" : "");
    div.setAttribute("role","button");
    div.setAttribute("tabindex","0");
    div.onclick = () => selectChoice(letter);
    div.onkeydown = (e) => {
      if(e.key === "Enter" || e.key === " ") selectChoice(letter);
    };

    div.innerHTML = `
      <div class="letter">${letter}</div>
      <div class="text">${text}</div>
    `;
    choicesEl.appendChild(div);
  });

  btnBack.disabled = current === 0;
  btnNext.disabled = answers[current] === null;
  btnNext.textContent = (current === QUESTIONS.length - 1) ? "Finish" : "Next";
}

function selectChoice(letter){
  answers[current] = letter;
  renderQuestion();
}

function computeScores(){
  const scores = {A:0,B:0,C:0,D:0,E:0,F:0};
  for(const a of answers){
    if(a) scores[a] += 1; // 1 point per answer
  }
  return scores;
}

// Deterministic winner: highest score, tie breaks by A→F priority
function pickWinner(scores){
  let max = -Infinity;
  for (const k of Object.keys(scores)) max = Math.max(max, scores[k]);

  const tied = Object.keys(scores).filter(k => scores[k] === max);
  let winner = tied.sort((x,y) => TIE_PRIORITY.indexOf(x) - TIE_PRIORITY.indexOf(y))[0];

  // runner-up (optional)
  let runnerUp = null;
  if (SHOW_RUNNER_UP) {
    const sorted = Object.entries(scores)
      .sort((a,b) => b[1]-a[1] || (TIE_PRIORITY.indexOf(a[0]) - TIE_PRIORITY.indexOf(b[0])));
    runnerUp = sorted.find(([k]) => k !== winner)?.[0] ?? null;
  }

  return { winner, tied: tied.length > 1, tiedKeys: tied, runnerUp };
}

function renderResult(){
  const scores = computeScores();
  const { winner, tied, tiedKeys, runnerUp } = pickWinner(scores);

  // score detail table
  const sortedScores = Object.entries(scores)
    .sort((a,b) => b[1]-a[1] || (TIE_PRIORITY.indexOf(a[0]) - TIE_PRIORITY.indexOf(b[0])));

  scoreTable.innerHTML = "";
  sortedScores.forEach(([k,v])=>{
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `<strong>${GROUPS[k].name}</strong><span>${v}</span>`;
    scoreTable.appendChild(row);
  });

  // render top match (winner only)
  const g = GROUPS[winner];
  resultTitle.textContent = g.name;
  resultDesc.textContent = g.desc + (tied ? `\n\n(Lưu ý: Bạn đang hòa điểm giữa ${tiedKeys.map(k=>GROUPS[k].name).join(" / ")}. Hệ thống chọn kết quả theo ưu tiên để hiển thị gọn.)` : "");
  resultProgram.textContent = g.program;

  // runner-up
  if (SHOW_RUNNER_UP && runnerUp) {
    runnerupTitle.textContent = GROUPS[runnerUp].name;
    runnerupBox.classList.remove("hidden");
  } else {
    runnerupBox.classList.add("hidden");
  }
}

function goToQuiz(){
  hide(screenStart);
  hide(screenResult);
  show(screenQuiz);
  renderQuestion();
}

function goToResult(){
  hide(screenStart);
  hide(screenQuiz);
  show(screenResult);
  barFill.style.width = "100%";
  renderResult();
}

// ====== Events ======
btnStart.addEventListener("click", () => {
  current = 0;
  answers = Array(QUESTIONS.length).fill(null);
  goToQuiz();
});

btnBack.addEventListener("click", () => {
  if(current > 0) current--;
  renderQuestion();
});

btnNext.addEventListener("click", () => {
  if(!answers[current]) return;
  if(current < QUESTIONS.length - 1){
    current++;
    renderQuestion();
  } else {
    goToResult();
  }
});

btnRetry.addEventListener("click", () => {
  current = 0;
  answers = Array(QUESTIONS.length).fill(null);
  goToQuiz();
});
