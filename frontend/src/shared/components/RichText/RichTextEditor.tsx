import { cn } from "@/lib/utils"
import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  toolbarPlugin,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  UndoRedo,
  CreateLink,
  linkPlugin,
  directivesPlugin,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';

export interface RichTextEditorProps {
	markdown: string;
  	onChange?: (markdown: string) => void;
	className?: String
}

function RichTextEditor({ markdown, onChange, className }: RichTextEditorProps) {
	return (
		<div className={cn(className, "my-custom-editor mdx-editor-container h-full border-2 border-border")}>
			<MDXEditor
				markdown={markdown}
				onChange={onChange}
				contentEditableClassName="prose max-w-none p-4 bg-transparent h-full text-secondary!" 
				plugins={[
					headingsPlugin(),
					listsPlugin(),
					quotePlugin(),
					thematicBreakPlugin(),
					markdownShortcutPlugin(),
					linkPlugin(),
					directivesPlugin(),

					toolbarPlugin({
					toolbarClassName: "!bg-secondary !rounded-none",
					toolbarContents: () => (
						<div className="flex gap-2 items-center">
							<UndoRedo />
							<BlockTypeSelect />
							<BoldItalicUnderlineToggles />
							<CreateLink />
						</div>
					)
				  })
				]}
			/>
		    </div>
	)
}

export default RichTextEditor