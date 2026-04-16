interface UploadImagePayload {
  base64DataUrl: string;
  folder: "posts" | "events" | "avatars";
}

const UploadImageHelper = async ({
  base64DataUrl,
  folder,
}: UploadImagePayload): Promise<string> => {
  try {
    if (!base64DataUrl) {
      throw new Error("Nenhuma imagem foi selecionada.");
    }

    return base64DataUrl;
  } catch (error: any) {
    throw new Error(
      error?.message || "Erro ao processar a imagem. Tente novamente.",
    );
  }
};

export { UploadImageHelper };

