import Button from "../../Button"


interface FormActionBoxProps {
	actionButtonText: string
	formPage: number
	maxFormPage: number
	textLink: React.ReactNode
	isValidating: boolean
	onAdvanceButtonClick: () => void
	onBackButtonClick: () => void
}

export const FormActionBox: React.FC<FormActionBoxProps> = ({ actionButtonText, formPage, maxFormPage, onAdvanceButtonClick, onBackButtonClick, textLink, isValidating }) => {
	const buttonCn = "w-fit px-4 py-1"

	return (
		<div className="flex flex-col gap-2 pt-8">
			<div className="flex gap-4 items-center">
				<Button type="submit" className={formPage == maxFormPage-1 ? buttonCn : "hidden"} disabled={isValidating}  >
					{isValidating ? "..." : actionButtonText}
				</Button>

				<Button type="button" onClick={onAdvanceButtonClick} className={formPage != maxFormPage-1 ? buttonCn : "hidden"} disabled={isValidating}>
					{isValidating ? "..." : "Avançar"}
				</Button>
				
				<Button type="button" onClick={onBackButtonClick} className={formPage != 0 ? buttonCn : "hidden"}>
					Voltar
				</Button>
				{ textLink }
			</div>
		</div>
	)
}