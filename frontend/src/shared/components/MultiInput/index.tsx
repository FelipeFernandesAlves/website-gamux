import type { InputHTMLAttributes } from "react"
import Button from "../Button"
import { MultiInputField, type MultiInputItem } from "./MultiInputField"
import { cn } from "@/lib/utils"

export interface MultiInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
	fields?: Map<string, MultiInputItem>
	onChange?: (fields: Map<string, MultiInputItem>) => void
	maxFields?: number
	keyPlaceholder?: string
	valuePlaceholder?: string
}

export const MultiInput: React.FC<MultiInputProps> = ({onChange, fields, ...props}) => {
	const handleRemove = (fieldToRemove: string) => {
		if (!(onChange && fields)) {
			return
		}

		const fieldCopy = new Map(fields)
		fieldCopy.delete(fieldToRemove)
		onChange(fieldCopy)
	}

	const handleAdd = () => {
		if (!(onChange && fields)) {
			return
		}

		const fieldCopy = new Map(fields)
		fieldCopy.set(crypto.randomUUID(), {key: "", value: ""} )
		
		onChange(fieldCopy)
	}

	const handleChange = (idToUpdate: string, item: MultiInputItem) => {
		if (!(fields && onChange)) {
			return
		}

		const fieldCopy = new Map(fields)
		fieldCopy.set(idToUpdate, item)
		onChange(fieldCopy)
	}

	return (
		<div className="flex flex-col gap-4 w-full">
			<div className={cn("flex-col gap-2", fields && fields.size > 0 ? "flex" : "hidden")}>
				{
					fields && [...fields.keys()].map((key: string) => {						
						const item = fields.get(key)
						if (!item) return

						return (
							<MultiInputField key={key} id={key} item={item} onRemove={() => handleRemove(key)} onChange={() => handleChange(key, item)} {...props} />
						)
					}
				)}
			</div>
			<Button onClick={handleAdd} className="w-fit px-2">Adicionar</Button>
		</div>
	)
}