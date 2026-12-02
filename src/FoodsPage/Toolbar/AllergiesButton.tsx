import { useNavigate } from "react-router-dom";

import { AlertIcon } from "../../icons/AlertIcon";

export const AllergiesButton = () => {
	const navigate = useNavigate();

	return (
		<button
			aria-label="Allergies"
			className="toolbar__button"
			onClick={() => navigate("/allergies")}
			type="button"
		>
			<AlertIcon />
		</button>
	);
};
