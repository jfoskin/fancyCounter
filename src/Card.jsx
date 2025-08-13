import { useEffect, useState } from "react";

import Title from "./Title";
import Count from "./Count";
import ResetButton from "./ResetButton";
import CountButtons from "./CountButtons";
import ButtonContainer from "./ButtonContainer";

function Card() {
	const [number, setNumber] = useState(0);
	const locked = number === 5 ? true : false;

	useEffect(() => {
		const handleKeyDown = (event) => {
			// event.code === "Space" && setNumber((number) => number + 1);

			if (event.code === "Space") {
				let newCount = number + 1;
				setNumber(newCount > 5 ? 5 : newCount);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [number]);

	return (
		<div className={`card ${locked ? "card--limit" : ""}`}>
			<Title locked={locked} />
			<Count number={number} />
			<ResetButton setNumber={setNumber} />
			<ButtonContainer>
				<CountButtons type="minus" setNumber={setNumber} locked={locked} />
				<CountButtons type="plus" setNumber={setNumber} locked={locked} />
			</ButtonContainer>
		</div>
	);
}

export default Card;
