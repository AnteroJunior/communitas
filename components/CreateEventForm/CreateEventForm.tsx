import { UserContext } from "@/context/user-context";
import { CreateEventHelper } from "@/helpers/create-event.helper";
import { UploadImageHelper } from "@/helpers/upload-image.helper";
import { createEventFormSchema } from "@/schemas/create-event-form.schema";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useContext, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import * as z from "zod";
import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const CreateEventForm = () => {
  const { user } = useContext(UserContext)!;
  const titleRef = useRef<TextInput | null>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [coverPreviewUri, setCoverPreviewUri] = useState("");
  const [coverBase64DataUrl, setCoverBase64DataUrl] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createEventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      date: new Date(),
      time: "",
      location: "",
      invites: "0",
      global: true,
      coverImageUrl: "",
    },
  });

  const pickCover = async (fromCamera: boolean) => {
    if (fromCamera) {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        alert("Precisamos de permissão de câmera para tirar fotos.");
        return;
      }
    }

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: ["images"],
          quality: 0.8,
          allowsEditing: true,
          base64: true,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          quality: 0.8,
          allowsEditing: true,
          base64: true,
        });

    if (!result.canceled) {
      setCoverPreviewUri(result.assets[0].uri);
      setCoverBase64DataUrl(
        result.assets[0].base64
          ? `data:${result.assets[0].mimeType || "image/jpeg"};base64,${result.assets[0].base64}`
          : "",
      );
    }
  };

  const submit = async (event: z.infer<typeof createEventFormSchema>) => {
    try {
      let coverImageUrl = "";

      if (coverBase64DataUrl) {
        coverImageUrl = await UploadImageHelper({
          folder: "events",
          base64DataUrl: coverBase64DataUrl,
        });
      }

      await CreateEventHelper(
        {
          ...event,
          coverImageUrl,
        },
        user.id,
      );
      alert("Evento criado com sucesso!");
      return router.push("/(tabs)/events");
    } catch (error: any) {
      console.error(error);
      alert(error?.message || "Erro ao criar evento! Tente novamente!");
    }
  };

  return (
    <View style={{ width: "100%", gap: 20 }}>
      <View style={{ gap: 20, paddingHorizontal: 20 }}>
        <Controller
          control={control}
          name="title"
          render={({ field: { value, onChange, onBlur } }) => (
            <>
              <InputWithLabel
                placeholder="Ex: Missa Universitária"
                label="Título do evento"
                value={value}
                onChangeText={onChange}
                ref={titleRef}
                onBlur={onBlur}
              />
              {errors.title && <ErrorMessage text={errors.title.message} />}
            </>
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Detalhes sobre o evento"
                label="Descrição"
                multiline={true}
                numberOfLines={4}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.description && (
                <ErrorMessage text={errors.description.message} />
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name="location"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Ex: Capela"
                label="Local"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.location && (
                <ErrorMessage text={errors.location.message} />
              )}
            </>
          )}
        />

        <View style={styles.mediaContainer}>
          <Text style={globalStyle.label}>Capa do evento</Text>
          {coverPreviewUri ? (
            <Image
              source={{ uri: coverPreviewUri }}
              style={styles.coverPreview}
              accessibilityLabel="Pré-visualização da capa do evento"
            />
          ) : null}
          <View style={styles.mediaActions}>
            <Pressable
              onPress={() => pickCover(false)}
              style={styles.mediaButton}
              accessibilityRole="button"
              accessibilityLabel="Selecionar capa da galeria"
            >
              <Feather name="image" size={18} color="#2E3D5F" />
              <Text style={styles.mediaButtonText}>Galeria</Text>
            </Pressable>
            <Pressable
              onPress={() => pickCover(true)}
              style={styles.mediaButton}
              accessibilityRole="button"
              accessibilityLabel="Tirar foto para capa do evento"
            >
              <Feather name="camera" size={18} color="#2E3D5F" />
              <Text style={styles.mediaButtonText}>Câmera</Text>
            </Pressable>
          </View>
        </View>

        <Controller
          control={control}
          name="invites"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Sem limite"
                label="Limite de participantes"
                inputKeybordType="numeric"
                value={value?.toString() || ""}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.invites && <ErrorMessage text={errors.invites.message} />}
            </>
          )}
        />

        <View style={styles.dateTimeRow}>
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, value } }) => (
              <View style={styles.dateFieldBlock}>
                <Text style={globalStyle.label}>Data do evento</Text>
                <Pressable
                  style={styles.pickerField}
                  onPress={() => setShowDatePicker(true)}
                  accessibilityRole="button"
                  accessibilityLabel="Selecionar data do evento"
                  accessibilityHint="Abre o seletor de data"
                >
                  <Text style={styles.pickerFieldText}>
                    {value.toLocaleDateString("pt-BR")}
                  </Text>
                  <Feather name="calendar" size={18} color="#2E3D5F" />
                </Pressable>
                <DateTimePickerModal
                  isVisible={showDatePicker}
                  mode="date"
                  onConfirm={(selectedDate) => {
                    onChange(selectedDate);
                    setShowDatePicker(false);
                  }}
                  onCancel={() => setShowDatePicker(false)}
                />
              </View>
            )}
          />

          <Controller
            control={control}
            name="time"
            render={({ field: { onChange, value } }) => (
              <View style={styles.timeFieldBlock}>
                <Text style={globalStyle.label}>Horário</Text>
                <Pressable
                  style={styles.pickerField}
                  onPress={() => setShowTimePicker(true)}
                  accessibilityRole="button"
                  accessibilityLabel="Selecionar horário do evento"
                  accessibilityHint="Abre o seletor de horário"
                >
                  <Text style={styles.pickerFieldText}>
                    {value || "Selecionar horário"}
                  </Text>
                  <Feather name="clock" size={18} color="#2E3D5F" />
                </Pressable>
                <DateTimePickerModal
                  isVisible={showTimePicker}
                  mode="time"
                  onConfirm={(selectedTime) => {
                    const timeText = selectedTime.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    onChange(timeText);
                    setShowTimePicker(false);
                  }}
                  onCancel={() => setShowTimePicker(false)}
                />
              </View>
            )}
          />
        </View>
      </View>
      <View style={styles.viewStyle}>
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
  text: { color: "#1A1A1A", fontSize: 18 },
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  emojiBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    backgroundColor: "#E3A62D",
  },
  emoji: {
    fontSize: 28,
  },
  viewStyle: {
    paddingHorizontal: 20,
    gap: 20,
  },
  mediaContainer: {
    gap: 10,
  },
  mediaActions: {
    flexDirection: "row",
    gap: 10,
  },
  mediaButton: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  mediaButtonText: {
    color: "#2E3D5F",
    fontWeight: "600",
  },
  coverPreview: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },
  dateTimeRow: {
    flexDirection: "row",
    gap: 12,
  },
  dateFieldBlock: {
    flex: 1,
    gap: 8,
  },
  timeFieldBlock: {
    width: 160,
    gap: 8,
  },
  pickerField: {
    minHeight: 52,
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E1E1E1",
  },
  pickerFieldText: {
    color: "#222",
    fontSize: 16,
  },
});

export { CreateEventForm };

