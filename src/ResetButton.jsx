import { ResetIcon } from "@radix-ui/react-icons";

export default function ResetButton({ setNumber }) {
	//could have created a handleReset function and passed the
	// function name as the parameter in onClick without invoking ie onClick={handleReset}
	// const handleReset = () => {
	// 	setNumber(0);
	// };

	const handleReset = (event) => {
		setNumber(0);
		event.currentTarget.blur(); // Remove focus from the button after click
	};

	// return (
	// 	<button className="reset-btn" onClick={() => setNumber(0)}>
	// 		<ResetIcon className="reset-btn-icon" />
	// 	</button>
	// );

	return (
		<button className="reset-btn" onClick={handleReset}>
			<ResetIcon className="reset-btn-icon" />
		</button>
	);
}
