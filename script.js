function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

const quizData = {
    heart: [
        {q:"Heart chambers?",o:["2","3","4","5"],a:2},
        {q:"Heart pumps?",o:["Air","Blood","Food","Water"],a:1},
        {q:"Left ventricle?",o:["Lungs","Body","Brain","None"],a:1},
        {q:"Normal heart rate?",o:["50","70","90","120"],a:1},
        {q:"Pacemaker?",o:["AV node","SA node","Valve","Artery"],a:1}
    ],
    brain: [
        {q:"Brain weight?",o:["1kg","1.3kg","2kg","500g"],a:1},
        {q:"Largest part?",o:["Cerebrum","Pons","Medulla","Stem"],a:0},
        {q:"Balance?",o:["Cerebrum","Cerebellum","Stem","Lobe"],a:1},
        {q:"Brain protected by?",o:["Skin","Skull","Hair","Muscle"],a:1},
        {q:"Neuron?",o:["Bone","Nerve","Muscle","Blood"],a:1}
    ]
};

let currentQuiz = [];

function loadQuiz() {
    let type = document.getElementById("organSelect").value;
    let quizBox = document.getElementById("quizBox");
    quizBox.innerHTML = "";
    document.getElementById("result").innerText = "";

    currentQuiz = quizData[type];

    currentQuiz.forEach((q,i)=>{
        let html = `<div class="box"><p><b>${q.q}</b></p>`;
        q.o.forEach((opt,j)=>{
            html += `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label><br>`;
        });
        html += "</div>";
        quizBox.innerHTML += html;
    });
}

function submitQuiz() {
    let score = 0;
    currentQuiz.forEach((q,i)=>{
        let ans = document.querySelector(`input[name="q${i}"]:checked`);
        if(ans && parseInt(ans.value)===q.a) score++;
    });
    document.getElementById("result").innerText = "Score: "+score+"/5";
}

window.onload = loadQuiz;