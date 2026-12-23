const Questions = 
[
	["question number" , "question" , "answer 1" , "answer 2" ,"answer 3" , "answer 4"  ],
	["1", "what is 2 + 2" , "5" , "4" , "8" , "fish"]
	
];

const Answers = 
[
	["question number", "answer number" , "reason not 1" , "reason not 2" , "reason not 3", "reason not 4"],
	["1" , "2" , "5 is not the answer" ,"", "8 is not the answer" , "fish is not the answer" ]
]
let OldQuestion = [];
let CurrentQuestion = 0;

function QuestionPicker(){
	let x = math.random * 11;
	for(let i = 0; i < OldQuestion.lenght;  i++){
		if (x == OldQuestion[i]){
			x = Math.floor(Math.random * 11);
		}
		else{
			OldQuestion.push(x);
			ShowQuestion(x);
			CurrentQuestion = x;
		}
	}
}

function ShowQuestion(let x){
	document.getElementById("QuestionScreen").innerText = Questions[x][1]
	document.getElementById("1").innerText = Questions[x][2]
	document.getElementById("2").innerText = Questions[x][3]
	document.getElementById("3").innerText = Questions[x][4]
	document.getElementById("4").innerText = Questions[x][5]
	
}



function ChoosenAnswer(let x){
	if(x == Answer[CurrentQuestion][])
};