const envelope = document.getElementById("envelope");
const envelopeStage = document.getElementById("envelopeStage");
const intro = document.getElementById("intro");
const letterWrap = document.getElementById("letterWrap");
const typedText = document.getElementById("typedText");
const cursor = document.getElementById("cursor");
const signature = document.getElementById("signature");
const continueButton = document.getElementById("continueButton");
const memories = document.getElementById("memories");
const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");
const backgroundMusic = document.getElementById("backgroundMusic");
const petalsContainer = document.getElementById("petals");

const letterMessage = `**¡Olasssss, mi amorsssssss!** ❤️

Sé que esta no es la forma tradicional de empezar una carta. Tengo entendido que normalmente se hacen de otra manera, pero no quería sonar tan formal, jajaja. La verdad desconozco si las cartas de cumpleaños o de amor deben escribirse así, pero prefiero que esta se sienta como nosotros: natural y hecha con mucho cariño.

Lo primero que quiero decirte es que nunca olvides lo especial que eres para mí. Quiero que recuerdes este día como un día hermoso, increíble y muy especial, porque celebra la existencia de una persona maravillosa.

No te voy a mentir, expresar todo lo que siento en una carta es un poquito difícil. A veces las palabras simplemente no llegan, pero cuando pienso en ti es como si de repente aparecieran miles de cosas que quisiera decirte. Desde que te conocí supe que eras una gran persona y una amistad increíble. Con el tiempo me has demostrado muchísimas veces que eres alguien en quien se puede confiar, alguien con un corazón enorme y que vale muchísimo.

Espero de todo corazón que tengas un día muy bonito. Sabes que siempre voy a desear lo mejor para ti. Y también quiero aprovechar para decirte algo que llevo un tiempo pensando. Últimamente no me he portado de la mejor manera por haber estado un poco desconfiado, y de verdad quiero pedirte perdón. Nunca ha sido mi intención hacerte sentir mal. Lo único que quiero es verte feliz y saber que estás bien, porque sé que eres una persona única y muy difícil de encontrar.

Jamás permitas que nadie... **nadien** jajajaja... te haga sentir menos de lo que eres. Nunca dejes que alguien te diga que no puedes o que te trate mal. Eres una mujer muy fuerte, muy inteligente y capaz de superar cualquier obstáculo. Hay momentos en los que de verdad logras sorprenderme por todo lo que sabes, por la manera en la que piensas y por la persona tan increíble que eres.

Deseo que logres cumplir todos tus sueños. Y quiero que sepas que siempre voy a estar aquí para apoyarte en todo lo que necesites. Si algún día quieres jugar, hablar, reír, llorar o simplemente desahogarte, puedes contar conmigo. Así como tú has estado para mí, yo también quiero estar para ti, siempre.

Sabes lo muchísimo que te amo, te admiro, te quiero y te adoro. Quizá no te lo digan tan seguido, pero créeme que muchas personas estamos orgullosas de ti. Y quiero que tengas muy claro que todo lo que estás leyendo no te lo digo solo porque hoy sea tu cumpleaños. No. Cada palabra que escribo aquí sale de mi corazón y la digo completamente en serio.

Tal vez a veces exagero un poquito con algunas cosas que te digo, jajaja, pero jamás diría algo con la intención de lastimarte. Lo único que deseo es lo mejor para ti y para nosotros. Me sería muy difícil imaginar una vida en la que no pudiera estar para ti o acompañarte cuando más me necesites.

Solo me queda desearte un increíble día, un increíble mes, un increíble año y, sobre todo, una vida llena de felicidad. Lo más importante para mí es que estés bien y que seas muy feliz.

Espero que recibas muchísimos regalotes, que comas muchísimo, que sonrías todo el día y que nunca olvides lo hermoso que es este día. Y si últimamente las cosas no han sido fáciles para ti, quiero que recuerdes que todo mejora poco a poco. Habrá momentos en los que te estreses o sientas ansiedad por querer lograr muchas cosas, pero créeme: todo llega a su tiempo. Lo bueno siempre se hace esperar.

Yo sé que vas a convertirte en una persona increíble, llena de éxitos, abundancia y sueños cumplidos. Te esperan cosas muy bonitas, porque eres una persona maravillosa y te las mereces.

Por favor, cuídate muchísimo en todo lo que hagas. Nunca olvides lo valiosa que eres y recuerda que siempre habrá alguien que creerá en ti, que te apoyará y que celebrará cada uno de tus logros.

**TE AMOOOOOOOOOOOO MUSHOOOOOOOOOOPPPPP.** ❤️🥹

**¡¡FELIZ CUMPLEAÑOS, MI MUNDO ENTEROPPP!!** 🥳🎂🎉

Con musho, musho, musho amor y muchísimo cariño. ❤️
`;

let opened = false;
let typingStarted = false;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeLetter(text) {
  if (typingStarted) return;
  typingStarted = true;

  for (let i = 0; i < text.length; i++) {
    typedText.textContent += text[i];

    let speed = 35;
    if (text[i] === "." || text[i] === "!" || text[i] === "?") speed = 260;
    if (text[i] === "," || text[i] === ":") speed = 120;
    if (text[i] === "\n") speed = 220;

    await wait(speed);
  }

  cursor.style.display = "none";
  signature.classList.add("is-visible");
  await wait(700);
  continueButton.classList.add("is-visible");
}

async function openEnvelope() {
  if (opened) return;
  opened = true;

  envelope.classList.add("open");
  intro.classList.add("is-hidden");

  try {
    backgroundMusic.volume = 0.35;
    await backgroundMusic.play();
    musicButton.classList.add("is-playing");
    musicText.textContent = "Pausar";
  } catch (error) {
    musicText.textContent = "Reproducir";
  }

  await wait(1100);
  envelopeStage.classList.add("is-done");

  // Forzamos al navegador a registrar el estado inicial antes de mostrarla.
  void letterWrap.offsetHeight;
  letterWrap.classList.add("is-visible");

  // Desplaza suavemente la vista para asegurar que la carta quede visible,
  // especialmente en móviles.
  await wait(450);
  letterWrap.scrollIntoView({ behavior: "smooth", block: "start" });

  await wait(750);
  typeLetter(letterMessage);
}

function toggleMusic() {
  if (backgroundMusic.paused) {
    backgroundMusic.play()
      .then(() => {
        musicButton.classList.add("is-playing");
        musicText.textContent = "Pausar";
      })
      .catch(() => {
        musicText.textContent = "Sin audio";
      });
  } else {
    backgroundMusic.pause();
    musicButton.classList.remove("is-playing");
    musicText.textContent = "Música";
  }
}

function showMemories() {
  memories.classList.add("is-visible");
  setTimeout(() => {
    memories.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function createPetals(amount = 24) {
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    const size = 8 + Math.random() * 10;
    const duration = 9 + Math.random() * 10;
    const delay = Math.random() * -18;
    const drift = -120 + Math.random() * 240;
    const rotation = 180 + Math.random() * 540;

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.45}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.setProperty("--drift", `${drift}px`);
    petal.style.setProperty("--rotation", `${rotation}deg`);

    petalsContainer.appendChild(petal);
  }
}

envelope.addEventListener("click", openEnvelope);
musicButton.addEventListener("click", toggleMusic);
continueButton.addEventListener("click", showMemories);

createPetals();
