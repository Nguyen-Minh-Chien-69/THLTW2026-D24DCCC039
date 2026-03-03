import { Button, Card, Col, Input, Row, Space, Statistic } from 'antd';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';
import styles from './style.less';

const GuessGame: React.FC = () => {
	const { secretNumber, guesses, message, gameStatus, attemptsLeft, initGame, makeGuess } =
		useModel('guessgame');
	const [inputValue, setInputValue] = useState<string>('');

	useEffect(() => {
		initGame();
	}, []);

	const handleGuess = () => {
		const guess = parseInt(inputValue, 10);
		if (isNaN(guess)) {
			alert('Vui lòng nhập một số hợp lệ!');
			return;
		}
		makeGuess(guess);
		setInputValue('');
	};

	const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleGuess();
		}
	};

	return (
		<div className={styles.container}>
			<Card className={styles.card}>
				<div style={{ textAlign: 'center', marginBottom: 30 }}>
					<h1>Trò chơi Đoán Số</h1>
					<p>Hãy đoán một số từ 1 đến 100. Bạn có 10 lượt đoán!</p>
				</div>

				<Row gutter={[16, 16]} justify="center" style={{ marginBottom: 30 }}>
					<Col xs={24} sm={12} md={8}>
						<Statistic title="Lượt còn lại" value={attemptsLeft} suffix="/ 10" />
					</Col>
					<Col xs={24} sm={12} md={8}>
						<Statistic title="Số lần đã đoán" value={guesses.length} />
					</Col>
				</Row>

				<div className={styles.inputSection}>
					<Space.Compact style={{ width: '100%' }}>
						<Input
							type="number"
							placeholder="Nhập số từ 1 đến 100"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onKeyPress={handleKeyPress}
							disabled={gameStatus !== 'playing'}
							min="1"
							max="100"
						/>
						<Button
							type="primary"
							onClick={handleGuess}
							disabled={gameStatus !== 'playing'}
							loading={false}
						>
							Đoán
						</Button>
					</Space.Compact>
				</div>

				{message && (
					<div
						className={styles.messageBox}
						style={{
							backgroundColor:
								gameStatus === 'won'
									? '#f6ffed'
									: gameStatus === 'lost'
									? '#fff1f0'
									: '#e6f7ff',
							borderColor:
								gameStatus === 'won'
									? '#52c41a'
									: gameStatus === 'lost'
									? '#ff4d4f'
									: '#1890ff',
							borderLeft: '4px solid',
							padding: '12px 16px',
							borderRadius: '2px',
							marginTop: 20,
						}}
					>
						<p style={{ marginBottom: 0, fontSize: 16, fontWeight: 500 }}>{message}</p>
					</div>
				)}

				{guesses.length > 0 && (
					<div className={styles.guessList} style={{ marginTop: 30 }}>
						<h3>Các lần đoán của bạn:</h3>
						<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
							{guesses.map((guess, index) => (
								<span
									key={index}
									style={{
										padding: '6px 12px',
										backgroundColor: '#f0f0f0',
										borderRadius: '4px',
										fontSize: 14,
									}}
								>
									{guess}
								</span>
							))}
						</div>
					</div>
				)}

				{gameStatus !== 'playing' && (
					<div style={{ textAlign: 'center', marginTop: 30 }}>
						<Button type="primary" size="large" onClick={initGame}>
							Chơi lại
						</Button>
					</div>
				)}
			</Card>
		</div>
	);
};

export default GuessGame;
