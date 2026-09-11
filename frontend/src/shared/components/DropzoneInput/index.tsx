import React, { useState, useRef, type ChangeEvent, type DragEvent } from "react";
import { CloudArrowUpIcon, DocumentIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

export interface DropzoneInputProps {
	files?: File[];
	onChange?: (files: File[]) => void;
	accept?: string; // Ex: "image/*, .pdf, .doc"
	multiple?: boolean;
	maxSizeMB?: number; // Limite de tamanho por arquivo em Megabytes
	className?: string;
}

export const DropzoneInput: React.FC<DropzoneInputProps> = ({
	files,
	onChange,
	accept,
	multiple = true,
	maxSizeMB = 5,
	className,
}) => {
	const [isDragging, setIsDragging] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	// Valida tamanho e se é múltiplo
	const processFiles = (newFiles: File[]) => {
		if (!onChange || !files) {
			return
		}

		setError(null);
		const validFiles: File[] = [];
		const maxSizeBytes = maxSizeMB * 1024 * 1024;

		for (const file of newFiles) {
			if (file.size > maxSizeBytes) {
				setError(`O arquivo ${file.name} ultrapassa o limite de ${maxSizeMB}MB.`);
				continue;
			}
			validFiles.push(file);
		}

		if (!multiple) {
			onChange(validFiles.slice(0, 1)); // Pega apenas o primeiro se não for múltiplo
		} else {
			// Evita arquivos duplicados (baseado no nome e tamanho)
			const existingFileNames = new Set(files.map(f => f.name + f.size));
			const filesToAdd = validFiles.filter(f => !existingFileNames.has(f.name + f.size));
			onChange([...files, ...filesToAdd]);
		}
	};

	// --- Handlers de Drag and Drop ---
	const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
		e.preventDefault(); // Impede o navegador de abrir o arquivo em outra aba
		e.stopPropagation();
		setIsDragging(true);
	};

	const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setIsDragging(false);
	};

	const handleDrop = (e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setIsDragging(false);

		if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
			const droppedFiles = Array.from(e.dataTransfer.files);
			processFiles(droppedFiles);
			e.dataTransfer.clearData();
		}
	};

	// --- Handlers de Clique ---
	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files.length > 0) {
			const selectedFiles = Array.from(e.target.files);
			processFiles(selectedFiles);
		}
		// Reseta o input para permitir selecionar o mesmo arquivo após removê-lo
		if (inputRef.current) inputRef.current.value = "";
	};

	const removeFile = (indexToRemove: number) => {
		if (!files || !onChange) return
		onChange(files.filter((_, index) => index !== indexToRemove));
	};

	return (
		<div className={cn("flex flex-col gap-4 w-full", className)}>
			{/* Área de Drop */}
			<div
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
				onClick={() => inputRef.current?.click()}
				className={cn(
					"relative flex flex-col items-center justify-center w-full h-40 rounded-lg border-2 border-dashed cursor-pointer transition-colors duration-200 ease-in-out",
					isDragging
						? "border-primary-600 bg-primary-50"
						: "border-border bg-none hover:bg-primary/33 hover:border-secondary"
				)}
			>
				<div className="flex flex-col items-center justify-center pt-5 pb-6">
					<CloudArrowUpIcon
						className={cn("w-10 h-10 mb-3", isDragging ? "text-primary" : "text-secondary/75")}
					/>
					<p className="mb-2 text-sm text-secondary">
						<span className="font-semibold text-primary">Clique para enviar</span> ou arraste e solte
					</p>
					<p className="text-xs text-secondary">
						{accept ? `Arquivos aceitos: ${accept}` : "Qualquer tipo de arquivo"} (Max: {maxSizeMB}MB)
					</p>
				</div>

				{/* Input Oculto */}
				<input
					ref={inputRef}
					type="file"
					className="hidden"
					accept={accept}
					multiple={multiple}
					onChange={handleFileChange}
				/>
			</div>

			{error && <p className="text-sm text-red-500">{error}</p>}

			{/* Lista de Arquivos Selecionados */}
			{files && files.length > 0 && (
				<ul className="flex flex-col gap-2">
					{files.map((file, index) => (
						<li
							key={`${file.name}-${index}`}
							className="flex items-center justify-between p-3 text-sm bg-primary/50 border border-border rounded-md shadow-sm"
						>
							<div className="flex items-center gap-3 overflow-hidden">
								<DocumentIcon className="w-6 h-6 text-secondary shrink-0" />
								<div className="flex flex-col truncate">
									<span className="font-medium text-secondary truncate">{file.name}</span>
									<span className="text-xs text-gray-200">
										{(file.size / 1024 / 1024).toFixed(2)} MB
									</span>
								</div>
							</div>
							<button
								type="button"
								onClick={() => removeFile(index)}
								className="group cursor-pointer p-1 text-secondary rounded-md focus:outline-none transition-all"
								aria-label="Remover arquivo"
							>
								<XMarkIcon className="w-5 h-5 group-hover:w-6 group-hover:h-6 transition-all" />
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};