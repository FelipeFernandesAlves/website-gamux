interface FormErrorBoxProps {
	error: string
}

export const FormErrorBox: React.FC<FormErrorBoxProps> = ({ error }) => {
	if (!error) 
		return null

	return (
		<div className="text-red-400 text-sm font-semibold">
			{error}
		</div>
	)
}