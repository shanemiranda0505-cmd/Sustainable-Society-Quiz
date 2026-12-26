let QuizStart = false;
let score = 0
const TOTAL_TIME = 10;
let timeLeft = TOTAL_TIME;
let timerId = null;


const Questions = 
[
	//["question number" , "question" , "answer 1" , "answer 2" ,"answer 3" , "answer 4"  ],
	["0", "Which action helps save electricity in a university classroom?" , "Leaving the lights on" , "Switching off lights when not needed" , "Keeping the air conditioner on all day" , "Charging devices unnecessarily"],
	["1", "Which of the following is a renewable energy source?" , "Coal" , "Petroleum" , "Solar energy" , "Natural gas"],
	["2", "What is the best air-conditioner temperature to help reduce electricity consumption?" , "16°C" , "18°C" , "10°C" , "24–26°C"],
	["3", "What should you do with an empty plastic water bottle?","Throw it anywhere","Put it in the correct recycling bin","Burn it","Leave it in the classroom"],
	["4", "Which item can be composted?","Plastic bag","Fruit peel","Glass bottle","Aluminium can"],
	["5", "What is the main purpose of the 3Rs?","Read, Review, Repeat","Remove, Replace, Repair","Refill, Return, Recover","Reduce, Reuse, Recycle"],
	["6", "Which action helps reduce waste at university?","Bringing a reusable water bottle","Using disposable cups every day","Printing every document","Throwing away unused paper"],
	["7", "Which action helps conserve water?","Leaving the tap running","Taking unnecessarily long showers","Washing one item at a time","Turning off the tap while brushing your teeth"],
	["8", "What should you do if you notice a leaking tap on campus?","Ignore it","Report it to the maintenance team","Leave it running","Use more water"],
	["9", "Why is it important to conserve clean water?","Clean water is unlimited","Water is not important for humans","Conserving water increases pollution","Clean water is essential for people and the environment"],
	["10","Which practice can reduce energy consumption when using a laptop?","Keeping it on overnight","Keeping maximum brightness all the time","Lowering screen brightness when appropriate","Leaving unnecessary applications running"],
	["11","What is one environmental benefit of using solar energy?","It reduces dependence on fossil fuels","It produces more air pollution","It increases fossil fuel consumption","It creates more plastic waste"],
	["12","Why should we avoid leaving electrical appliances on standby unnecessarily?","They produce clean energy","They save more electricity","They may still consume electricity","They improve air quality"],
	["13","Which of these is an example of reusing an item?","Throwing away an old container","Burning used paper","Buying a new plastic bottle every day","Using an old jar to store stationery"],
	["14","What is the correct way to manage food waste?","Mix it with recyclable paper","Throw it into drains","Burn it in an open area","Compost suitable food scraps"],
	["15","Which material generally takes a long time to decompose naturally?","Plastic bottle","Banana peel","Paper","Vegetable scraps"],
	["16","What is the benefit of using digital notes instead of printing everything?","It increases paper waste","It increases electricity waste in every case","It reduces paper consumption","It creates more plastic waste"],
	["17","Which activity usually wastes the most water?","Turning off the tap after use","Fixing leaking pipes","Leaving a water tap running unnecessarily","Collecting rainwater for gardening"],
	["18","What is rainwater harvesting?","Removing water from rivers","Collecting and storing rainwater for later use","Pouring drinking water into drains","Increasing water pollution"],
	["19","Which action can help reduce water usage when washing clothes?","Using the washing machine with a full load","Washing only one item at a time","Leaving the tap running","Washing clothes several times unnecessarily"]
	
];

