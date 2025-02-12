import { useState, ChangeEvent, FormEvent } from "react";
import "./login.css";
import Searchbar from "./components/Searchbar";
import supabase from "./supabase";

function FileUpload() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]); // Store the selected file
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
        .upload(`TDT4140/${file.name}`, file);

      if (error) {
        console.error("Upload failed:", error.message);
      } else {
        console.log("Upload success:", data);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <>
      <Searchbar />
      <div>
        <form onSubmit={handleSubmit}>
          <select id="course" name="course">
            <option value="TDT4140">TDT4140</option>
          </select>
          <input type="file" onChange={handleFileChange} />
          <input type="submit" value="Upload File" />
        </form>
      </div>
    </>
  );
}

export default FileUpload;