import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { EditProfileFormHelper } from "@/helpers/update-account-helper";
import { EditProfileFormSchema } from "@/schemas/edit-profile-form.schema";
import { globalStyle } from "@/styles/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";

import { doc, getDoc } from "firebase/firestore";
import { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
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
      name: user.name,
      course: user.course,
      year: user.year,
    },
  });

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
});

export { EditForm };
