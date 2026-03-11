import { UserContext } from "@/context/user-context";
import { CreateEventHelper } from "@/helpers/create-event.helper";
import { createEventFormSchema } from "@/schemas/create-event-form.schema";
import { globalStyle } from "@/styles/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, StyleSheet, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import * as z from "zod";
import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const CreateEventForm = () => {
  const { user } = useContext(UserContext)!;
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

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
    },
  });

  const submit = async (event: z.infer<typeof createEventFormSchema>) => {
    try {
      await CreateEventHelper(event, user.id);
      alert("Evento criado com sucesso!");
      return router.push("/(tabs)/events");
    } catch (error: any) {
      console.error(error);
      alert("Erro ao criar evento! Tente novamente!");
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
              {errors.location && (
                <ErrorMessage text={errors.location.message} />
              )}
            </>
          )}
        />

        <View style={{ gap: 20, flexDirection: "row" }}>
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, value } }) => (
              <>
                <InputWithLabel
                  label="Data do evento"
                  value={value.toLocaleDateString("pt-BR")}
                  onPressIn={() => setShowDatePicker(true)}
                />
                <DateTimePickerModal
                  isVisible={showDatePicker}
                  mode="date"
                  onConfirm={onChange}
                  onCancel={() => setShowDatePicker(false)}
                />
              </>
            )}
          />
          <Controller
            control={control}
            name="time"
            render={({ field: { onChange, value } }) => (
              <>
                <Button
                  title={value.toString()}
                  onPress={() => setShowTimePicker(true)}
                />
                <DateTimePickerModal
                  isVisible={showTimePicker}
                  mode="time"
                  onConfirm={onChange}
                  onCancel={() => setShowTimePicker(false)}
                />
              </>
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
  text: { color: "#FFF", fontSize: 18 },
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
});

export { CreateEventForm };
