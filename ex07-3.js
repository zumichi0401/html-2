function bmi() {
    var height = Number(document.getElementById('height').value) / 100;
    var weight = Number(document.getElementById('weight').value);

    var result =weight / (height = height);

    alert(result);
}
