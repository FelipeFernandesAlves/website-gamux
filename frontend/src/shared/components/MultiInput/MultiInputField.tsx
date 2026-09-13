import type { InputHTMLAttributes } from "react"
import { ClearInput, StrokeInput } from "../Input"
import { XMarkIcon } from "@heroicons/react/24/solid"

export interface MultiInputItem {
	key: string
	value: string
}

interface MultiInputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
	id: string
	item: MultiInputItem
	keyPlaceholder?: string
	valuePlaceholder?: string
	onRemove: () => void
}

export const MultiInputField: React.FC<MultiInputFieldProps> = ({item, keyPlaceholder, valuePlaceholder, onRemove, onChange, ...props}) => {
	return (
		<div className="flex gap-1 w-full">
			<StrokeInput
				{...props}
				className="outline-none w-[20%]"
				value={item.key ?? ''}
				onChange={(e) => { 
					item.key = e.target.value
					if (onChange) onChange(e)
			 	}}
				placeholder={keyPlaceholder}
			/>

			<div className="flex justify-between items-center w-[80%] border-2 border-border">
				<ClearInput
					{...props}
					className="outline-none w-full"
					value={item.value ?? ''}
					onChange={(e) => {
						item.value = e.target.value
						if (onChange) onChange(e)
					}}
					placeholder={valuePlaceholder}
				/>
				
				<button		
					type="button"
					onClick={onRemove}
					className="group py-1 px-1.5 border-l-2 border-background h-fit w-fit focus:outline-none cursor-pointer"
					aria-label={`Remover ${item.key}`}
				  >
					<XMarkIcon className="h-5 w-5 group-hover:h-6 group-hover:w-6 text-secondary! transition-all duration-200" />
				</button>
			</div>
		</div>
	)
}