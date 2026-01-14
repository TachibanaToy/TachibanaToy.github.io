function showContent(tabId, element) {
    // すべてのタブを非表示にする
    document.getElementById("home").style.display = "none";
    document.getElementById("history").style.display = "none";
    document.getElementById("publications").style.display = "none";
    document.getElementById("presentations").style.display = "none";

    // 指定したタブのみ表示
    document.getElementById(tabId).style.display = "block";

    // すべてのボタンの「active」クラスを削除
    let buttons = document.querySelectorAll(".tab-button");
    buttons.forEach(btn => btn.classList.remove("active"));

    // クリックされたボタンに「active」クラスを追加
    element.classList.add("active");
}