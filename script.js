let QuizStart = false;

const Questions = 
[
	//["question number" , "question" , "answer 1" , "answer 2" ,"answer 3" , "answer 4"  ],
	["0", "what is 2 + 2" , "5" , "4" , "8" , "fish"],
	["1", "what is 2 + 3" , "5" , "4" , "8" , "fish"],
	["2", "what is 0 + 8" , "5" , "4" , "8" , "fish"]
	
];

const Answers = 
[
	//["question number", "answer number" , "reason not 1" , "reason not 2" , "reason not 3", "reason not 4"],
	["0" , "2" , "5 is not the answer" ,"", "8 is not the answer" , "fish is not the answer" ],
	["1" , "1" , "" ,"4 is not the answer", "8 is not the answer" , "fish is not the answer" ],
	["2" , "3" , "5 is not the answer" ,"4 is not the answer", "" , "fish is not the answer" ]
]
let OldQuestion = [];
let CurrentQuestion = 0;

function QuestionPicker(){
	let x = Math.floor(Math.random() * 3);
	for(let i = 0; i < OldQuestion.lenght;  i++){
		if (x == OldQuestion[i]){
			x = Math.floor(Math.random() * 3);
		}
	}
	OldQuestion.push(x);
	ShowQuestion(x);
	CurrentQuestion = x;
	console.log(CurrentQuestion);
}

function ShowQuestion(x){
	document.getElementById("QuestionScreen").innerText = Questions[x][1]
	document.getElementById("1").innerText = Questions[x][2]
	document.getElementById("2").innerText = Questions[x][3]
	document.getElementById("3").innerText = Questions[x][4]
	document.getElementById("4").innerText = Questions[x][5]
	
}



function ChoosenAnswer(x){
	if(QuizStart == false){
		QuizStart = true;
		QuestionPicker()
		return;
	}
	if(x == Answers[CurrentQuestion][1]){
		CorrectAnswer();
	}
	else{
		WrongAnswer(x);
	}
};

function CorrectAnswer(){
	document.getElementById("QuestionScreen").innerText = "you got it right"
	setTimeout(QuestionPicker, 1000);
	
}

function WrongAnswer(x){
	document.getElementById("QuestionScreen").innerText = Answers[CurrentQuestion][x+1]
	setTimeout(QuestionPicker, 1000);
}