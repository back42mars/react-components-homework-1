import { useState } from "react";
import styles from "./app.module.css";

function App() {
	const [value, setValue] = useState("");
	const [list, setList] = useState([]);
	const [error, setError] = useState(false);

	const isValueVaild = value.trim().length >= 3;
	// const newItem = {
	// 	id: Date.now(),
	// 	value,
	// };

	const formatter = (date) => {
		return date.toLocaleString("ru-RU", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
		});
	};

	const onInputButtonClick = () => {
		const promptValue = prompt("Как вас зовут?");
		if (promptValue === null) {
			return;
		}

		const trimmedValue = promptValue.trim();
		
		if (trimmedValue.length >= 3) {
			setValue(promptValue);
			setError(false);
		} else if (promptValue.trim().length < 3) {
			setError(true);
			console.log("error", error);
		}
	};

	const onAddButtonClick = () => {
		if (!isValueVaild) return;
		const newItem = {
			id: Date.now(),
			value: value.trim(),
		};

		// const updatedList = [...list, newItem];
		setList((prevList) => [...prevList, newItem]);
		setValue("");
		setError(false);
	};

	console.log("list", list);

	return (
		<>
			<div className={styles.app}>
				<h1 className={styles.pageHeading}>Ввод значения</h1>
				<p className={styles.noMarginText}>
					Текущее значение <code>value</code>: "
					<output className={styles.currentValue}>{value}</output>"
				</p>
				{error && (
					<div className={styles.error}>
						Введенное значение должно содержать минимум 3 символа
					</div>
				)}
				<div className={styles.buttonsContainer}>
					<button className={styles.button} onClick={onInputButtonClick}>
						Ввести новое
					</button>
					<button
						className={styles.button}
						disabled={!isValueVaild}
						onClick={onAddButtonClick}
					>
						Добавить в список
					</button>
				</div>
				<div className={styles.listContainer}>
					<h2 className={styles.listHeading}>Список:</h2>
					{list.length === 0 && (
						<p className={styles.noMarginText}>
							Нет добавленных элементов
						</p>
					)}
					<ul className={styles.list}>
						{list.map((item) => (
							<li key={item.id} className={styles.listItem}>
								{item.value}
								<span className={styles.listItemDate}>
									{formatter(new Date(item.id))}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</>
	);
}

export default App;
