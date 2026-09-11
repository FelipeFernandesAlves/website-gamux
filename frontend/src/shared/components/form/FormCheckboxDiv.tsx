import './css/FormCheckboxDiv.css'

interface FormRadioBoxProps extends React.InputHTMLAttributes<HTMLDivElement> {
	children?: React.ReactNode
}

export const FormCheckboxDiv: React.FC<FormRadioBoxProps> = ({ children }) => {
	return (
		<div className='checkbox-div flex flex-col gap-1'>
			{children}
		</div>
	)
}