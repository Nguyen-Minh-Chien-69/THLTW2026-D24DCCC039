import { useState } from 'react';

export default () => {
	const [secretNumber, setSecretNumber] = useState<number>(0);
	const [guesses, setGuesses] = useState<number[]>([]);
	const [message, setMessage] = useState<string>('');
	const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
	const [attemptsLeft, setAttemptsLeft] = useState<number>(10);

	const initGame = () => {
		const randomNum = Math.floor(Math.random() * 100) + 1;
		setSecretNumber(randomNum);
		setGuesses([]);
		setMessage('');
		setGameStatus('playing');
		setAttemptsLeft(10);
	};

	const makeGuess = (guess: number) => {
		if (guess < 1 || guess > 100) {
			setMessage('Vui lòng nhập số từ 1 đến 100!');
			return;
		}

		if (guesses.includes(guess)) {
			setMessage('Bạn đã dự đoán số này rồi!');
			return;
		}

		const newGuesses = [...guesses, guess];
		setGuesses(newGuesses);
		const newAttemptsLeft = 10 - newGuesses.length;
		setAttemptsLeft(newAttemptsLeft);

		if (guess === secretNumber) {
			setMessage(`Chúc mừng! Bạn đã đoán đúng! Số đó là ${secretNumber}`);
			setGameStatus('won');
		} else if (newAttemptsLeft === 0) {
			setMessage(`Bạn đã hết lượt! Số đúng là ${secretNumber}`);
			setGameStatus('lost');
		} else if (guess < secretNumber) {
			setMessage('Bạn đoán quá thấp!');
		} else {
			setMessage('Bạn đoán quá cao!');
		}
	};

	return {
		secretNumber,
		guesses,
		message,
		gameStatus,
		attemptsLeft,
		initGame,
		makeGuess,
	};
};
