import { FormComponent, FormInput, FormPage } from "@/shared/components/form"
import { FormSchema } from "@/shared/components/form/domain/FormSchema"
import { H2 } from "@/shared/components/typography/Heading"
import { Button } from "@headlessui/react"
import { useLoginPage } from "../hooks/useLoginPage"
import { Link } from "react-router-dom"

const LoginPage = () => {
	const { onSubmit } = useLoginPage()
	const pageSchema = new FormSchema([

	])

	const textLink = (
		<div className="text-secondary text-[0.9em] opacity-80">
			- Ainda não tem uma conta? <Link to="/users/register"><span className="text-primary underline font-semibold">Registre-se</span></Link>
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
					<FormComponent onSubmit={onSubmit} actionButtonText="Entrar" className="p-8 w-full" textLink={textLink} >
						<FormPage className="gap-3" formSchema={pageSchema}>
							<FormInput label="Username" name="username" />
							<FormInput label="Senha" name="password" type="password" />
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

export default LoginPage