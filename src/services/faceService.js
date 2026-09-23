import { api } from "./api";

export const analyzeFace = async (file) => {
  const formData = new FormData();

  formData.append("face", file);

  const response =
    await api.post(
      "/analyze-face",
      formData
    );

  return response.data;
};
