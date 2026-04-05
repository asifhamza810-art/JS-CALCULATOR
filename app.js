var number1 = document.getElementById("num1")
var number2 = document.getElementById("num2")

function Add(){
    var n1 = number1.value;
    var n2 = number2.value;
    var add = Number(n1) + Number(n2);
    var output = n1 + " + " + n2 + " = " + add;
    document.getElementById("result").innerText = output;
}

function Subtract(){
    var n1 = number1.value;
    var n2 = number2.value;
    var subtract = Number(n1) - Number(n2);
    var output = n1 + " - " + n2 + " = " + subtract;
    document.getElementById("result").innerText = output;
}

function Multiply(){
    var n1 =number1.value;
    var n2 = number2.value;
    var multi = Number(n1) * Number(n2);
    var output = n1 + " * " + n2 + " = " + multi;
    document.getElementById("result").innerText = output;
}

function Divide(){
    var n1 = number1.value;
    var n2 = number2.value;
    var divide = Number(n1) / Number(n2);
    var output = n1 +" / " + n2 + " = " + divide;
    document.getElementById("result").innerText = output;
}

function Clear(){
    number1.value = "";
    number2.value = "";
    document.getElementById("result").innerText = "";
    
}
