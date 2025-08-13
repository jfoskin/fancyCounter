import { PlusIcon, MinusIcon } from "@radix-ui/react-icons";

export default function CountButtons({ type, setNumber, locked }) {
	const handleClick = (event) => {
		setNumber((prev) => {
			if (type === "minus") {
				// Prevent going below zero
				let newCount = prev - 1;
				return newCount < 0 ? 0 : newCount;
				// return prev + 1;
			} else {
				let newCount = prev + 1;
				// Prevent going above 5
				return newCount > 5 ? 5 : newCount;
			}
		});
		event.currentTarget.blur(); // Remove focus from the button after click
	};
	return (
		<button disabled={locked} className="count-btn">
			{type === "minus" ? (
				<MinusIcon className="count-btn-icon" onClick={handleClick} />
			) : (
				<PlusIcon className="count-btn-icon" onClick={handleClick} />
			)}

			{/* 

			<button
				className="count-btn"
				onClick={() => setNumber((prev) => prev - 1)}
			>
				<MinusIcon className="count-btn-icon" />
			</button>
			<button
				className="count-btn"
				onClick={() => setNumber((prev) => prev + 1)}
			>
				<PlusIcon className="count-btn-icon" />
			</button> */}
		</button>
	);
}
