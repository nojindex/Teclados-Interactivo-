/*const status = document.querySelector(".status");
const keys = [];

document.addEventListener("keydown", (ev) => {
  ev.preventDefault();
  const { key, code } = ev;
  status.innerHTML =
    `. Has pulsado la tecla <code>${key}</code> (${code}).<br>`
    + status.innerHTML;
  keys.push({ key, code });
  console.log(keys);
});*/

/*
const input = document.getElementById("input");

document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", () => {
    input.value += key.textContent;
  });
});

document.getElementById("space").addEventListener("click", () => {
  input.value += " ";
});

document.getElementById("backspace").addEventListener("click", () => {
  input.value = input.value.slice(0, -1);
});*/
/*
document.addEventListener("keydown" , (ev) => {
    toggleShift();
});*/


const input = document.getElementById("input");
let shiftActive = false;

input.addEventListener("input" , () => {
  input.size = input.value.length + 1;
});

//active numlock

const numlockBtn = document.getElementById("numLock");
let numLockActives = false;

numlockBtn.addEventListener("click" , () => {
    numLockActives = !numLockActives;
    numlockBtn.classList.toggle("active" , numLockActives);
    flashKey(numlockBtn);
});



function flashKey(key){
    key.classList.add("active-press");
    setTimeout(() => key.classList.remove("active-press") , 150);

}

// Manejo de teclas normales
document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", () => {
    let char = key.textContent;

    if(char === "Enter"){
      input.value += "\n";
    }
    else{
    
      input.value += shiftActive ? char.toUpperCase : char.toLocaleLowerCase();
      if (shiftActive) toggleShift(); // Se desactiva shift tras escribir
    }

    /*if (!shiftActive) char = char.toLowerCase();
    input.value += char;*/
    flashKey(key);
  
  });
});

// Espacio
document.getElementById("space").addEventListener("click", () => {
  input.value += " ";
  flashKey(document.getElementById("space"));
});

// Borrar
document.getElementById("backspace").addEventListener("click", () => {
  input.value = input.value.slice(0, -1);
  flashKey(document.getElementById("backspace"));
});

// Shift
document.getElementById("shift").addEventListener("click", () => {
  toggleShift();
  flashKey(document.getElementById("shift"));
});

function toggleShift() {
  shiftActive = !shiftActive;
  document.getElementById("shift").classList.toggle("active", shiftActive);
  document.querySelectorAll(".key").forEach(key => {
    if (shiftActive) {
      key.textContent = key.textContent.toUpperCase();
    } /*else {
      key.textContent = key.textContent.toLowerCase();
    }*/
  });
}




//mayuscuals 

/*const mayus = document.getElementById("Uppercase");
let acticveUppercase = false;

mayus.addEventListener("click" , () => {
    acticveUppercase = !acticveUppercase;

   /* document.querySelectorAll(".key").forEach(key => {
        if(/^[a-zA-ZñÑ]$/.test(key.textContent)){
             key.textContent = acticveUppercase ? key.textContent.toUpperCase() : key.textContent.toLowerCase();
        }
    });

    mayus.classList.toggle("active" , acticveUppercase);

    flashKey(mayus);
});*/

//elimianr todo el texto EJERCIDO

const eliminate = document.querySelector(".all");

eliminate.addEventListener("click" , () => {
    input.value = "";
});

//visualixzar en el 
document.addEventListener("keydown" , (e) => {
    e.preventDefault();

    let keyPressed = e.key.toUpperCase();

    /*if(keyPressed === 'CapsLock'){
        acticveUppercase = !acticveUppercase;
        mayus.classList.toggle("active", capsLockActive);
        flashKey(mayus);
        return;
    }*/

        //funcionalidadde apagar los numeros

        if(e.key === "NumLock"){
          const NumLock = Array.from(document.querySelectorAll(".key"))
                          .find(k => k.textContent === "NumLock");

            if(NumLock) flashKey(NumLock); numlockBtn.classList.toggle("active");
            return;
        }

        //funcionalida del enter
      if(e.key === "Enter"){
        input.value += "\n";
        const enterkey = Array.from(document.querySelectorAll(".key"))
                  .find(k => k.textContent === "Enter");

          if(enterkey) flashKey(enterkey);
          return;
      }

    let virtualKey = null;

      // Buscar la tecla virtual correspondiente
  document.querySelectorAll(".key").forEach(key => {
    if (key.textContent.toUpperCase() === keyPressed) virtualKey = key;
  });

  if (e.key === "Backspace") {
    input.value = input.value.slice(0, -1);
    flashKey(document.getElementById("backspace"));
  } else if (e.key === " ") {
    input.value += " ";
    flashKey(document.getElementById("space"));
  } else if (virtualKey) {
    const char = shiftActive ? virtualKey.textContent.toUpperCase() : virtualKey.textContent.toLowerCase();
    input.value += char;
    flashKey(virtualKey);
    if (shiftActive) toggleShift();
  } else if (e.key === "Shift") {
    toggleShift();
    flashKey(document.getElementById("shift"));
  }
});




