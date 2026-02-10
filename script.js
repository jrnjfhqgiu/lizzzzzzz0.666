const musica = document.getElementById("musicaFondo");
musica.volume = 0.5;
musica.play().catch(()=>{});

function mostrar(id){
  document.querySelectorAll(".pantalla").forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

document.getElementById("btnEmpezar").onclick=()=>mostrar("nivel1");

/* NIVEL 1 PUZZLE */
const puzzle=document.getElementById("puzzleContainer");
let piezas=[];
for(let i=0;i<16;i++){
  let d=document.createElement("div");
  d.className="pieza";
  d.style.backgroundPosition=`${(i%4)*33}% ${Math.floor(i/4)*33}%`;
  d.dataset.i=i;
  piezas.push(d);
}
piezas.sort(()=>Math.random()-0.5);
piezas.forEach(p=>puzzle.appendChild(p));

let sel=null;
puzzle.onclick=e=>{
  if(!e.target.classList.contains("pieza"))return;
  if(!sel){ sel=e.target; return;}
  [sel.style.backgroundPosition,e.target.style.backgroundPosition]=
  [e.target.style.backgroundPosition,sel.style.backgroundPosition];
  sel=null;
  if([...puzzle.children].every((p,i)=>p.dataset.i==i))
    document.getElementById("nivel1Frase").classList.remove("oculto");
};

/* BOTONES CONTINUAR */
document.querySelectorAll(".btnContinuar").forEach(b=>{
  b.onclick=()=>mostrar(b.dataset.next);
});

/* NIVEL 2 SOPA */
const palabras=["ENTRETODAS","LASPERSONAS","DELMUNDO","SIEMPRE","TEELEGIRIA","TI"];
const sopa=document.getElementById("sopaContainer");
for(let i=0;i<12;i++){
  let row=document.createElement("div");
  for(let j=0;j<12;j++){
    let s=document.createElement("span");
    s.textContent=String.fromCharCode(65+Math.random()*26);
    s.onclick=()=>{
      if(palabras.some(p=>p.includes(s.textContent))) s.className="correct";
      else s.className="incorrect";
      if(document.querySelectorAll(".correct").length>20)
        document.getElementById("nivel2Frase").classList.remove("oculto");
    };
    row.appendChild(s);
  }
  sopa.appendChild(row);
}

/* NIVEL 3 DISPAROS */
const cont=document.getElementById("corazonesContainer");
"MI AMOR POR TI ES TAN GRANDE QUE PUEDE CON TODO".split(" ").forEach(t=>{
  let c=document.createElement("div");
  c.className="corazon";
  c.textContent=t;
  c.style.top=Math.random()*350+"px";
  c.style.left=Math.random()*500+"px";
  cont.appendChild(c);
  c.onclick=()=>{
    c.remove();
    if(cont.children.length===0)
      document.getElementById("nivel3Frase").classList.remove("oculto");
  };
});

/* NIVEL 4 */
let tiempo=16;
const contador=document.getElementById("contador");
let int=setInterval(()=>{
  tiempo--; contador.textContent=tiempo;
  if(tiempo===0){
    clearInterval(int);
    document.getElementById("nivel4Frase").classList.remove("oculto");
  }
},1000);
document.onclick=()=>location.reload();

/* NIVEL 5 */
let si=document.getElementById("btnSi");
let no=document.getElementById("btnNo");
no.onclick=()=>{
  no.style.left=Math.random()*300+"px";
  si.style.transform="scale(1.2)";
};
si.onclick=()=>{
  document.getElementById("mensajeFinal").classList.remove("oculto");
};

document.getElementById("btnCarta").onclick=()=>{
  document.getElementById("sobre").classList.remove("oculto");
};
document.getElementById("sobreRojo").onclick=()=>{
  document.getElementById("carta").style.display="block";
};
