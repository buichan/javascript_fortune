// JavaScript
console.log('読み込み完了');

const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');

// ボタンがクリックされたら、動作させる
drawButton.addEventListener('click', () => {

       // 0から1未満のランダムな数字を生成する
    const randomNumber = Math.random();
    console.log(randomNumber); // コンソールに表示（確認用）
    
      // 0.05 未満だったら
    if (randomNumber < 0.05) {
        resultDisplay.textContent = '大吉';
        document.body.classList.add('daikichi');

    // 0.4 未満だったら
    } else if (randomNumber < 0.4) {
        resultDisplay.textContent = '中吉';
        document.body.classList.add('chukichi');

    // 0.6 未満だったら
    } else if (randomNumber < 0.6) {
        resultDisplay.textContent = '小吉';
        document.body.classList.add('syoukichi');

    // 0.7 未満だったら
    } else if (randomNumber < 0.7) {
        resultDisplay.textContent = '末吉';
        document.body.classList.add('suekichi');

    // どちらでもない場合
    } else {
        resultDisplay.textContent = '吉';
        document.body.classList.add('kichi');
    }
});