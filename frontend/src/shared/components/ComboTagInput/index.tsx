import { cn } from "@/lib/utils";
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions } from "@headlessui/react";
import { CheckIcon } from "@heroicons/react/24/solid";
import { useEffect, useState, type InputHTMLAttributes } from "react";
import { Tag } from "../TagInput/Tag";

export interface TagItem {
	id: string;
	name: string;
}

export interface ComboTagInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
	tags?: TagItem[]
	onChange?: (tags: TagItem[]) => void
	fetchSuggestions?: (query: string) => Promise<TagItem[]>
	placeholder?: string
	className?: string
}

export const ComboTagInput: React.FC<ComboTagInputProps> = ({ tags, onChange, fetchSuggestions, placeholder = "Busque ou adicione uma tag...", className, ...props }) => {
	const [query, setQuery] = useState("");
	const [suggestions, setSuggestions] = useState<TagItem[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		if (!fetchSuggestions) {
			return
		}

		if (query.trim() === "") {
			setSuggestions([]);
			return;
		}

		setIsLoading(true);

		// Aguarda 300ms após o usuário parar de digitar para chamar a API
		const timeoutId = setTimeout(async () => {
			try {
				const results = await fetchSuggestions(query);
				setSuggestions(results);
			} catch (error) {
				console.error("Erro ao buscar tags:", error);
				setSuggestions([]);
			} finally {
				setIsLoading(false);
			}
		}, 300);

		return () => clearTimeout(timeoutId);
	}, [query, fetchSuggestions]);

	const removeTag = (idToRemove: string) => {
		if (!tags || !onChange) {
			return
		}
		onChange(tags.filter((tag) => tag.id !== idToRemove));
	};

	const handleSelect = (selectedTags: TagItem[]) => {
		if (!onChange) {
			return
		}
		onChange(selectedTags);
		setQuery("");
	};

	return (
		<Combobox value={tags} onChange={handleSelect} multiple>
			<div className={cn("relative w-full", className)}>
				{/* Contêiner que imita o Input */}
				<div className="flex w-full flex-wrap items-center gap-2 rounded-md border border-border bg-none p-2 text-sm shadow-sm transition-colors text-secondary">

					{/* Tags Selecionadas */}
					{tags && tags.map((tag) => (
						<Tag 
							key={tag.id}
							label={tag.name}
							onRemove={() => {
								removeTag(tag.id);
							}}
						/>
					))}

					{/* Campo de Digitação */}
					<ComboboxInput
						className="flex-1 min-w-30 bg-transparent outline-none placeholder:text-gray-400"
						placeholder={tags && tags.length === 0 ? placeholder : ""}
						value={query ?? ''}
						onChange={(e) => setQuery(e.target.value)}
						displayValue={() => ""}
						{...props}
					/>
				</div>

				{/* Dropdown de Sugestões */}
				<ComboboxOptions className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-background text-secondary py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
					{isLoading ? (
						<div className="relative cursor-default select-none px-4 py-2">
							Buscando...
						</div>
					) : suggestions.length === 0 && query !== "" ? (
						// Opção para criar uma tag que não existe na busca
						<ComboboxOption
							value={{ id: crypto.randomUUID(), name: query }}
							className="relative cursor-pointer select-none py-2 pl-10 pr-4 data-focus:bg-primary/50 transition-colors"
						>
							Criar tag <span className="font-semibold">"{query}"</span>
						</ComboboxOption>
					) : (
						suggestions.map((tag) => (
							<ComboboxOption
								key={tag.id}
								value={tag ?? ''}
								className="relative cursor-pointer select-none py-2 pl-10 pr-4 data-focus:bg-primary/50 data transition-colors"
							>
								{({ selected }) => (
									<>
										<span className={cn("block truncate", selected ? "font-medium" : "font-normal")}>
											{tag.name}
										</span>
										{selected && (
											<span className="absolute inset-y-0 left-0 flex items-center pl-3 text-secondary">
												<CheckIcon className="h-5 w-5" aria-hidden="true" />
											</span>
										)}
									</>
								)}
							</ComboboxOption>
						))
					)}
				</ComboboxOptions>
			</div>
		</Combobox>
	)
}