const questions = [];

for(let i=1;i<=1000;i++){
questions.push({
question:"HSA sample question "+i,
answers:["Option A","Option B","Option C","Option D"],
correct:Math.floor(Math.random()*4),
explanation:"Explanation placeholder for question "+i
});
}