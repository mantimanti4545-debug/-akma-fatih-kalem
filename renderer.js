let currentUser=null;

function login(){
  const email=document.getElementById("email").value;
  const pass=document.getElementById("password").value;

  if(email && pass){
    currentUser=email;
    alert("Giriş başarılı: "+email);
  }else{
    alert("Bilgileri doldur");
  }
}

/* CANVAS */
const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth-260;
canvas.height=window.innerHeight;

let drawing=false;
let mode="brush";

canvas.onmousedown=e=>{
 drawing=true;
 ctx.beginPath();
 ctx.moveTo(e.offsetX,e.offsetY);
};

canvas.onmousemove=e=>{
 if(!drawing) return;
 ctx.lineWidth=size.value;
 ctx.lineCap="round";
 ctx.strokeStyle=mode==="brush"?color.value:"white";
 ctx.lineTo(e.offsetX,e.offsetY);
 ctx.stroke();
};

canvas.onmouseup=()=>drawing=false;

function setBrush(){mode="brush";}
function setEraser(){mode="eraser";}
function clearCanvas(){ctx.clearRect(0,0,canvas.width,canvas.height);}

function download(){
 const a=document.createElement("a");
 a.href=canvas.toDataURL();
 a.download="fatih.png";
 a.click();
}

function newPage(){
 clearCanvas();
}

/* AI */
async function aiBackground(){
 const url=await window.api.aiBackground();
 const img=new Image();
 img.crossOrigin="anonymous";
 img.src=url;
 img.onload=()=>ctx.drawImage(img,0,0,canvas.width,canvas.height);
}

async function aiImage(){
 const prompt=document.getElementById("prompt").value;
 const url=await window.api.aiImage(prompt);
 const img=new Image();
 img.crossOrigin="anonymous";
 img.src=url;
 img.onload=()=>ctx.drawImage(img,0,0,canvas.width,canvas.height);
}