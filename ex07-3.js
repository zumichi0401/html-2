function bmi() {

    var x = document.getElementById('input1').value;

    var y = document.getElementById('input2').value;

    x = Number(x) / 100;

    y = Number(y);

    alert(y / (x * x));

}
