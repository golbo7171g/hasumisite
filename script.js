// ボタンがクリックされたときにアラートを表示する関数
function showMessage(sectionName) {
    alert(sectionName + ' のページへ移動します（デモ機能）');
    console.log(sectionName + ' button was clicked.');
}

// ページ読み込み時の処理
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    
    // カードを順番にふわっと表示させる（CSSのアニメーション遅延をJSで制御）
    cards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.2) + 's';
    });
});