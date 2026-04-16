import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { EditProfileFormHelper } from "@/helpers/update-account-helper";
import { UploadImageHelper } from "@/helpers/upload-image.helper";
import { EditProfileFormSchema } from "@/schemas/edit-profile-form.schema";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { doc, getDoc } from "firebase/firestore";
import { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as z from "zod";

import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const EditForm = () => {
  const { user, setUser } = useContext(UserContext)!;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(EditProfileFormSchema),
    defaultValues: {
      name: user.name || user.displayName || "",
      course: user.course || "",
      year: user.year || "",
      avatarUrl: user.avatarUrl || "",
    },
  });

  const pickAvatar = async (
    fromCamera: boolean,
    onChange: (value: string) => void,
  ) => {
    if (fromCamera) {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        alert("Precisamos de permissão de câmera para atualizar sua foto.");
        return;
      }
    }

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: ["images"],
          quality: 0.8,
          allowsEditing: true,
          aspect: [1, 1],
          base64: true,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          quality: 0.8,
          allowsEditing: true,
          aspect: [1, 1],
          base64: true,
        });

    if (!result.canceled) {
      const base64DataUrl = result.assets[0].base64
        ? `data:${result.assets[0].mimeType || "image/jpeg"};base64,${result.assets[0].base64}`
        : "";

      if (base64DataUrl) {
        const imageUrl = await UploadImageHelper({
          folder: "avatars",
          base64DataUrl,
        });
        onChange(imageUrl);
      }
    }
  };

  const submit = async (
    event: z.infer<typeof EditProfileFormSchema>,
  ): Promise<void> => {
    try {
      const response = await EditProfileFormHelper(event, user.id);
      console.log(user);
      if (response) {
        alert("Usuário atualizado com sucesso!");
        const docSnapshot = await getDoc(doc(db, "users", user.id));
        setUser({ ...docSnapshot.data(), id: user.id });
        return router.push("/(tabs)/profile");
      }
    } catch (error: any) {
      console.error(error);
      alert("Erro ao criar usuário! Tente novamente!");
    }
  };

  return (
    <View style={{ width: "100%", gap: 20 }}>
      <View style={style.viewStyle}>
        <Controller
          control={control}
          name="avatarUrl"
          render={({ field: { value, onChange } }) => (
            <View style={style.avatarBlock}>
              {value ? (
                <Image
                  source={{ uri: value }}
                  style={style.avatarPreview}
                  accessibilityLabel="Pré-visualização do avatar"
                />
              ) : (
                <View style={style.avatarPlaceholder}>
                  <Feather name="user" size={30} color="#C19A3A" />
                </View>
              )}

              <View style={style.avatarActionsRow}>
                <Pressable
                  onPress={() => pickAvatar(false, onChange)}
                  style={style.avatarAction}
                  accessibilityRole="button"
                  accessibilityLabel="Selecionar foto da galeria"
                >
                  <Feather name="image" size={18} color="#2E3D5F" />
                  <Text style={style.avatarActionText}>Galeria</Text>
                </Pressable>

                <Pressable
                  onPress={() => pickAvatar(true, onChange)}
                  style={style.avatarAction}
                  accessibilityRole="button"
                  accessibilityLabel="Tirar foto com a câmera"
                >
                  <Feather name="camera" size={18} color="#2E3D5F" />
                  <Text style={style.avatarActionText}>Câmera</Text>
                </Pressable>
              </View>
            </View>
          )}
        />

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Seu nome"
                label="Nome completo"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.name && (
                <ErrorMessage text={errors.name.message?.toString()} />
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name="course"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Ex: Sistemas de Informação"
                label="Curso"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.course && (
                <ErrorMessage text={errors.course.message?.toString()} />
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name="year"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="1 a 10"
                inputKeybordType="decimal-pad"
                label="Período"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.year && (
                <ErrorMessage text={errors.year.message?.toString()} />
              )}
            </>
          )}
        />
      </View>
      <View style={style.viewStyle}>
        <CustomButton
          text="Salvar"
          onPress={handleSubmit(submit)}
          buttonStyle={buttonStyle}
        />
      </View>
    </View>
  );
};

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#FFF", fontSize: 18 },
};

const style = StyleSheet.create({
  viewStyle: {
    paddingHorizontal: 20,
    gap: 20,
  },
  avatarBlock: {
    alignItems: "center",
    gap: 12,
  },
  avatarPreview: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#F8F0DF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarActionsRow: {
    flexDirection: "row",
    gap: 8,
  },
  avatarAction: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  avatarActionText: {
    color: "#2E3D5F",
    fontWeight: "600",
  },
});

export { EditForm };

