function bmi() {

    var weight = document.getElementById('input1').value;
    var height = document.getElementById('input2').value;

    weight = Number(weight);
    height = Number(height) / 100;

    var result = weight / (height * height);

    alert("BMIは" + result.toFixed(2) + "です。");

}
