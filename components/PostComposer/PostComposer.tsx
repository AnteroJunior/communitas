import { CustomButton } from "@/components/CustomButton/CustomButton";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { InputWithLabel } from "@/components/InputWithLabel/InputWithLabel";
import { UserContext } from "@/context/user-context";
import { CreatePostHelper } from "@/helpers/create-post.helper";
import { UploadImageHelper } from "@/helpers/upload-image.helper";
import { CreatePostFormSchema } from "@/schemas/create-post-form.schema";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as z from "zod";

interface PostComposerProps {
  onCreated: () => void;
  groupId?: string;
}

const PostComposer = ({ onCreated, groupId = "" }: PostComposerProps) => {
  const { user } = useContext(UserContext)!;
  const [imageUri, setImageUri] = useState("");
  const [imageBase64DataUrl, setImageBase64DataUrl] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(CreatePostFormSchema),
    defaultValues: {
      groupId,
      content: "",
      imageUrl: "",
    },
  });

  const buildDataUrl = (base64: string, mimeType?: string) => {
    return `data:${mimeType || "image/jpeg"};base64,${base64}`;
  };

  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
      base64: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setImageBase64DataUrl(
        result.assets[0].base64
          ? buildDataUrl(result.assets[0].base64, result.assets[0].mimeType)
          : "",
      );
    }
  };

  const pickFromCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Precisamos de permissão da câmera para tirar fotos.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
      base64: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setImageBase64DataUrl(
        result.assets[0].base64
          ? buildDataUrl(result.assets[0].base64, result.assets[0].mimeType)
          : "",
      );
    }
  };

  const submit = async (
    payload: z.infer<typeof CreatePostFormSchema>,
  ): Promise<void> => {
    try {
      let imageUrl = "";
      if (imageBase64DataUrl) {
        imageUrl = await UploadImageHelper({
          folder: "posts",
          base64DataUrl: imageBase64DataUrl,
        });
      }

      await CreatePostHelper(
        {
          ...payload,
          groupId,
          imageUrl,
        },
        user.id,
        user.displayName || user.name || "Membro",
      );

      reset();
      setImageUri("");
      setImageBase64DataUrl("");
      onCreated();
    } catch (error: any) {
      alert(
        error?.message || "Não foi possível publicar agora. Tente novamente.",
      );
    }
  };

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="content"
        render={({ field: { onChange, onBlur, value } }) => (
          <InputWithLabel
            label="Nova publicação"
            placeholder="Compartilhe algo com a comunidade"
            multiline
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            accessibilityHint="Digite o conteúdo do post"
          />
        )}
      />
      <ErrorMessage text={errors.content?.message?.toString()} />

      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.previewImage}
          accessibilityIgnoresInvertColors
          accessibilityLabel="Pré-visualização da imagem selecionada"
        />
      ) : null}

      <View style={styles.actionsRow}>
        <Pressable
          style={styles.mediaButton}
          onPress={pickFromGallery}
          accessibilityRole="button"
          accessibilityLabel="Selecionar imagem da galeria"
          accessibilityHint="Abre a galeria para anexar imagem no post"
        >
          <Feather name="image" size={18} color="#28395A" />
          <Text style={styles.mediaButtonText}>Galeria</Text>
        </Pressable>

        <Pressable
          style={styles.mediaButton}
          onPress={pickFromCamera}
          accessibilityRole="button"
          accessibilityLabel="Tirar foto com a câmera"
          accessibilityHint="Abre a câmera para anexar uma nova foto"
        >
          <Feather name="camera" size={18} color="#28395A" />
          <Text style={styles.mediaButtonText}>Câmera</Text>
        </Pressable>
      </View>

      <CustomButton
        text="Publicar"
        onPress={handleSubmit(submit)}
        disabled={isSubmitting}
        accessibilityHint="Publica seu post no feed da comunidade"
        buttonStyle={buttonStyle}
      />
    </View>
  );
};

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#1A1A1A", fontSize: 18 },
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  mediaButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DADADA",
    minHeight: 44,
  },
  mediaButtonText: {
    color: "#28395A",
    fontWeight: "600",
  },
  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 10,
  },
});

export { PostComposer };

