import { useState, useEffect, type InputHTMLAttributes } from 'react';
import { StrokeInput } from '../Input';

export interface ComboBoxOption {
	id: string
	label: string
}

export interface AsyncComboboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
	fetchOptions: (query: string) => Promise<ComboBoxOption[]>
	onChange: (value: string) => void
}

export const AsyncCombobox: React.FC<AsyncComboboxProps> = ({ fetchOptions, placeholder, ...props }) => {
	const [query, setQuery] = useState('');
	const [options, setOptions] = useState<ComboBoxOption[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (query.trim().length < 2) {
			setOptions([]);
			setIsOpen(false);
			return;
		}

		const delayDebounceFn = setTimeout(async () => {
			setIsLoading(true);
			try {
				const results = await fetchOptions(query);
				setOptions(results);
				setIsOpen(true);
			} catch (error) {
				console.error("Erro na busca:", error);
				setOptions([]);
			} finally {
				setIsLoading(false);
			}
		}, 500);

		return () => clearTimeout(delayDebounceFn);
	}, [query, fetchOptions]);

	const handleSelect = (option: ComboBoxOption) => {
		setQuery(option.label);
		setIsOpen(false);
	};

	return (
		<div className='w-full'>
			<StrokeInput
				type="text"
				value={query}
				onChange={(e) =>  {
					if (props.onChange)
						props.onChange(e.target.value)

					setQuery(e.target.value)
				}}
				placeholder={placeholder || "Digite para buscar..."}
				style={{ width: '100%', padding: '8px' }}
			/>

			{isLoading && <p style={{ fontSize: '12px', color: 'gray' }}>Buscando...</p>}

			{isOpen && options.length > 0 && (
				<ul style={{
					position: 'absolute', top: '100%', left: 0, width: '100%',
					background: 'white', border: '1px solid #ccc', margin: 0, padding: 0, listStyle: 'none', zIndex: 10
				}}>
					{options.map((option) => (
						<li
							key={option.id}
							onClick={() => handleSelect(option)}
							style={{ padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
						>
							{option.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}