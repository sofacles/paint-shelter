export type FileUploadProps = {
    onFileNameChanged: (fileName: string) => void
}

const FileUpload = (props: FileUploadProps) => {
    return <div className="flex flex-wrap">
        <span className="w-1/3 flex justify-end p-2">
            <label
                className="block  text-sm  text-gray-900 dark:text-white"
                htmlFor="uploadPhoto"
            >
                Upload a photo:
            </label>
        </span>
        <div className="w-2/3 flex items-center">
            <input
                onChange={(e) => {
                    props.onFileNameChanged(e.target.files![0].name)
                    const img = {
                        preview: URL.createObjectURL(e.target.files![0]),
                        data: e.target.files![0],
                    };
                    props.onChange({
                        uploadPhoto: img,
                        rgb,
                    });
                }}

                type="file"
                className="text-sm text-black
                        file:mr-5 file:py-1 file:px-2 file:border-[1px]
                        file:text-xs file:font-medium file:rounded-md
                        file:bg-emerald-300 
                        hover:file:cursor-pointer hover:file:bg-emerald-100
                        hover:file:text-stone-800"
            />
        </div>
    </div>
}

export default FileUpload