import { useCallback, useEffect, useState } from "react";
import {useDropzone} from "react-dropzone"
import {move} from "@dnd-kit/helpers";
import {DragDropProvider} from "@dnd-kit/react";
import { v4 as uuidv4 } from "uuid";
import { MdOutlineAddBox } from "react-icons/md";
import "./ImageUpload.scss"
import { ListingImage } from "../../../types/__generated__/graphql";
import { getImageUrl } from "../../../helpers/Image-helpers";
import ImagePreview from "./ImagePreview/ImagePreview";


function ImageUpload(props: {onChange, value, initialImages?: ListingImage[], maxImages: number, maxFileSizeMb: number}) {
    let processInitial = () => {
        if(!props.initialImages)
            return [];

        let processedImages = [];

        props.initialImages.forEach(image => {
            processedImages.push({
                id: uuidv4(),
                dbId: image.id,
                main: image.main,
                url: getImageUrl(image),
                sortOrder: image.sortOrder
            });
        });

        processedImages.sort((a, b) => a.sortOrder - b.sortOrder)

        return processedImages.slice(0, props.maxImages);
    }
    
    const [files, setFiles] = useState(processInitial());
    
    const onDrop = useCallback(async acceptedFiles => {
        let newFiles = acceptedFiles.map((x, i) => {
            return {
                id: uuidv4(),
                file: x,
                url: URL.createObjectURL(x),
                sortOrder: files.length + i,
                main: false
            }
        })
        if (!files.length && newFiles.length) {
            newFiles[0].main = true;
        }

        setFiles([...files, ...newFiles].slice(0, props.maxImages))
    }, [files]);
    
    const { getRootProps, getInputProps } = useDropzone({
        accept: {
        "image/jpeg": [".jpg", ".jpeg"],
        "image/png": [".png"]
        },
        multiple: true,
        maxFiles: props.maxImages,
        maxSize: props.maxFileSizeMb * 1000000,
        onDrop: onDrop,
        
    })

    let imagePreviews = files.map((x, i) => {
        return (
            <ImagePreview key={x.id} id={x.id} index={i} file={x} removeFile={removeFile} setMain={setMain} />
        )
    });

    function removeFile(index: number): void{
        const filteredFiles = [...files];
        filteredFiles.splice(index, 1);

        if (files[index].main && files.length > 1) {
            filteredFiles[0].main = true;
        }

        setFiles(filteredFiles);
    }

    function setMain(index: number): void{
        let filteredFiles = [...files];
        filteredFiles.forEach(x => x.main = false);
        filteredFiles[index].main = true;
        setFiles(filteredFiles);
    }

    function onDragEnd(event) {
        const sortedFiles = move(files, event);
        sortedFiles.forEach((x, i) => {
            x.sortOrder = i;
        })
        setFiles(sortedFiles);
    }

    useEffect(() => {
        props.onChange(files);
        return () => {
            files.forEach(file => {
                URL.revokeObjectURL(file.url);
            });
        }
    }, [files]);


    return (
        <div className="file-upload-container">
            <DragDropProvider onDragEnd={(event) => onDragEnd(event)}>
                <div className="top-bar"><span>Images - Please select up to {props.maxImages} files (.jpeg, .jpg, .png). Max {props.maxFileSizeMb}mb per file.</span></div>
                <div className="previews">
                    {imagePreviews}    
                    <div className="files" {...getRootProps()}>
                        <input {...getInputProps({"name": "files"})} />
                        { files.length < props.maxImages ?
                            <div className="image-drop-zone"><MdOutlineAddBox /><span>Click or drag files here</span></div> : ""
                        }
                    </div>        
                </div>
            </DragDropProvider>
        </div>
    )
}

export default ImageUpload;

