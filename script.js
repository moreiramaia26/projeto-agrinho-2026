const checkBtn = document.getElementById('checkAnswer');
const result = document.getElementById('result');
const resetBtn = document.getElementById('resetQuiz');

checkBtn.addEventListener('click', () => {
    const answers = document.getElementsByName('answer');
    let selected = null;

    for (const answer of answers) {
        if (answer.checked) {
            selected = answer.value;
            break;
        }
    }

    if (selected === null) {
        result.textContent = "Por favor, escolha uma resposta.";
        result.style.color = "red";
    } else if (selected === "10") {
        result.textContent = "Correto! Fechar a torneira enquanto escova os dentes economiza muita água.";
        result.style.color = "green";
    } else {
        result.textContent = "Incorreto. A resposta correta é 10 segundos.";
        result.style.color = "red";
    }
});

resetBtn.addEventListener('click', () => {
    const answers = document.getElementsByName('answer');
    for (const answer of answers) {
        answer.checked = false;
    }
    result.textContent = "";
});