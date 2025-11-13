export type Level =
	| 'beginner'
	| 'elementary'
	| 'pre-intermediate'
	| 'intermediate';

export interface Question {
	id: number;
	question: string;
	options: string[];
	correctAnswer: number;
	score: number;
}

export interface TestData {
	[key: string]: Question[];
}

export const testQuestions: TestData = {
	beginner: [
		{
			id: 1,
			question: 'What is the plural of "cat"?',
			options: ['cats', 'catz', 'cates', 'catt'],
			correctAnswer: 0,
			score: 4,
		},
		{
			id: 2,
			question: 'She ___ a teacher.',
			options: ['am', 'are', 'is', 'to be'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 3,
			question:
				'How many letters are in the English alphabet? (ingliz alifbosida nechta harf bor?)',
			options: ['20', '22', '24', '26'],
			correctAnswer: 3,
			score: 4,
		},
		{
			id: 4,
			question: 'What color is the sun?',
			options: ['Yellow', 'Green', 'Black', 'White'],
			correctAnswer: 0,
			score: 4,
		},
		{
			id: 5,
			question: 'Which number is "seven"?',
			options: ['5', '6', '7', '8'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 6,
			question: 'Which one is a verb? (qaysi biri fe`l so`z turkumiga kiradi?)',
			options: ['fast', 'run', 'beautiful', 'chair'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 7,
			question: 'Choose the correct sentence (to`g`ri tuzilgan gapni tanlang):',
			options: [
				'I are happy',
				'She am happy',
				'They are happy',
				'He are happy',
			],
			correctAnswer: 2,
			score: 6,
		},
		{
			id: 8,
			question: 'What time is it? 🕑 2:00',
			options: ["Two o'clock", "Three o'clock", "Four o'clock", "Five o'clock"],
			correctAnswer: 0,
			score: 6,
		},
		{
			id: 9,
			question:
				'Which word means the same as "small" ("small" so`zning ma\'nodoshini toping)?',
			options: ['Large', 'Tiny', 'Tall', 'Happy'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 10,
			question: 'Choose the correct article: "___ orange"',
			options: ['a', 'an', 'the', 'some'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 11,
			question: 'What is the past of "go"?',
			options: ['goed', 'going', 'went', 'goes'],
			correctAnswer: 2,
			score: 10,
		},
		{
			id: 12,
			question: 'Which is a correct question?',
			options: [
				'What you name?',
				'Your name what is?',
				'What is your name?',
				'Is what your name?',
			],
			correctAnswer: 2,
			score: 10,
		},
		{
			id: 13,
			question: 'Choose the correct preposition: "The dog is ___ the box."',
			options: ['on', 'with', 'of', 'by'],
			correctAnswer: 0,
			score: 10,
		},
		{
			id: 14,
			question: 'What is the plural of "child"?',
			options: ['Childs', 'Childes', 'Children', 'Childen'],
			correctAnswer: 2,
			score: 10,
		},
		{
			id: 15,
			question: 'Choose the correct sentence:',
			options: [
				'He have a dog.',
				'She has a cat.',
				'We has a dog.',
				'I has a cat.',
			],
			correctAnswer: 1,
			score: 10,
		},
	],
	elementary: [
		{
			id: 1,
			question: 'I ___ to school every day.',
			options: ['going', 'go', 'goes', 'am going'],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 2,
			question: 'She ___ like pizza',
			options: ["don't", "isn't", "doesn't", "hasn't"],
			correctAnswer: 2,
			score: 3,
		},
		{
			id: 3,
			question: 'Which sentence is correct?',
			options: ['I can to swim', 'I can swim', 'I swim can', 'I can swimming'],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 4,
			question: "What's the past of have?",
			options: ['has', 'had', 'haved', 'having'],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 5,
			question: "What's the antonym for early?",
			options: ['quick', 'late', 'fast', 'last'],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 6,
			question: 'My father is a doctor. ___ works in a hospital.',
			options: ['She', 'It', 'You', 'He'],
			correctAnswer: 3,
			score: 4,
		},
		{
			id: 7,
			question: 'How ___ is that smartphone?',
			options: ['many', 'long', 'much', 'far'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 8,
			question: 'They ___ in London last year',
			options: ['are', 'is', 'were', 'was'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 9,
			question: 'We ___ TV when she called.',
			options: ['watch', 'were watching', 'watched', 'are watching'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 10,
			question: 'Choose the correct question:',
			options: [
				'Where you are from?',
				'From where you are?',
				'You are from where?',
				'Where are you from?',
			],
			correctAnswer: 3,
			score: 4,
		},
		{
			id: 11,
			question: "I have two brothers, but I don't have ___ sisters.",
			options: ['much', 'any', 'some', 'many'],
			correctAnswer: 1,
			score: 5,
		},
		{
			id: 12,
			question: 'Can you play the guitar?',
			options: ['No, I can', "Yes, I don't", 'Yes, I can', 'No, I do'],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 13,
			question: 'Which sentence is in the future tense?',
			options: [
				'She goes to work',
				'She is going to school',
				'She will go to school',
				'She went to school',
			],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 14,
			question: 'Which word is a comparative adjective?',
			options: ['tall', 'taller', 'tallest', 'the tall'],
			correctAnswer: 1,
			score: 5,
		},
		{
			id: 15,
			question: 'I usually ___ breakfast at 8 a.m',
			options: ['eating', 'ate', 'eat', 'eats'],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 16,
			question: "There aren't ___ oranges left.",
			options: ['some', 'much', 'many', 'any'],
			correctAnswer: 3,
			score: 6,
		},
		{
			id: 17,
			question: 'Which one is a countable noun?',
			options: ['Water', 'Sugar', 'Banana', 'Milk'],
			correctAnswer: 2,
			score: 6,
		},
		{
			id: 18,
			question: '___ you ever been to France?',
			options: ['Did', 'Do', 'Have', 'Has'],
			correctAnswer: 2,
			score: 6,
		},
		{
			id: 19,
			question: 'Choose the correct sentence:',
			options: [
				"He don't like coffee",
				"He doesn't likes coffee",
				"He doesn't like coffee",
				"He doesn't like coffeee",
			],
			correctAnswer: 2,
			score: 6,
		},
		{
			id: 20,
			question: 'I prefer tea ___ coffee',
			options: ['than', 'with', 'to', 'or'],
			correctAnswer: 2,
			score: 6,
		},
		{
			id: 21,
			question: "This is the ___ film I've ever seen!",
			options: ['most good', 'best', 'better', 'more good'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 22,
			question: 'What time does the train leave?',
			options: [
				'It leaves on Monday',
				'It leave at 3',
				'It leaves at 3:00 p.m.',
				'It left 3',
			],
			correctAnswer: 2,
			score: 2,
		},
		{
			id: 23,
			question: 'My friends ___ to the party last weekend.',
			options: ['comes', 'came', 'coming', 'come'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 24,
			question: 'I enjoy ___ to music in my free time.',
			options: ['listen', 'to listen', 'listening', 'listened'],
			correctAnswer: 2,
			score: 2,
		},
		{
			id: 25,
			question: 'The bank is ___ the supermarket and the post office.',
			options: ['behind', 'under', 'between', 'opposite'],
			correctAnswer: 2,
			score: 2,
		},
	],
	'pre-intermediate': [
		{
			id: 1,
			question: 'If it rains tomorrow, we ___ go to the park.',
			options: ['can', "won't", "don't", "didn't"],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 2,
			question: "I've lived in this city ___ 2015.",
			options: ['for', 'during', 'since', 'at'],
			correctAnswer: 2,
			score: 3,
		},
		{
			id: 3,
			question: "He said he ___ busy and couldn't come.",
			options: ['is', 'was', 'were', 'has been'],
			correctAnswer: 1,
			score: 3,
		},
		{
			id: 4,
			question: "I'm not used to ___ early.",
			options: ['wake up', 'woke', 'waking up', 'wakes'],
			correctAnswer: 2,
			score: 3,
		},
		{
			id: 5,
			question: 'You should ___ a doctor about that.',
			options: ['see', 'seeing', 'saw', 'sees'],
			correctAnswer: 0,
			score: 3,
		},
		{
			id: 6,
			question: "They haven't finished the project ___, have they?",
			options: ['already', 'yet', 'ever', 'just'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 7,
			question: 'Which word is a synonym of angry?',
			options: ['calm', 'sad', 'mad', 'cool'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 8,
			question: 'I wish I ___ more time to study.',
			options: ['have', 'had', 'has', 'having'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 9,
			question: 'She was tired, ___ she went to bed early.',
			options: ['or', 'because', 'so', 'but'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 10,
			question: "I ___ my keys! I can't find them anywhere.",
			options: ['lose', 'was losing', 'have lost', 'had lost'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 11,
			question: 'This hotel is much ___ than the other one.',
			options: ['good', 'more better', 'better', 'best'],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 12,
			question: "I'm looking forward to ___ you again.",
			options: ['see', 'sees', 'seeing', 'seen'],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 13,
			question: 'Which sentence is correct?',
			options: [
				'They was late',
				"He don't like cheese",
				'We were at the museum',
				'She have a big family',
			],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 14,
			question: "What's the opposite of borrow?",
			options: ['bring', 'lend', 'return', 'keep'],
			correctAnswer: 1,
			score: 5,
		},
		{
			id: 15,
			question: 'When I arrived, they ___ dinner.',
			options: ['have', 'has', 'were having', 'had'],
			correctAnswer: 2,
			score: 5,
		},
		{
			id: 16,
			question: "He's a fast runner. He runs ___ than me.",
			options: ['more fast', 'faster', 'fastest', 'fastly'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 17,
			question: 'Which is a correct question tag?',
			options: [
				"You're coming, don't you?",
				"You like it, don't you?",
				'You can help, will you?',
				"She's here, isn't she?",
			],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 18,
			question: 'I usually go jogging ___ the morning.',
			options: ['on', 'in', 'at', 'to'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 19,
			question: "She didn't go to the meeting, ___ she?",
			options: ["isn't", 'did', "didn't", 'does'],
			correctAnswer: 1,
			score: 6,
		},
		{
			id: 20,
			question: 'The film was very boring. I almost ___ asleep.',
			options: ['fell', 'fall', 'fallen', 'falling'],
			correctAnswer: 0,
			score: 6,
		},
		{
			id: 21,
			question: "Let's go out for dinner, ___?",
			options: ["don't we", 'shall we', "won't we", 'will we'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 22,
			question: 'I prefer reading books ___ watching TV.',
			options: ['to', 'than', 'from', 'with'],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 23,
			question: 'They ___ in the same apartment for years.',
			options: ['have lived', 'lived', 'live', 'are living'],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 24,
			question: 'Choose the correct indirect question:',
			options: [
				'Can you tell me where the bank is?',
				'Can you tell me where is the bank?',
				'Can you tell me the bank where is?',
				'Can you tell me is where the bank?',
			],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 25,
			question: "I'm tired because I ___ very well last night.",
			options: ["don't sleep", "wasn't sleep", "didn't sleep", "haven't slept"],
			correctAnswer: 2,
			score: 2,
		},
	],
	intermediate: [
		{
			id: 1,
			question: "If I ___ time tomorrow, I'll help you with your project.",
			options: ['will have', 'have', 'had', 'am having'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 2,
			question: "She's been waiting here ___ two hours.",
			options: ['for', 'since', 'during', 'by'],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 3,
			question: "I don't mind ___ late tonight.",
			options: ['working', 'to work', 'work', 'worked'],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 4,
			question: "The book was so interesting that I couldn't ___ reading it.",
			options: ['stop', 'to stop', 'stopped', 'stopping'],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 5,
			question: 'By the time we got to the station, the train ___.',
			options: [
				'already left',
				'had already left',
				'has already left',
				'leaves',
			],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 6,
			question: "I can't stand ___ in queues.",
			options: ['to wait', 'wait', 'waiting', 'waited'],
			correctAnswer: 2,
			score: 2,
		},
		{
			id: 7,
			question: 'He asked me where I ___ from.',
			options: ['come', 'came', 'had come', 'comes'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 8,
			question: "She hasn't called me yet, ___?",
			options: ['has she', "hasn't she", 'did she', "doesn't she"],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 9,
			question: 'He drives ___ than his brother.',
			options: [
				'more carefully',
				'most carefully',
				'careful',
				'the most careful',
			],
			correctAnswer: 0,
			score: 2,
		},
		{
			id: 10,
			question: 'If I were you, I ___ apply for that job.',
			options: ['will', 'would', 'can', 'should to'],
			correctAnswer: 1,
			score: 2,
		},
		{
			id: 11,
			question: 'I wish I ___ more confident when speaking English.',
			options: ['was', 'am', 'were', 'had been'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 12,
			question: 'Not only ___ late, but she also forgot her notes.',
			options: ['was she', 'she was', 'she is', 'is she'],
			correctAnswer: 0,
			score: 4,
		},
		{
			id: 13,
			question: 'You look tired. You ___ have been working very hard.',
			options: ['must', 'should', 'might', 'can'],
			correctAnswer: 0,
			score: 4,
		},
		{
			id: 14,
			question: 'If he ___ harder, he could have passed the exam.',
			options: ['studies', 'studied', 'had studied', 'was studying'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 15,
			question: 'He denied ___ the money.',
			options: ['steal', 'to steal', 'stealing', 'stolen'],
			correctAnswer: 2,
			score: 4,
		},
		{
			id: 16,
			question: 'This room needs ___.',
			options: ['clean', 'cleaning', 'to clean', 'cleaned'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 17,
			question: "I'd rather you ___ smoke in here.",
			options: ["don't", "didn't", 'not', "won't"],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 18,
			question: "She's so talented that she ___ play three instruments.",
			options: ['could', 'can', 'is able', 'might'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 19,
			question: '___ we had more time, we would visit more places.',
			options: ['Unless', 'If only', 'In case', 'As if'],
			correctAnswer: 1,
			score: 4,
		},
		{
			id: 20,
			question: 'He ___ be at home – his car is outside.',
			options: ['must', "can't", 'might', 'should'],
			correctAnswer: 0,
			score: 4,
		},
		{
			id: 21,
			question: 'Hardly ___ the door when the phone rang.',
			options: ['I closed', 'had I closed', 'I had closed', 'did I close'],
			correctAnswer: 1,
			score: 8,
		},
		{
			id: 22,
			question: 'The manager insisted that the report ___ by Friday.',
			options: ['is finished', 'was finished', 'be finished', 'will finish'],
			correctAnswer: 2,
			score: 8,
		},
		{
			id: 23,
			question: "She's looking forward to ___ her new colleagues.",
			options: ['meet', 'meeting', 'to meeting', 'met'],
			correctAnswer: 1,
			score: 8,
		},
		{
			id: 24,
			question: 'Choose the correct indirect question:',
			options: [
				'Do you know where does she live?',
				'Do you know where she lives?',
				'Do you know where lives she?',
				'Do you know where is she live?',
			],
			correctAnswer: 1,
			score: 8,
		},
		{
			id: 25,
			question: "It's high time we ___ something about climate change.",
			options: ['do', 'did', 'will do', 'had done'],
			correctAnswer: 1,
			score: 8,
		},
	],
};

export const getLevelQuestions = (level: Level): Question[] => {
	return testQuestions[level] || [];
};

export const calculateScore = (answers: number[], level: Level): number => {
	const questions = getLevelQuestions(level);
	let earnedScore = 0;
	let totalScore = 0;

	questions.forEach((question, index) => {
		totalScore += question.score;
		if (
			answers[index] !== undefined &&
			answers[index] === question.correctAnswer
		) {
			earnedScore += question.score;
		}
	});

	return totalScore > 0 ? (earnedScore / totalScore) * 100 : 0;
};

export const getNextLevel = (currentLevel: Level): Level | null => {
	const levels: Level[] = [
		'beginner',
		'elementary',
		'pre-intermediate',
		'intermediate',
	];
	const currentIndex = levels.indexOf(currentLevel);

	if (currentIndex < levels.length - 1) {
		return levels[currentIndex + 1];
	}

	return null;
};

export const getCurrentDateTime = (): string => {
	const now = new Date();
	const date = now.toLocaleDateString('en-GB');
	const time = now.toLocaleTimeString('en-GB', {
		hour: '2-digit',
		minute: '2-digit',
	});
	return `${date} ${time}`;
};
