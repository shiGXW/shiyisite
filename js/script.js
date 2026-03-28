// 语言切换逻辑
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".lang-switch button");
  const contents = document.querySelectorAll(".lang-content");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;

      // 切换按钮样式
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      // 切换内容显示
      contents.forEach(content => {
        if (content.dataset.lang === lang) {
          content.classList.add("active");
        } else {
          content.classList.remove("active");
        }
      });
    });
  });
});
