const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const hintText = document.getElementById("hintText");

const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const letterText = document.getElementById("letterText");

let opening = false;
let letterOpened = false;

const MESSAGE = `
ถึงพี่กาฟิวส์ วาเลนไทน์นี้คีนอยากบอกว่า คีนรักนะ และดีใจมากที่มีพี่กาฟิวส์อยู่ข้างๆ แค่ได้อยู่ด้วยกัน พูดคุยกันในแต่ละวัน มันก็ทำให้คีนรู้สึกสบายใจแล้ว ขอบคุณที่คอยอยู่ด้วยกัน ไม่ว่าจะวันธรรมดา หรือวันที่คีนดื้อเก่งมากๆ พี่ก็ยังไม่หนีไปไหน 😆 คีนอาจจะชอบแกล้ง ชอบกวน ชอบทำให้พี่บ่นบ่อยๆ แต่ทั้งหมดนี่แกล้งเพราะรักจริงๆ นะ อยู่ด้วยกันไปเรื่อยๆ แบบนี้แหละ คีนรักและมีความสุขดีมาก ๆ 💕  จาก คีน 💌
`;

// 📨 คลิกที่ซองจดหมาย
openLetter.addEventListener("click", () => {

  // ถ้าเปิดแล้ว → คลิกเพื่ออ่านจดหมาย
  if (letterOpened) {
    openModal();
    return;
  }

  if (opening) return;
  opening = true;

  // ซ่อนคำแนะนำ
  hintText.style.display = "none";

  // ปรับปุ่ม
  readBtn.textContent = "กำลังเปิดจดหมาย...";

  // letter2
  openLetter.classList.remove("letter-closed");
  openLetter.src = "assets/letter2.png";

  // ไป letter3
  setTimeout(() => {
    openLetter.src = "assets/letter3.png";
    letterOpened = true;
    opening = false;

    readBtn.textContent = "อ่านจดหมาย";
  }, 600);
});

// ปุ่มอ่านจดหมาย
readBtn.addEventListener("click", () => {
  if (!letterOpened) return;
  openModal();
});

// เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ปิด modal
closeModalBtn.addEventListener("click", () => {
  modalBackdrop.style.display = "none";
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    modalBackdrop.style.display = "none";
  }
});
