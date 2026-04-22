function submitQuiz() {
    let score = 0;
    let total = 5;
    let resultsHTML = "";

    // Correct answers
    let answers = {
        q1: "blue ribbon",
        q2: "Phil Knight",
        q3: "Greek goddess of victory",
        q4: "Nike Air",
        q5: ["Marketing Innovation", "Product Design", "Globalization"]
    };

    // Q1
    let q1 = document.getElementById("q1").value.toLowerCase();
    if (q1.includes(answers.q1)) {
        score++;
        resultsHTML += "<p class='correct'>Q1 Correct</p>";
    } else {
        resultsHTML += "<p class='incorrect'>Q1 Incorrect (Answer: Blue Ribbon Sports)</p>";
    }

    // Q2–Q4
    for (let i = 2; i <= 4; i++) {
        let selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && selected.value === answers[`q${i}`]) {
            score++;
            resultsHTML += `<p class='correct'>Q${i} Correct</p>`;
        } else {
            resultsHTML += `<p class='incorrect'>Q${i} Incorrect (Answer: ${answers[`q${i}`]})</p>`;
        }
    }

    // Q5 (multi-select)
    let selectedOptions = document.querySelectorAll('input[name="q5"]:checked');
    let selectedValues = Array.from(selectedOptions).map(el => el.value);

    let correctArray = answers.q5;

    if (JSON.stringify(selectedValues.sort()) === JSON.stringify(correctArray.sort())) {
        score++;
        resultsHTML += "<p class='correct'>Q5 Correct</p>";
    } else {
        resultsHTML += "<p class='incorrect'>Q5 Incorrect (Answers: Marketing Innovation, Product Design, Globalization)</p>";
    }

    // Final result
    let pass = score >= 3 ? "PASS" : "FAIL";

    resultsHTML += `<h2>Score: ${score}/${total}</h2>`;
    resultsHTML += `<h2>${pass}</h2>`;

    document.getElementById("results").innerHTML = resultsHTML;
}

function resetQuiz() {
    document.getElementById("quizForm").reset();
    document.getElementById("results").innerHTML = "";
}