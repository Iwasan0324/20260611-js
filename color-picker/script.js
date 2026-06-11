const text = document.querySelector("#colorText");
// console.log(text);
const color = document.querySelector("#colorPicker");
// console.log(color);

// カラーピッカーを操作したときの一連の動作（colorBg関数）
const colorBg = () => {
    // console.log("colorBg関数発動")
    // 選択した色をbodyの背景色に設定
    document.body.style.backgroundColor = color.value;
    // documentは文書なのでhtmlのこと
    // htmlのbodyのstyleの背景色を色コードの値に変えるという意味

    // カラーコードをテキストとして表示
    text.textContent = `カラーコード：${color.value}`;
}

// カラーピッカーが変更されたら、colorBg関数を発動
color.addEventListener("input", colorBg);