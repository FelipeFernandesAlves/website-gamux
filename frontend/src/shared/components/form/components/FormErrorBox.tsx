interface FormErrorBoxProps {
	error: string
}

export const FormErrorBox: React.FC<FormErrorBoxProps> = ({ error }) => {
	if (!error) return

	return (
		<div className="text-[#C00F0C] text-sm">
			* Erro: {error}
		</div>
	)
}