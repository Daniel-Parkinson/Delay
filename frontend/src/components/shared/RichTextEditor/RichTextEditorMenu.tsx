import { BsTypeBold, BsTypeUnderline, BsTypeItalic, BsListUl } from "react-icons/bs";
import "./RichTextEditorMenu.scss"

function TextOperation(props: { editor: any }) {
  return (
    <div className="flex menu">
      <button type="button"
        title="bold"
        onClick={() => props.editor.chain().focus().toggleBold().run()}
        className={props.editor.isActive("bold") ? "is-active" : ""}
      >
        <BsTypeBold size={22} />
      </button>
      <div className="divider"></div>
      <button type="button"
        title="Italics"
        onClick={() => props.editor.chain().focus().toggleItalic().run()}
        className={props.editor.isActive("italic") ? "is-active" : ""}
      >
        <BsTypeItalic size={22} />
      </button>
      <div className="divider"></div>
      <button type="button"
        title="underline"
        onClick={() => props.editor.chain().focus().toggleUnderline().run()}
        className={props.editor.isActive("underline") ? "is-active" : ""}
      >
        <BsTypeUnderline size={22} />
      </button>
      <div className="divider"></div>
     <button type="button"
        title="list"
        onClick={() => props.editor.chain().focus().toggleBulletList().run()}
        className={props.editor.isActive("bulletList") ? "is-active" : ""}
      >
        <BsListUl size={22} />
      </button>
    </div>
  );
};

export default TextOperation
