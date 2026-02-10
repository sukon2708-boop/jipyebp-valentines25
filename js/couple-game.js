const questions = [
  {
    q: "ถ้าได้หยุดยาว 3 วัน อยากทำอะไรกับเรามากที่สุด",
    c: ["A) นอนดูหนัง กินขนม อยู่ด้วยกันทั้งวัน", 
      "B) ไปเที่ยวต่างจังหวัด ถ่ายรูปคู่", 
      "C) ออกไปลองร้านใหม่ ๆ เดินเล่นชิล ๆ"],
    correct: 1,

  },
  {
    q: "สิ่งเล็ก ๆ อะไรจากเราที่ทำให้แฟนยิ้มได้เสมอ?",
    c: ["A) น้ำเสียงเวลาเราพูด", 
      "B) การกระทำที่ไม่ต้องพูดอะไร", 
      "C) แค่การได้อยู่ใกล้กัน"],
    correct: 2,

  },
  {
    q: "ถ้าวันหนึ่งแฟนเหนื่อยมาก แฟนอยากใช้เวลากับเราแบบไหน",
    c: ["A) อยู่ข้าง ๆ โดยไม่ต้องคุยเยอะ", 
      "B) เล่าเรื่องทุกอย่างให้เราฟัง", 
      "C) ทำอะไรธรรมดา ๆ ด้วยกัน"],
    correct: 2,

  },
  {
    q: "อะไรคือความหมายของ “ความสุข” สำหรับแฟน เมื่อมีเราอยู่ด้วย",
    c: ["A) ความรู้สึกอบอุ่น", 
      "B) ความสบายใจ", 
      "C) การไม่ต้องเป็นใครนอกจากตัวเอง"],
    correct: 1,

  },
  {
    q: "ถ้าให้เลือกหนึ่งอย่างที่แฟนอยากเก็บไว้กับเราให้นานที่สุด",
    c: ["A) ความทรงจำ", "B) ความรู้สึกดี ๆ", "C) เวลาที่ได้อยู่ด้วยกัน"],
    correct: 2,

  }
];

let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
