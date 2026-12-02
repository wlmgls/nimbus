import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";

/**
 * RichEditor — WYSIWYG on the Tiptap (ProseMirror) kernel.
 * Requires peer deps: @tiptap/react @tiptap/pm @tiptap/starter-kit
 *                     @tiptap/extension-link @tiptap/extension-placeholder
 * The editable region carries `.prose`, so output matches Nimbus typography.
 * @param {string} defaultValue  initial HTML
 * @param {(html:string)=>void} onChange
 * @param {string} placeholder
 */
export default function RichEditor({ defaultValue = "", onChange, placeholder = "开始输入…" }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder }),
    ],
    content: defaultValue,
    editorProps: {
      attributes: { class: "editor-content prose", role: "textbox", "aria-multiline": "true" },
    },
    onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
  });

  if (!editor) return null;

  const Btn = ({ onClick, active, title, children }) => (
    <button type="button" className={`editor-btn${active ? " active" : ""}`}
      title={title} aria-label={title} aria-pressed={!!active}
      onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      {children}
    </button>
  );

  const setLink = () => {
    const prev = editor.getAttributes("link").href || "https://";
    const url = window.prompt("链接地址", prev);
    if (url === null) return;
    if (url === "") editor.chain().focus().unsetLink().run();
    else editor.chain().focus().setLink({ href: url }).run();
  };

  return (
    <div className="editor">
      <div className="editor-toolbar" role="toolbar" aria-label="格式工具">
        <Btn title="加粗" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}><b>B</b></Btn>
        <Btn title="斜体" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}><i>I</i></Btn>
        <Btn title="删除线" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}><s>S</s></Btn>
        <Btn title="行内代码" active={editor.isActive("code")} onClick={() => editor.chain().focus().toggleCode().run()}>{"<>"}</Btn>
        <span className="editor-sep" aria-hidden="true" />
        <Btn title="标题 1" active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>H1</Btn>
        <Btn title="标题 2" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</Btn>
        <Btn title="引用" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()}>❝</Btn>
        <Btn title="代码块" active={editor.isActive("codeBlock")} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>{"{ }"}</Btn>
        <span className="editor-sep" aria-hidden="true" />
        <Btn title="无序列表" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>•</Btn>
        <Btn title="有序列表" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()}>1.</Btn>
        <span className="editor-sep" aria-hidden="true" />
        <Btn title="链接" active={editor.isActive("link")} onClick={setLink}>🔗</Btn>
        <Btn title="撤销" onClick={() => editor.chain().focus().undo().run()}>↶</Btn>
        <Btn title="重做" onClick={() => editor.chain().focus().redo().run()}>↷</Btn>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
