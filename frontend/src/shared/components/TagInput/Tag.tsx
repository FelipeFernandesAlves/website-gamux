import { XMarkIcon } from "@heroicons/react/24/outline";

export interface TagProps {
  label: string;
  onRemove: () => void;
}

export const Tag: React.FC<TagProps> = ({ label, onRemove }) => {
  return (
	<span className="inline-flex items-center gap-0 rounded-md bg-secondary text-sm font-medium text-background">
	  <span className="px-1.5 py-1 font-title">
	  	{label}
	  </span>

	  <button
		type="button"
		onClick={onRemove}
		className="group py-1 px-1.5 border-l-2 border-background h-full w-full focus:outline-none cursor-pointer"
		aria-label={`Remover ${label}`}
	  >
		<XMarkIcon className="h-4 w-4 text-background! group-hover:h-4.5 group-hover:w-4.5 transition-all duration-200" />
	  </button>
	</span>
  );
};
