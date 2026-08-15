import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const uploadFile = async (file, onUploadProgress) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await axios.post(
    `${API_URL}/api/upload`,
    formData,
    {
      onUploadProgress,
    }
  );

  return response.data;
};