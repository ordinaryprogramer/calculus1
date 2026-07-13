const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 300;
canvas.height = window.innerHeight;

let scale = 40;
let originX = canvas.width / 2;
let originY = canvas.height / 2;

function graphToCanvas(x,y){
    return{
        x:originX+x*scale,
        y:originY-y*scale
    };
}

function drawAxes(){

    ctx.strokeStyle="gray";

    ctx.beginPath();
    ctx.moveTo(0,originY);
    ctx.lineTo(canvas.width,originY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(originX,0);
    ctx.lineTo(originX,canvas.height);
    ctx.stroke();
}

drawAxes();

function parseFunction(str){

    return function(x){

        return eval(
            str
            .replaceAll("^","**")
            .replaceAll("sin","Math.sin")
            .replaceAll("cos","Math.cos")
            .replaceAll("tan","Math.tan")
            .replaceAll("ln","Math.log")
            .replaceAll("sqrt","Math.sqrt")
        );

    }
}

function drawFunction(f){

    ctx.strokeStyle="blue";
    ctx.lineWidth=2;

    ctx.beginPath();

    for(let x=-20;x<=20;x+=0.01){

        let y=f(x);

        let p=graphToCanvas(x,y);

        if(x===-20)
            ctx.moveTo(p.x,p.y);
        else
            ctx.lineTo(p.x,p.y);
    }

    ctx.stroke();
}

let currentFunction;

document
.getElementById("drawBtn")
.addEventListener("click",()=>{

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawAxes();

    const expr=
    document.getElementById(
        "functionInput"
    ).value;

    currentFunction=parseFunction(expr);

    drawFunction(currentFunction);
});

function derivative(f,x){

    const h=0.0001;

    return (
        f(x+h)-f(x-h)
    )/(2*h);
}

let derivativeMode=false;

document
.getElementById("derivativeBtn")
.onclick=()=>{

    derivativeMode=true;
};

canvas.addEventListener("mousemove",(e)=>{

    if(!derivativeMode) return;
    if(!currentFunction) return;

    let x=
    (e.offsetX-originX)/scale;

    let y=
    currentFunction(x);

    let slope=
    derivative(
        currentFunction,
        x
    );

    document.getElementById(
        "xValue"
    ).innerText=
    x.toFixed(3);

    document.getElementById(
        "yValue"
    ).innerText=
    y.toFixed(3);

    document.getElementById(
        "slopeValue"
    ).innerText=
    slope.toFixed(3);
});

function integrate(f,a,b){

    let n=1000;

    let h=(b-a)/n;

    let sum=f(a)+f(b);

    for(let i=1;i<n;i++){

        if(i%2===0)
            sum+=2*f(a+i*h);

        else
            sum+=4*f(a+i*h);
    }

    return sum*h/3;
}

document
.getElementById("integrateBtn")
.addEventListener("click",()=>{

    if(!currentFunction)
        return;

    const a=
    Number(
    document.getElementById(
        "aValue"
    ).value);

    const b=
    Number(
    document.getElementById(
        "bValue"
    ).value);

    const area=
    integrate(
        currentFunction,
        a,
        b
    );

    document.getElementById(
        "areaValue"
    ).innerText=
    area.toFixed(5);
});