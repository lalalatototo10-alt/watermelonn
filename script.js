window.onload = function() {

  const fallArea = document.getElementById("fallArea");

  // 떨어지는 쥬스
  setInterval(() => {
    const img = document.createElement("img");
    img.src = "https://i.postimg.cc/CxjcPbmZ/watermelon-drink-png.png";

    img.style.left = Math.random() * window.innerWidth + "px";
    img.style.animationDuration = (2 + Math.random() * 2) + "s";

    fallArea.appendChild(img);

    setTimeout(() => {
      img.remove();
    }, 4000);
  }, 400);


  // ⭐ 원본 텍스트 저장 (핵심)
  const titleText = "수박주스";
  const descText = "여름에 딱!";

  function animate(el, text) {
    el.innerHTML = "";

    text.split("").forEach((char, i) => {
      const span = document.createElement("span");

      span.innerText = char;
      span.style.opacity = "0";
      span.style.display = "inline-block";
      span.style.transform = "translateY(50px)";
      span.style.transition = "0.5s";

      el.appendChild(span);

      setTimeout(() => {
        span.style.opacity = "1";
        span.style.transform = "translateY(0)";
      }, i * 150);
    });
  }

  // ⭐ 반복 실행 함수
  function loop() {
    animate(document.getElementById("title"), titleText);
    animate(document.getElementById("desc"), descText);

    setTimeout(loop, 3000); // 계속 반복
  }

  loop();
};