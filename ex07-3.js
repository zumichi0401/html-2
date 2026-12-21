function bmi() {

    var weight = document.getElementById('input1').value;
    var height = document.getElementById('input2').value;

    if (weight === "" || height === "") {
        alert("体重と身長を入力してください。");
        return;
    }

    weight = Number(weight);
    height = Number(height) / 100;

    if (weight <= 0 || height <= 0 ||
        !Number.isFinite(weight) || !Number.isFinite(height)) {
        alert("正しい数字を入力してください。");
        return;
    }

    var result = weight / (height * height);

    alert("BMIは" + result.toFixed(2) + "です。");

}
