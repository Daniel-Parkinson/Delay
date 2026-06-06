interface FileWithPreview {
    id: number,
    dbId: number,
    file: File,
    url: string,
    main: boolean,
    sortOrder: number
}

export default FileWithPreview;