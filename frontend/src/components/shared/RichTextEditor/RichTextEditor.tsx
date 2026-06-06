import "./RichTextEditor.scss";
import { Editor } from "@tiptap/core"
import { EditorContent } from "@tiptap/react"
import TextOperation from "./RichTextEditorMenu";
import { BulletList, ListItem } from "@tiptap/extension-list";
import Underline from "@tiptap/extension-underline";
import Paragraph from "@tiptap/extension-paragraph"
import Bold from "@tiptap/extension-bold"
import Italic from "@tiptap/extension-italic"
import Document from "@tiptap/extension-document"
import Text from "@tiptap/extension-text"
import { useRef } from "react";

function RichTextEditor(props: { onChange, value, initialValue?: string }) {
  let editorValue = useRef(props.initialValue)
  let cursorPosition = useRef(1);

  const editor = new Editor({
      extensions: [Underline, Italic, Bold, Document, Paragraph, Text, BulletList, ListItem],
      onUpdate: ({editor}) => {
        editorValue.current = editor.getHTML();
        cursorPosition.current = editor.view.state.selection.anchor;
        props.onChange(editorValue.current);
      },
  });

  editor.commands.setContent(editorValue.current, {
    emitUpdate: false,
    parseOptions: {
      preserveWhitespace: "full",
    },
    errorOnInvalidContent: true,
  });

  if (editorValue.current !== props.initialValue) {
    editor.commands.focus(cursorPosition.current);
  }
  
  return (
    <div className="tiptap-rte">
        <TextOperation editor={editor} />
        <EditorContent className="editor" editor={editor} />
    </div>
  )
}

export default RichTextEditor;