import { useState, ChangeEvent, FormEvent } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import "./login.css";
import supabase from "./supabase";
import "./fileUpload.css"; 

function FileUpload() {
    const { course } = useParams<{ course: string }>();
    const [file, setFile] = useState<File | null>(null);
    const [fileName, setFileName] = useState<string>("No file chosen");
    const navigate = useNavigate();

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setFile(event.target.files[0]); // Store the selected file
            setFileName(event.target.files[0].name); // Store the file name
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!file) {
            console.log("No file selected");
            return;
        }

        try {
            const { data, error } = await supabase.storage
                .from("Notater")
                .upload(`${course}/${file.name}`, file);

            if (error) {
                console.error("Upload failed:", error.message);
            } else {
                console.log("Upload success:", data);
                navigate(`/${course}`);
            }
        } catch (error) {
            console.error("Unexpected error:", error);
        }
    };

    // <input type="text" placeholder="Title" className="title" />
    // <textarea placeholder="Description of your note" className="description" />

    return (
        <div className="uploadContainer">
            <div className="uploadBox">
                <h1 className="uploadHeader" >Upload your note here!</h1>
                <form onSubmit={handleSubmit} className="uploadForm">
                    <div className="fileInputContainer">
                        <label className="fileInputLabel">
                            Choose File
                            <input type="file" onChange={handleFileChange} className="fileInput" />
                        </label>
                        <span className="fileName">{fileName}</span>
                    </div>
                    <input type="submit" value="Upload File" className="submitButton" />
                </form>
            </div>
        </div>
    );
}

export default FileUpload;
