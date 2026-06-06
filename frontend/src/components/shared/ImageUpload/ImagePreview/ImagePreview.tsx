import { useSortable } from "@dnd-kit/react/sortable";
import { MdDelete } from "react-icons/md";

function ImagePreview({id, index, removeFile, setMain, file}) {
  const {ref} = useSortable({id, index});

  return (
    <div className="image-preview-container" ref={ref}>
        <div className="index"><span>{index + 1}</span></div>
        <div className="image-wrapper"><img className="image-preview" src={file.url} /></div>
        <div className="button-wrapper">
            { file.main ?
                <button disabled className="main-button" type="button" onClick={() => setMain(index)}>Main</button> : <button className="main-button" type="button" onClick={() => setMain(index)}>Set Main</button> }
            <button className="delete-button" type="button" onClick={() => removeFile(index)}><MdDelete /></button>
        </div>
    </div>
  );
}

export default ImagePreview;