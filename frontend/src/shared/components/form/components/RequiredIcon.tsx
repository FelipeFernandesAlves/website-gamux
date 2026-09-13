interface RequiredIconProps {
	required?: boolean
}

export const RequiredIcon: React.FC<RequiredIconProps> = ({ required = false }) => {
	if (!required) 
		return null
	
	return (
		<span className="text-[#C00F0C] font-bold">*</span>
	)
}