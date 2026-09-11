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
			<div className="flex flex-col gap-4">
				<Button type="button" className={formPage == maxFormPage-1 ? buttonCn : "hidden"} disabled={isValidating} >
					{isValidating ? "..." : actionButtonText}
				</Button>

				<Button type="button" onClick={onAdvanceButtonClick} className={formPage != maxFormPage-1 ? buttonCn : "hidden"} disabled={isValidating}>
					{isValidating ? "..." : "Avançar"}
				</Button>
				
				<Button type="button" onClick={onBackButtonClick} className={formPage != 0 ? buttonCn : "hidden"}>
					Voltar
				</Button>
			</div>
			
			{ textLink &&
				<div className="w-full flex items-center justify-center text-[#215462] underline">
					{textLink}
				</div>
			}
		</div>
	)
}