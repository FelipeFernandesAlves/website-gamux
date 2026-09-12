import Button from "@/shared/components/Button"
import { FormComponent, FormInput, FormPage } from "@/shared/components/form"
import { H2 } from "@/shared/components/typography/Heading"
import { useRegisterPage } from "../hooks/useRegisterPage"
import { Link } from "react-router-dom"
import { FormSchema } from "@/shared/components/form/domain/FormSchema"
import { FormField } from "@/shared/components/form/domain/FormField"

const RegisterPage = () => {
	const { onSubmit } = useRegisterPage()

	const pageSchema = new FormSchema([
		FormField.new("username")
			.required(),
		FormField.new("name")
			.required(),
		FormField.new("password")
			.required(),
		FormField.new("repeatPassword")
			.required()
			.equals("password", "As senhas devem ser iguais")
			.ignore(),
		FormField.new("email")
			.required()
			.email()
	])

	const textLink = (
		<div className="text-secondary text-[0.9em] opacity-80">
			- Já em uma conta? <Link to="/users/login"><span className="text-primary underline font-semibold">Entrar</span></Link>
		</div>
	)

	return (
		<div className="w-full h-full min-h-screen flex justify-center">
			<div className="w-[90%] h-[90%] flex flex-col border-4 border-border">
				{/* Header */}
				<div className="p-8 border-b-4 border-border">
					<H2>Entre na Gamux!</H2>
				</div>

				{/* Body */}
				<div className="flex">
					<FormComponent onSubmit={onSubmit} actionButtonText="Criar Conta" className="p-8 w-full" textLink={textLink} >
						<FormPage className="gap-3" formSchema={pageSchema}>
							<FormInput label="Username" name="username" />
							<FormInput label="Nome" name="name" />
							<FormInput label="Senha" name="password" type="password" />
							<FormInput label="Repita a Senha" name="repeatPassword" type="password" />
							<FormInput label="Email" name="email" type="email" />
						</FormPage>
					</FormComponent>

					<div className="w-[90%] flex flex-col items-center p-8 border-l-2 border-border">
						<Button>Github</Button>
						<Button>Google</Button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default RegisterPage