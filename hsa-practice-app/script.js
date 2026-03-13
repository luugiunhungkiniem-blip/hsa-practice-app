let q;
let examQuestions = [];
let current = 0;
let answers = [];
let time = 3600;

function randomQuestion(){
q = questions[Math.floor(Math.random()*questions.length)];

document.getElementById("question").innerText = q.question;

let html="";

q.answers.forEach((a,i)=>{
html += `<label><input type="radio" name="a" value="${i}">${a}</label>`;
});

document.getElementById("answers").innerHTML = html;
}

function check(){
let selected = document.querySelector('input[name="a"]:checked');

if(!selected) return;

let exp = document.getElementById("explanation");

if(parseInt(selected.value) === q.correct){
exp.innerText = "Correct! " + q.explanation;
}else{
exp.innerText = "Wrong. Correct answer: " + q.answers[q.correct];
}
}

function startExam(){

let shuffled=[...questions].sort(()=>0.5-Math.random());
examQuestions=shuffled.slice(0,50);

loadExamQuestion();
startTimer();

}

function loadExamQuestion(){

let question=examQuestions[current];

document.getElementById("question").innerText="Question "+(current+1)+": "+question.question;

let html="";

question.answers.forEach((a,i)=>{
html+=`<label><input type="radio" name="a" value="${i}">${a}</label>`;
});

document.getElementById("answers").innerHTML=html;

}

function next(){

let selected=document.querySelector('input[name="a"]:checked');

if(selected){
answers[current]=parseInt(selected.value);
}

if(current<49){
current++;
loadExamQuestion();
}

}

function submitExam(){

let score=0;

examQuestions.forEach((q,i)=>{
if(answers[i]===q.correct){
score++;
}
});

document.getElementById("result").innerText="Score: "+score+" / 50";

localStorage.setItem("lastScore",score);

}

function startTimer(){

setInterval(()=>{

time--;

let m=Math.floor(time/60);
let s=time%60;

document.getElementById("timer").innerText=m+":"+s;

if(time<=0){
submitExam();
}

},1000);

}

if(window.location.pathname.includes("practice")){
randomQuestion();
}

if(window.location.pathname.includes("exam")){
startExam();
}