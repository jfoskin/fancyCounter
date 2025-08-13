export default function Count({ number }) {
	return (
		// the below sytnax is a fragment you can also use React.Fragment
		//this would require importing React alt {Fragment} <Fragment></Fragment>

		// <>
		// 	<CountTitle />
		<p className="count">{number}</p>
		// </>
	);
}

// const CountTitle = () => {
// 	return <h2>Current Count is: </h2>;
// };
