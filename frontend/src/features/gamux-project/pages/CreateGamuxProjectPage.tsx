import { UserRole } from "@/features/user/types/UserData"
import { FormComponent, FormInput, FormPage } from "@/shared/components/form"
import { FormField } from "@/shared/components/form/domain/FormField"
import { FormSchema } from "@/shared/components/form/domain/FormSchema"
import { FormComboTagInput } from "@/shared/components/form/FormComboTagInput"
import { FormDropzoneInput } from "@/shared/components/form/FormDropzoneInput"
import { FormMultiInput } from "@/shared/components/form/FormMultiInput"
import { FormRichTextEditor } from "@/shared/components/form/FormRichTextEditor"
import { FormSelect } from "@/shared/components/form/FormSelect"
import { FormTagInput } from "@/shared/components/form/FormTagInput"
import { ProtectedRoute } from "@/shared/components/ProtectedRoute"
import type { FormSelectItem } from "@/shared/components/Select"
import { H2 } from "@/shared/components/typography/Heading"

interface CreateGamuxProjectPageProps {

}

function CreateGamuxProjectPage({ }: CreateGamuxProjectPageProps) {
	const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
		if (e.key == "Enter")
			e.preventDefault();
	}

	const onSubmit = async (formContent: Record<string, any>) => {
		console.log(formContent);
		return {}
	}

	// Requisitar da api
	const projectTypes: Array<FormSelectItem> = [
		{ id: "1", name: "Jogo", value: "game", description: "Um software jogável" },
		{ id: "2", name: "Outro", value: "null" },
	]

	// Requisitar da api
	const projectStatus: Array<FormSelectItem> = [
		{ id: "1", name: "Em Desenvolvimento", value: "game", description: "Ainda em processo de densenvolvimento." },
		{ id: "3", name: "Protótipo", value: "game", description: "Em uma versão de teste, talvez será finalizado." },
		{ id: "2", name: "Finalizado", value: "game", description: "Esse projeto já está pronto." },
		{ id: "4", name: "Em Aberto", value: "game", description: "É complicado..." },
	]

	// Requisitar da api
	const fetchApiUsers = async (query: string): Promise<any> => {
		const BANCO_DE_DADOS = [
			{ id: "1", name: "Isael" },
			{ id: "2", name: "Terada" },
			{ id: "3", name: "Felipe" },
			{ id: "4", name: "Matheus" },
		];

		return new Promise((resolve) => {
			setTimeout(() => {
				const resultados = BANCO_DE_DADOS.filter((item) =>
					item.name.toLowerCase().includes(query.toLowerCase())
				);
				resolve(resultados);
			}, 500);
		});
	};

	const formSchema: FormSchema = new FormSchema([
		FormField.new("title")
			.changeName("name"),
		FormField.new("description"),

		FormField.new("type"),

		FormField.new("genres", []),

		FormField.new("tags", []),

		FormField.new("status"),

		FormField.new("externalLinks", []),

		FormField.new("teamLeaderUsername"),
		
		FormField.new("team", []),

		FormField.new("icon", null),
	])

	return (
		<ProtectedRoute sufficientRole={UserRole.STAFF}>
			<div className="flex flex-col items-center w-full h-min-screen h-fit">
				<div className="w-[80%] h-full border-4 border-border">
					{/* Header */}
					<div className="p-8 border-b-4 border-border">
						<H2>Novo Projeto</H2>
					</div>

					{/* body */}
					<FormComponent onSubmit={onSubmit} className="p-8" actionButtonText="Criar" onKeyDown={handleKeyDown} >
						<FormPage formSchema={formSchema}>
							{/* left section */}
							<div className="flex flex-col gap-6">
								<FormInput label="Título" name="title" />
								<FormRichTextEditor label="Descrição" name="description" />
								<FormSelect label="Tipo de Projeto" name="type" options={projectTypes} />
								<FormTagInput label="Gêneros" name="genres" />
								
								<FormTagInput label="Tags" description="Palavras que vão ajudar a encontrar seu projeto em buscas" name="tags" />
								<FormSelect label="Status" name="status" options={projectStatus} />

								<FormMultiInput
									label="Links Externos"
									name="externalLinks"
									description="Se seu projeto está hospedado em serviços externos, vincularemos eles aqui!"
									keyPlaceholder="Título"
									valuePlaceholder="https://..."
								/>

								<FormComboTagInput
									label="Líder do Projeto"
									description="Pessoa responsável pelo projeto."
									name="teamLeaderUsername"
									fetchSuggestions={fetchApiUsers}
								/>

								<FormComboTagInput
									label="Time do Projeto"
									description="Pessoas que participaram do projeto."
									name="team"
									fetchSuggestions={fetchApiUsers}
								/>

								<FormDropzoneInput
									label="Capa"
									name="icon"
									multiple={false}
									accept="image/*"
								/>
							</div>

							{/* right section */}
							<div>

							</div>
						</FormPage>
					</FormComponent>
				</div>
			</div>
		</ProtectedRoute>
	)
}

export default CreateGamuxProjectPage