const Answers = [
	//["question number", "answer number" , "reason not 1" , "reason not 2" , "reason not 3", "reason not 4"],
	["0", "2", "Leaving lights on wastes electricity", "", "Keeping the air conditioner on all day uses excess power", "Charging devices unnecessarily wastes electricity"],
	["1", "3", "Coal is a non-renewable fossil fuel", "Petroleum is a non-renewable fossil fuel", "", "Natural gas is a non-renewable fossil fuel"],
	["2", "4", "16°C makes the air conditioner work harder and use more electricity", "18°C uses more energy than recommended energy-saving settings", "10°C is far below standard comfort and wastes energy", ""],
	["3", "2", "Littering pollutes the environment and harms wildlife", "", "Burning plastic releases toxic fumes and pollutants", "Leaving waste in a classroom creates litter and mess"],
	["4", "2", "Plastic bags do not biodegrade safely in compost", "", "Glass does not decompose into organic matter", "Aluminium is a metal and cannot be composted"],
	["5", "4", "Read, Review, Repeat is a study habit, not the 3Rs", "Remove, Replace, Repair is not the standard 3Rs framework", "Refill, Return, Recover are not the standard 3Rs", ""],
	["6", "1", "", "Single-use cups generate unnecessary disposable waste", "Printing everything wastes paper and ink", "Discarding unused paper creates avoidable waste"],
	["7", "4", "Leaving a tap running wastes clean water", "Long showers consume excessive water", "Washing single items uses more water per load than full loads", ""],
	["8", "2", "Ignoring a leak allows water to be wasted continuously", "", "Leaving it running wastes clean water", "Using more water increases total waste"],
	["9", "4", "Fresh, clean water is a limited resource", "Water is vital for human survival and health", "Conserving water does not increase pollution", ""],
	["10", "3", "Leaving a laptop on overnight consumes unnecessary power", "Maximum brightness drains more battery and power", "", "Idle background apps keep CPU activity and power draw higher"],
	["11", "1", "", "Solar energy generates electricity with minimal air emissions", "Solar energy reduces rather than increases fossil fuel use", "Solar power generation does not create plastic waste"],
	["12", "3", "Standby mode does not generate clean energy", "Standby mode does not save electricity compared to turning off", "", "Standby mode does not improve air quality"],
	["13", "4", "Throwing an item away is disposal, not reuse", "Burning paper destroys it rather than reusing it", "Buying new bottles daily creates more waste", ""],
	["14", "4", "Mixing food waste contaminates recyclable paper", "Putting food scraps in drains can cause blockages and pollution", "Open burning causes air pollution and is harmful", ""],
	["15", "1", "", "Banana peels decompose relatively quickly", "Paper breaks down much faster than plastic", "Vegetable scraps decompose quickly into organic matter"],
	["16", "3", "Digital notes reduce rather than increase paper waste", "Digital notes do not always waste more electricity than printing", "", "Digital notes do not generate plastic waste"],
	["17", "3", "Turning off taps prevents water waste", "Fixing leaks stops water loss", "", "Collecting rainwater saves municipal water"],
	["18", "2", "Removing water from rivers is river extraction, not rainwater harvesting", "", "Pouring clean water into drains wastes it", "Rainwater harvesting does not increase pollution"],
	["19", "1", "", "Washing one item at a time uses water inefficiently", "Leaving a tap running wastes water", "Repeated unnecessary washing wastes water and energy"]
];
let OldQuestion = [];
let CurrentQuestion = 0;

function QuestionPicker(){
	let x = Math.floor(Math.random() * Questions.length);
	while (OldQuestion.includes(x)) {
		x = Math.floor(Math.random() * Questions.length);
	}
	document.getElementById("but1").disabled = false;
	document.getElementById("but2").disabled = false;
	document.getElementById("but3").disabled = false;
	document.getElementById("but4").disabled = false;
	OldQuestion.push(x);
	ShowQuestion(x);
	CurrentQuestion = x;
	console.log(CurrentQuestion);
	startTimer();
	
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
	document.getElementById("QuestionScreen").innerText = "you got it right";
	let timebonus = timeLeft * 100;
	//console.log(timebonus);
	score = score + 200 + timebonus;
	StopOrNext();
	
}

function WrongAnswer(x){
	document.getElementById("QuestionScreen").innerText = Answers[CurrentQuestion][x+1];
	StopOrNext();
}

function StopOrNext(){
	if(OldQuestion.length < 10){
		document.getElementById("but1").disabled = true;
		document.getElementById("but2").disabled = true;
		document.getElementById("but3").disabled = true;
		document.getElementById("but4").disabled = true;
		setTimeout(QuestionPicker, 1500);
	}
	else{
		QuizEnd();
	}
}

function QuizEnd(){
	document.getElementById("QuestionScreen").innerText = "Your score:" + score;
	document.getElementById("but1").disabled = true;
	document.getElementById("but2").disabled = true;
	document.getElementById("but3").disabled = true;
	document.getElementById("but4").disabled = true;
}

function startTimer() {
	clearInterval(timerId);
	timeLeft = TOTAL_TIME;
	//updateTimerDisplay();

	timerId = setInterval(() => {
		timeLeft = Math.max(0, Number((timeLeft - 0.1).toFixed(1)));
		//updateTimerDisplay();

		if (timeLeft === 0) {
			clearInterval(timerId);
			handleTimeout();
		}
	}, 100);
}

function handleTimeout(){
	document.getElementById("QuestionScreen").innerText = "Sorry out of time";
	StopOrNext();
}

/*function updateTimerDisplay() {
	const timerEl = document.getElementById("TimerScreen");
	if (timerEl) {
		timerEl.innerText = `Time: ${Math.ceil(timeLeft)}s`;
	}
}*/