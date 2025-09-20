const musica = document.getElementById("musica");
const btnNotificacion = document.getElementById("btnNotificacion");
const carta = document.getElementById("carta");
const btnAventura = document.getElementById("btnAventura");
const btnCofre = document.getElementById("btnCofre");
const btnValidarClave = document.getElementById("btnValidarClave");
const btnPropuesta = document.getElementById("btnPropuesta");
const popup = document.getElementById("popup");
const cerrarPopup = document.getElementById("cerrarPopup");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

// 1. Notificación → carta
btnNotificacion.addEventListener("click", () => {
  musica.play().catch(err => console.log("Autoplay bloqueado:", err));
  carta.style.display = "block";
  setTimeout(() => { btnAventura.style.display = "inline-block"; }, 1500);
});

// 2. Pasar a segunda parte
btnAventura.addEventListener("click", () => {
  document.getElementById("primeraParte").style.display = "none";
  document.getElementById("segundaParte").style.display = "block";
});

// 3. Mostrar cofre
btnCofre.addEventListener("click", () => {
  document.getElementById("segundaParte").style.display = "none";
  document.getElementById("cofreParte").style.display = "block";
});

// 4. Validar clave (Vietnam)
btnValidarClave.addEventListener("click", () => {
  const clave = document.getElementById("clave").value.trim().toLowerCase();
  if (clave === "vietnam") {
    document.getElementById("cofreParte").style.display = "none";
    document.getElementById("vietnamParte").style.display = "block";
  } else {
    document.getElementById("errorClave").style.display = "block";
  }
});

// 5. Mostrar popup de propuesta
btnPropuesta.addEventListener("click", () => {
  popup.style.display = "block";
});

// 6. Cerrar popup
cerrarPopup.addEventListener("click", () => {
  popup.style.display = "none";
});

// 7. Botón "No" que se escapa
btnNo.addEventListener("mouseover", () => {
  const x = Math.floor(Math.random() * (window.innerWidth - 100));
  const y = Math.floor(Math.random() * (window.innerHeight - 100));
  btnNo.style.left = `${x}px`;
  btnNo.style.top = `${y}px`;
});

// 8. Botón "Sí" con lluvia de rosas
btnSi.addEventListener("click", () => {
  for (let i = 0; i < 20; i++) {
    let rosa = document.createElement("div");
    rosa.classList.add("rosa");
    rosa.innerHTML = "🌹";
    rosa.style.left = Math.random() * 100 + "vw";
    rosa.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(rosa);

    setTimeout(() => { rosa.remove(); }, 6000);
  }
  alert("💖 ¡Sí! Esta será nuestra historia de amor eterno 💍");
});
