const layer = document.getElementById("heart-layer");
const galleryView = document.getElementById("gallery-view");
const albumButtons = document.querySelectorAll(".album-btn");

const albums = {
  momentos: [
    { src: "assets/imagen1.jpeg", title: "AMANDO MI VIDA A TU LADO", text: "Incluirte en mis planes son de mis momentos favoritos." },
    { src: "assets/imagen4.jpeg", title: "ESTANDO A TU LADO", text: "Cada instante contigo se vuelve especial y único." },
    { src: "assets/imagen6.jpeg", title: "COSAS NUEVAS", text: "De las primeras veces que conoci a tu familia." },
    { src: "assets/imagen8.jpeg", title: "NUESTRAS SONRISAS", text: "Todos los días nuestras risas contagian ." }
  ],
  besos: [
    { src: "assets/imagen11.jpeg", title: "CADA BESO", text: "Momentos llenos de calor, ternura y mucha emoción." },
    { src: "assets/imagen9.jpeg", title: "CADA CARICIA", text: "El tiempo se detiene y solo existes tú." },
    { src: "assets/imagen10.jpeg", title: "CADA DETALLE", text: "Estar a tu lado siempre se siente como el mejor lugar." },
    { src: "assets/imagen12.jpeg", title: "CADA TERNURA", text: "Hasta los momentos más simples se vuelven perfectos." }
  ],
  recuerdos: [
    { src: "assets/imagen13.jpeg", title: "TENER NUESTROS MOMENTOS", text: "Hablan de amor, de paciencia y de un cariño que no termina." },
    { src: "assets/imagen14.jpeg", title: "NUESTRO DIARIO", text: "Pequeñas cosas que se vuelven grandes cuando las compartimos." },
    { src: "assets/imagen15.jpeg", title: "SEGUIREMOS NUESTRA HISTORIA", text: "15 meses y todavía hay tanto por vivir y construir juntos." },
    { src: "assets/imagen16.jpeg", title: "UN PARA SIEMPRE", text: "Una página más de nuestra historia que siempre brillará." }
  ]
};

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = "💗";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.top = "110%";
  heart.style.animationDuration = 5 + Math.random() * 4 + "s";
  heart.style.fontSize = 1 + Math.random() * 1.2 + "rem";
  layer.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

function renderAlbum(albumKey) {
  const items = albums[albumKey] || albums.momentos;
  galleryView.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" />
      <div class="gallery-caption">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    galleryView.appendChild(card);
  });
}

albumButtons.forEach((button) => {
  button.addEventListener("click", () => {
    albumButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderAlbum(button.dataset.album);
  });
});

setInterval(createHeart, 500);
createHeart();
renderAlbum("momentos");
