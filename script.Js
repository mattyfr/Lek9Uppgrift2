function add(){
    let p1 = parseFloat(number1.value)
    let p2 = parseFloat(number2.value)
    let answer = (p1 + p2)
    document.getElementById("result").innerHTML = answer;
}
function sub(){
    let p1 = parseFloat(number1.value)
    let p2 = parseFloat(number2.value)
    let answer = (p1 - p2)
    document.getElementById("result").innerHTML = answer;
}
function mult(){
    let p1 = parseFloat(number1.value)
    let p2 = parseFloat(number2.value)
    let answer = (p1 * p2)
    document.getElementById("result").innerHTML = answer;
}
function div(){
    let p1 = parseFloat(number1.value)
    let p2 = parseFloat(number2.value)
    let answer = (p1 / p2)
    document.getElementById("result").innerHTML = answer;
}