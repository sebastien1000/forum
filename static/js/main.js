document.addEventListener("DOMContentLoaded", () => {

    // document.getElementById() cherche dans le HTML la balise qui a cet id=""
    // On stocke le résultat dans une constante pour pouvoir l'utiliser plus bas
    const popup = document.getElementById("postPopup");        // La fenêtre popup
    const openBtn = document.getElementById("openPostPopup");  // Le bouton pour ouvrir
    const closeBtn = document.getElementById("closePostPopup"); // Le bouton pour fermer

    // On vérifie que ces deux éléments existent bien dans le HTML
    // Si l'un d'eux est introuvable, il vaut "null" et le code planterait sans ce if
    if (openBtn && popup) {
        // .onclick est une propriété : on lui assigne une fonction () => {}
        // Cette fonction s'exécutera automatiquement à chaque clic sur openBtn
        openBtn.onclick = () => {
            // .style.display modifie directement le CSS de l'élément
            // "flex" = visible (équivalent à écrire display: flex en CSS)
            popup.style.display = "flex";
            // document.body.style.overflow bloque le scroll de la page
            // "hidden" = l'utilisateur ne peut plus faire défiler la page derrière le popup
            document.body.style.overflow = "hidden";
        };
    }

    if (closeBtn && popup) {
        closeBtn.onclick = () => {
            // "none" = invisible (équivalent à écrire display: none en CSS)
            popup.style.display = "none";
            // "" = valeur vide, ce qui rétablit le comportement par défaut du scroll
            document.body.style.overflow = "";
        };
    }

    if (popup) {
        // On écoute les clics sur le popup lui-même (le fond semi-transparent)
        // "e" est l'objet événement, il contient les infos sur le clic
        popup.onclick = (e) => {
            // e.target est l'élément HTML précis sur lequel la souris a cliqué
            // Si c'est exactement le popup (le fond) et pas un élément à l'intérieur...
            if (e.target === popup) {
                popup.style.display = "none"; // ...on ferme le popup
                document.body.style.overflow = ""; // ...et on rétablit le scroll
            }
        };
    }

    // On récupère les trois éléments liés à la sélection de catégorie
    const newCategoryCheckbox = document.getElementById("newCategoryCheckbox");
    const newCategoryGroup = document.getElementById("new-category-group");
    const newCategoryInput = document.getElementById("new-category");

    if (newCategoryCheckbox && newCategoryGroup && newCategoryInput) {
        newCategoryCheckbox.addEventListener("change", () => {
            if (newCategoryCheckbox.checked) {
                newCategoryGroup.style.display = "block";
                newCategoryInput.required = true;
            } else {
                newCategoryGroup.style.display = "none";
                newCategoryInput.required = false;
                newCategoryInput.value = "";
            }
        });
    }

    // On récupère le bouton qui affiche le nom de l'utilisateur et le menu déroulant
    const burgerBtn = document.getElementById("burgerBtn");
    const burgerMenu = document.getElementById("burgerMenu");

    // On vérifie que ces deux éléments existent bien dans le HTML
    if (burgerBtn && burgerMenu) {
        // Au clic sur le bouton, on bascule l'affichage du menu
        // "e" est l'objet événement, il contient les infos sur le clic
        burgerBtn.onclick = (e) => {
            // e.stopPropagation() empêche le clic de "remonter" jusqu'au document
            // Sans ça, le listener sur document (plus bas) recevrait aussi ce clic
            // et fermerait le menu aussitôt qu'il vient de s'ouvrir
            e.stopPropagation();

            // .classList.toggle() ajoute la classe "open" si elle est absente, la retire si elle est présente
            // C'est le CSS de .burger-menu.open { display: block } qui rend le menu visible
            burgerMenu.classList.toggle("open");
        };

        // On écoute les clics sur toute la page
        // Si l'utilisateur clique n'importe où en dehors du menu, on le ferme
        document.addEventListener("click", () => {
            // .classList.remove() retire la classe "open" du menu
            // Sans la classe "open", le CSS repasse le menu en display: none
            burgerMenu.classList.remove("open");
        });
    }

    const loginStage = document.getElementById("loginStage");
    const loginForm = document.getElementById("loginForm");
    const loginSubmit = document.getElementById("loginSubmit");
    const loginWarning = document.getElementById("loginWarning");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    if (
        loginStage &&
        loginForm &&
        loginSubmit &&
        loginWarning &&
        emailInput &&
        passwordInput
    ) {
        let escapeCount = 0;
        let lastEscapeTime = 0;
        const authCard = loginForm;
        const pointerDeviceQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

        const getRestPosition = () => {
            const stageRect = loginStage.getBoundingClientRect();
            const cardRect = authCard.getBoundingClientRect();
            const buttonRect = loginSubmit.getBoundingClientRect();
            const centeredLeft = (stageRect.width - buttonRect.width) / 2;
            const belowCardTop = cardRect.bottom - stageRect.top + 16;
            const maxTop = Math.max(16, stageRect.height - buttonRect.height - 16);

            return {
                left: Math.max(16, centeredLeft),
                top: Math.min(belowCardTop, maxTop),
            };
        };

        const isFormReady = () => {
            const emailFilled = emailInput.value.trim() !== "" && emailInput.checkValidity();
            const passwordFilled = passwordInput.value.trim().length >= 8;

            return emailFilled && passwordFilled;
        };

        const setWarningVisibility = () => {
            if (isFormReady()) {
                loginWarning.textContent = "";
                loginWarning.classList.remove("is-visible");
                return;
            }

            if (escapeCount >= 5) {
                loginWarning.textContent = "Remplis les champs avant de te connecter.";
                loginWarning.classList.add("is-visible");
            }
        };

        const setButtonReadyState = () => {
            const restPosition = getRestPosition();

            if (isFormReady()) {
                loginSubmit.classList.add("is-ready");
                loginSubmit.classList.remove("is-escaping");
                loginSubmit.style.left = `${restPosition.left}px`;
                loginSubmit.style.top = `${restPosition.top}px`;
                loginSubmit.style.transform = "translateX(0)";
            } else if (window.innerWidth <= 600 || !pointerDeviceQuery.matches) {
                loginSubmit.classList.remove("is-escaping");
                loginSubmit.classList.add("is-ready");
                loginSubmit.style.left = `${restPosition.left}px`;
                loginSubmit.style.top = `${restPosition.top}px`;
                loginSubmit.style.transform = "translateX(0)";
            } else {
                loginSubmit.classList.add("is-ready");
                loginSubmit.style.left = `${restPosition.left}px`;
                loginSubmit.style.top = `${restPosition.top}px`;
                loginSubmit.style.transform = "translateX(0)";
            }
        };

        const moveButtonAway = (clientX, clientY) => {
            if (isFormReady() || window.innerWidth <= 600 || !pointerDeviceQuery.matches) {
                return;
            }

            const stageRect = loginStage.getBoundingClientRect();
            const buttonRect = loginSubmit.getBoundingClientRect();
            const maxLeft = Math.max(16, stageRect.width - buttonRect.width - 16);
            const maxTop = Math.max(16, stageRect.height - buttonRect.height - 16);
            const pointerX = typeof clientX === "number" ? clientX - stageRect.left : stageRect.width / 2;
            const pointerY = typeof clientY === "number" ? clientY - stageRect.top : stageRect.height / 2;

            let bestLeft = 16;
            let bestTop = 16;
            let bestDistance = -1;

            for (let i = 0; i < 24; i += 1) {
                const candidateLeft = 16 + Math.random() * (maxLeft - 16);
                const candidateTop = 16 + Math.random() * (maxTop - 16);
                const buttonCenterX = candidateLeft + buttonRect.width / 2;
                const buttonCenterY = candidateTop + buttonRect.height / 2;
                const distance = Math.hypot(buttonCenterX - pointerX, buttonCenterY - pointerY);

                if (distance > bestDistance) {
                    bestDistance = distance;
                    bestLeft = candidateLeft;
                    bestTop = candidateTop;
                }
            }

            loginSubmit.classList.remove("is-ready");
            loginSubmit.classList.add("is-escaping");
            loginSubmit.style.left = `${bestLeft}px`;
            loginSubmit.style.top = `${bestTop}px`;
            loginSubmit.style.transform = "translate(0, 0)";
        };

        const attemptEscape = (event) => {
            const now = Date.now();

            if (now - lastEscapeTime < 250) {
                return;
            }

            lastEscapeTime = now;
            escapeCount += 1;
            setWarningVisibility();
            moveButtonAway(event?.clientX, event?.clientY);
        };

        const maybeEscapeFromPointer = (event) => {
            if (isFormReady() || window.innerWidth <= 600 || !pointerDeviceQuery.matches) {
                return;
            }

            const buttonRect = loginSubmit.getBoundingClientRect();
            const distance = Math.hypot(
                event.clientX - (buttonRect.left + buttonRect.width / 2),
                event.clientY - (buttonRect.top + buttonRect.height / 2),
            );

            if (distance < 110) {
                attemptEscape(event);
            }
        };

        [emailInput, passwordInput].forEach((input) => {
            input.addEventListener("input", () => {
                setButtonReadyState();
                setWarningVisibility();
            });
        });

        loginStage.addEventListener("mousemove", maybeEscapeFromPointer);

        loginSubmit.addEventListener("mouseenter", (event) => {
            if (!isFormReady()) {
                attemptEscape(event);
            }
        });

        loginSubmit.addEventListener("click", (event) => {
            if (!isFormReady()) {
                event.preventDefault();
                attemptEscape(event);
            }
        });

        loginForm.addEventListener("submit", (event) => {
            if (!isFormReady()) {
                event.preventDefault();
                escapeCount += 1;
                setWarningVisibility();
                moveButtonAway();
            }
        });

        window.addEventListener("resize", setButtonReadyState);
        setButtonReadyState();
        setWarningVisibility();
    }

});
