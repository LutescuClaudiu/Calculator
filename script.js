function add(a,b){
    return a+b;
}
function substract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}
function operate (a, operator, b){
    if(operator=="+")
        return add(a,b);
    if(operator=="-")
        return substract(a,b);
    if(operator=="*")
        return multiply(a,b);
    if(operator=="/")
        return divide(a,b);
}
let a=0;
let b=0;
let lastOperator="+";
let c=1;
const calcScreen=document.querySelector("#calculatorScreen");
const btn0=document.querySelector("#nr0");
const btn1=document.querySelector("#nr1");
const btn2=document.querySelector("#nr2");
const btn3=document.querySelector("#nr3");
const btn4=document.querySelector("#nr4");
const btn5=document.querySelector("#nr5");
const btn6=document.querySelector("#nr6");
const btn7=document.querySelector("#nr7");
const btn8=document.querySelector("#nr8");
const btn9=document.querySelector("#nr9");
const brnAdd=document.querySelector("#add");
const brnSubstract=document.querySelector("#substract");
const brnMultiply=document.querySelector("#multiply");
const brnDivide=document.querySelector("#divide");
const brnEquals=document.querySelector("#equals");
const btnClear=document.querySelector("#clear");
btn0.addEventListener("click", () => {
  a=a*10+0;
  calcScreen.textContent=a;
});
btn1.addEventListener("click", () => {
  a=a*10+1;
  calcScreen.textContent=a;
});
btn2.addEventListener("click", () => {
  a=a*10+2;
  calcScreen.textContent=a;
});
btn3.addEventListener("click", () => {
  a=a*10+3;
  calcScreen.textContent=a;
});
btn4.addEventListener("click", () => {
  a=a*10+4;
  calcScreen.textContent=a;
});
btn5.addEventListener("click", () => {
  a=a*10+5;
  calcScreen.textContent=a;
});
btn6.addEventListener("click", () => {
  a=a*10+6;
  calcScreen.textContent=a;
});
btn7.addEventListener("click", () => {
  a=a*10+7;
  calcScreen.textContent=a;
});
btn8.addEventListener("click", () => {
  a=a*10+8;
  calcScreen.textContent=a;
});
btn9.addEventListener("click", () => {
  a=a*10+9;
  calcScreen.textContent=a;
});
brnAdd.addEventListener("click", ()=> {
    b=a+b;
    a=0;
    calcScreen.textContent=b+"+";
    lastOperator="+";
})
brnSubstract.addEventListener("click", ()=> {
    b=b-a;
    a=0;
    calcScreen.textContent=b+"-";
    lastOperator="-";
})
brnMultiply.addEventListener("click", ()=> {
    c=a*c;
    a=0;
    calcScreen.textContent=c+"x";
    lastOperator="*";
})
brnDivide.addEventListener("click", ()=> {
    c=a/c;
    a=0;
    calcScreen.textContent=c+"/";
    lastOperator="/";
})
btnClear.addEventListener("click", () =>{
    a=0;
    b=0;
    calcScreen.textContent="0";
    c=1;
})
brnEquals.addEventListener("click", ()=> {
    if(lastOperator=="*"||lastOperator=="/"){
        c=operate(c,lastOperator,a);
        calcScreen.textContent="="+c;
    }
    else{
        b=operate(b,lastOperator,a);
        calcScreen.textContent="="+b;
    }
    a=0;
    b=0;
    c=1;
})