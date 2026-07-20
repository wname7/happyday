document.addEventListener("DOMContentLoaded", () => {
    createStars();
    createInitialConfetti();
    setupCardAnimations();
    setupCardLighting();
    setupCardClicks();
});

/**
 * Crea pequeñas estrellas en el fondo.
 */
function createStars() {
    const starsContainer = document.getElementById("stars");

    if (!starsContainer) return;

    const amount = window.innerWidth < 600 ? 45 : 85;

    for (let i = 0; i < amount; i++) {
        const star = document.createElement("span");
        const size = randomNumber(1, 3);

        star.className = "star";

        star.style.left = `${randomNumber(0, 100)}%`;
        star.style.top = `${randomNumber(0, 100)}%`;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.setProperty(
            "--duration",
            `${randomNumber(2, 6)}s`
        );

        star.style.setProperty(
            "--delay",
            `${randomNumber(-5, 0)}s`
        );

        starsContainer.appendChild(star);
    }
}

/**
 * Confeti inicial de cumpleaños.
 */
function createInitialConfetti() {
    const confettiContainer = document.getElementById("confetti");

    if (!confettiContainer) return;

    const colors = [
        "#ff79b9",
        "#b978ff",
        "#f3a8cf",
        "#d3a7ff",
        "#ffffff"
    ];

    const amount = window.innerWidth < 600 ? 18 : 32;

    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            createConfettiPiece(confettiContainer, colors);
        }, i * 90);
    }
}

/**
 * Crea una pieza individual de confeti.
 */
function createConfettiPiece(container, colors) {
    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.style.left = `${randomNumber(5, 95)}%`;
    piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration = `${randomNumber(5, 9)}s`;
    piece.style.setProperty(
        "--drift",
        `${randomNumber(-130, 130)}px`
    );

    container.appendChild(piece);

    piece.addEventListener("animationend", () => {
        piece.remove();
    });
}

/**
 * Muestra las tarjetas cuando entran en pantalla.
 */
function setupCardAnimations() {
    const cards = document.querySelectorAll(".gift-card");

    if (!cards.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const card = entry.target;
                const cardIndex = [...cards].indexOf(card);

                setTimeout(() => {
                    card.classList.add("visible");
                }, cardIndex * 80);

                observer.unobserve(card);
            });
        },
        {
            threshold: 0.12
        }
    );

    cards.forEach((card) => observer.observe(card));
}

/**
 * Hace que el brillo de cada tarjeta siga el mouse.
 */
function setupCardLighting() {
    const cards = document.querySelectorAll(".gift-card");

    cards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rectangle = card.getBoundingClientRect();

            const mouseX = event.clientX - rectangle.left;
            const mouseY = event.clientY - rectangle.top;

            card.style.setProperty("--mouse-x", `${mouseX}px`);
            card.style.setProperty("--mouse-y", `${mouseY}px`);
        });
    });
}

/**
 * Añade una animación breve antes de abrir cada sección.
 */
function setupCardClicks() {
    const cards = document.querySelectorAll(".gift-card");

    cards.forEach((card) => {
        card.addEventListener("click", (event) => {
            const destination = card.getAttribute("href");

            if (!destination || destination.startsWith("#")) {
                return;
            }

            event.preventDefault();

            card.classList.add("opening");

            document.body.style.transition =
                "opacity 350ms ease, transform 350ms ease";

            document.body.style.opacity = "0";
            document.body.style.transform = "scale(1.01)";

            setTimeout(() => {
                window.location.href = destination;
            }, 330);
        });
    });
}

/**
 * Devuelve un número aleatorio.
 */
function randomNumber(minimum, maximum) {
    return Math.random() * (maximum - minimum) + minimum;
}