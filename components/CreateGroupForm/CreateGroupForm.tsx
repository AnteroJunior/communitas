import { UserContext } from "@/context/user-context";
import { CreateGroupHelper } from "@/helpers/create-group.helper";
import { CreateGroupFormSchema } from "@/schemas/create-group-form.schema";
import { globalStyle } from "@/styles/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useContext, useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import * as z from "zod";
import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const GROUP_EMOJIS = ["✝️", "🇻🇦", "🛐", "📖", "❤️", "🎵", "🙏", "⛪"];

const CreateGroupForm = () => {
  const { user } = useContext(UserContext)!;

  const nameRef = useRef<TextInput | null>(null);

  useEffect(() => {
    // autofocus the group name input when the form mounts
    nameRef.current?.focus();
  }, []);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CreateGroupFormSchema),
    defaultValues: {
      name: "",
      description: "",
      icon: "",
    },
  });

  const submit = async (event: z.infer<typeof CreateGroupFormSchema>) => {
    try {
      await CreateGroupHelper(event, user.id);
      alert("Grupo criado com sucesso!");
      return router.push("/(tabs)/groups");
    } catch (error: any) {
      console.error(error);
      alert("Erro ao criar grupo! Tente novamente!");
    }
  };

  return (
    <View style={{ width: "100%", gap: 20 }}>
      <View style={{ gap: 20, paddingHorizontal: 20 }}>
        <Controller
          control={control}
          name="icon"
          render={({ field: { value, onChange } }) => (
            <View
              style={styles.container}
              accessibilityRole="radiogroup"
              accessibilityLabel="Selecionar ícone do grupo"
            >
              {GROUP_EMOJIS.map((emoji) => (
                <Pressable
                  key={emoji}
                  style={[styles.emojiBox, value === emoji && styles.selected]}
                  onPress={() => onChange(emoji)}
                  accessibilityRole="radio"
                  accessibilityLabel={`Ícone ${emoji}`}
                  accessibilityState={{ selected: value === emoji }}
                  hitSlop={8}
                >
                  <Text style={styles.emoji}>{emoji}</Text>
                </Pressable>
              ))}
            </View>
          )}
        />

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Ex: Grupo de Oração"
                label="Nome do grupo"
                value={value}
                ref={nameRef}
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
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Propósito do grupo"
                label="Descrição"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.description && (
                <ErrorMessage text={errors.description.message?.toString()} />
              )}
            </>
          )}
        />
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
});

export { CreateGroupForm };

