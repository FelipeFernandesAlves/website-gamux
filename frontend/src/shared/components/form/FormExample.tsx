// import { FormSchema } from "./domain/FormSchema";
// import { FormField } from "./domain/FormField";
// import { FormComponent } from "./FormComponent";
// import { FormInput } from "./FormInput";
// import { FormPage } from "./FormPage";
// import { FormLabel } from "./FormLabel";
// import { FormCheckboxDiv } from "./FormCheckboxDiv";
// import { FormSelect } from "./FormSelect";
// import { useState } from "react";
// import type { FormOnSubmitReturn } from "./hooks/useFormComponent";

// export const FormExample = () => {
// 	const [showForm, setShowForm] = useState(true)
	
// 	const onSubmit = async (formContent: Record<string, any>): Promise<FormOnSubmitReturn> => {
// 		const errors: Record<string, string> = {}

// 		// Simulando regra de negócios do backend
// 		await new Promise((resolve) => setTimeout(resolve, 1500));
// 		if (formContent.email === "admin@empresa.com") {
// 			errors.email = "Este e-mail é de uso interno e não pode ser cadastrado por aqui."
// 		}

// 		if (formContent.name.toLowerCase() === "palavrão") {
// 			errors.name = "Esse nome não é permitido pelo nosso sistema de termos de uso."
// 		}

// 		setShowForm(false)
// 		console.log("Salvo no banco de dados com sucesso!", formContent);
// 		return { errors }
// 	}

// 	const textLink = (
// 		<>Fazer Login</>
// 	)

// 	const pageSchema01 = new FormSchema([
// 		name: FormField.new()
// 			.required(),
// 		email: FormField.new()
// 			// Simulando checagem ao banco
// 			.refine(async (value: string): Promise<boolean> => {
// 				return new Promise((resolve) => {
// 					setTimeout(() => {
// 						resolve(value != "jacadastrado@gmail.com")
// 					}, 1200)
// 				})
// 			}, "Esse email já foi cadastrado.")
// 			.required()
// 			.email(),
// 		password: FormField.new()
// 			.required(),
// 		confirmPassword: FormField.new()
// 			.required('O campo confirmar senha é obrigatório')
// 			.equals('password', 'As senhas devem ser iguais'),
// 	])

// 	const pageSchema02 = new FormSchema({
// 		restricaoAlimentarPergunta: FormField.new()
// 			.required(),
// 		restricaoAlimentar: FormField.new()
// 			.dependsOn("restricaoAlimentar", "restricaoAlimentarPergunta", "true"),
// 		traducaoPergunta: FormField.new()
// 			.required(),
// 		traducao: FormField.new()
// 			.dependsOn("traducao", "traducaoPergunta", "true"),
// 		etnia: FormField.new()
// 			.required(),
// 		outraEtnia: FormField.new()
// 			.required("Você deve preencher este campo.")
// 			.dependsOn("outraEtnia", "etnia", "outra")
// 	})

// 	if (showForm) {
// 		return (
// 			<div className="w-full min-h-full flex justify-center">
// 				<FormComponent onSubmit={onSubmit} actionButtonText="Cadastrar" title="Cadastro" className="w-[50%]" textLink={textLink}>
// 					<FormPage formSchema={pageSchema01}>
// 						<FormInput name="name" label="Nome" placeholder="Digite seu nome completo" required />
// 						<FormInput name="email" type="email" label="Email" required />
// 						<FormInput name="password" type="password" label="Senha" required />
// 						<FormInput name="confirmPassword" type="password" label="Confirmar Senha" required />
// 					</FormPage>

// 					<FormPage formSchema={pageSchema02}>
// 						<FormCheckboxDiv>
// 							<FormLabel name="traducaoPergunta" required>Você precisará de tradução durante o evento?</FormLabel>
// 							<FormInput name="traducaoPergunta" label="Sim" type="radio" value="true" />
// 							<FormInput name="traducaoPergunta" label="Não" type="radio" value="false" />
// 						</FormCheckboxDiv>

// 						<FormCheckboxDiv>
// 							<FormLabel name="traducao">Qual tradução você precisa?</FormLabel>
// 							<FormInput name="traducao" type="checkbox" label="Libras" value="libras" />
// 							<FormInput name="traducao" type="checkbox" label="Inglês" value="ingles" />
// 							<FormInput name="traducao" type="checkbox" label="Espanhol" value="espanhol" />
// 						</FormCheckboxDiv>

// 						<FormCheckboxDiv>
// 							<FormLabel name="restricaoAlimentarPergunta" required >Você possui alguma restrição alimentar?</FormLabel>
// 							<FormInput name="restricaoAlimentarPergunta" label="Sim" value="true" type="radio" />
// 							<FormInput name="restricaoAlimentarPergunta" label="Não" value="false" type="radio" />
// 						</FormCheckboxDiv>

// 						<FormCheckboxDiv>
// 							<FormLabel name="restricaoAlimentar">Quais restrições alimentares?</FormLabel>
// 							<FormInput name="restricaoAlimentar" type="checkbox" label="Vegetariana" value="vegetariana" />
// 							<FormInput name="restricaoAlimentar" type="checkbox" label="Vegana" value="vegana" />
// 							<FormInput name="restricaoAlimentar" type="checkbox" label="Intolerância à lactose" value="intoleranciaLactose" />
// 						</FormCheckboxDiv>

// 						<FormSelect label="Etnia" name="etnia" required>
// 							<option value="">Escolha uma opção</option>
// 							<option value="amarela">Amarela</option>
// 							<option value="branca">Branca</option>
// 							<option value="indigena">Indigena</option>
// 							<option value="parda">Parda</option>
// 							<option value="preta">Preta</option>
// 							<option value="outra">Outra</option>
// 							<option value="n">Prefiro não dizer</option>
// 						</FormSelect>

// 						<FormInput name="outraEtnia" type="text" label="Qual a sua etnia?" />
// 					</FormPage>
// 				</FormComponent>
// 			</div>
// 		)
// 	}

// 	return (
// 		<div className="w-full min-h-full pt-12 flex justify-center items-center">
// 			<div className="bg-white text-black text-2xl p-8 rounded-md font-semibold ">
// 				Cadastro Realizado com sucesso!
// 			</div>
// 		</div>
// 	)
// }