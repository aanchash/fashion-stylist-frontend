export const generateRecommendation =
  async (
    occasion,
    faceFile,
    wardrobeFiles
  ) => {
    const formData = new FormData();

    formData.append(
      "occasion",
      occasion
    );

    if (faceFile)
      formData.append(
        "face",
        faceFile
      );

    wardrobeFiles.forEach((file) => {
      formData.append(
        "wardrobe",
        file
      );
    });

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/recommend`,
      {
        method: "POST",
        body: formData
      }
    );

    return response.json();
  };
