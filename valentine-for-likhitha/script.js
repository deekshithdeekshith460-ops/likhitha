// Move the NO button
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
});

// YES button clicked
function yesClicked() {
  const music = document.getElementById("music");
  if (music) music.play();

  document.getElementById("mainBox").innerHTML = `
    <h1>Yayyy 💖</h1>
    <h2>You just made me the happiest person 😍</h2>
    <p>Happy Valentine's Day, Likhitha 💕</p>

    <button onclick="finalSurprise()" style="
      padding:12px 25px;
      font-size:18px;
      border-radius:20px;
      border:none;
      background:hotpink;
      color:white;
      cursor:pointer;
      margin-top:20px;
    ">
      One Last Surprise 😳✨
    </button>

    <p style="margin-top:15px;">— Deekshith 💌</p>
  `;
}

// FINAL SURPRISE
function finalSurprise() {
  document.getElementById("mainBox").innerHTML = `
    <h1>Us 💞</h1>
    <img src="us.jpg" style="width:250px;border-radius:20px;margin:20px 0;">
    <p style="font-size:18px;line-height:1.6;">
      From laughs to fights, from silence to chaos —
      every moment with you is my favorite chapter.
      I don’t just choose you today,
      I choose you every single day ❤️
    </p>
  `;
}
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

// create heart every 400ms
setInterval(createHeart, 400);