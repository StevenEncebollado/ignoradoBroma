// Juego de clics: Botón que huye
function startClickGame() {
    const button = document.getElementById('runaway-button');
    button.style.display = 'block';

    button.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - button.offsetWidth);
        const y = Math.random() * (window.innerHeight - button.offsetHeight);
        button.style.left = `${x}px`;
        button.style.top = `${y}px`;
    });
}

// Juego de preguntas
function startQuizGame() {
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.style.display = 'block';

    const question = document.getElementById('quiz-question');
    const answer = document.getElementById('quiz-answer');
    const submit = document.getElementById('quiz-submit');
    const result = document.getElementById('quiz-result');

    const correctAnswer = 'ignorado';

    submit.addEventListener('click', () => {
        if (answer.value.toLowerCase() === correctAnswer) {
            result.textContent = '¡Correcto!';
        } else {
            result.textContent = '¡Incorrecto! Intenta de nuevo.';
        }
    });
}

// Juego de contador
function startCounterGame() {
    const counter = document.getElementById('counter');
    const counterButton = document.getElementById('counter-button');
    let count = 0;

    counterButton.addEventListener('click', () => {
        count++;
        counter.textContent = `Has hecho clic ${count} veces.`;
    });
}
