import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { RegisterFormSchema } from "@/schemas/register-form.schema";
import { globalStyle } from "@/styles/global";

import { CreateAccountHelper } from "@/helpers/create-account-helper";
import { StyleSheet, Text, View } from "react-native";
import { ActionText } from "../ActionText/ActionText";
import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const RegisterForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
      course: "",
    },
  });

  const submit = async (
    event: z.infer<typeof RegisterFormSchema>,
  ): Promise<void> => {
    try {
      const response = await CreateAccountHelper(event);
      if (response.user) {
        alert("Usuário criado com sucesso!");
        return router.push("/");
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
              {errors.name && <ErrorMessage text={errors.name.message} />}
            </>
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="seu@email.com"
                label="E-mail"
                inputKeybordType="email-address"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.email && <ErrorMessage text={errors.email.message} />}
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
              {errors.course && <ErrorMessage text={errors.course.message} />}
            </>
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="Mínimo de 8 caracteres"
                label="Senha"
                secureTextEntry={true}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
              {errors.password && (
                <ErrorMessage text={errors.password.message} />
              )}
            </>
          )}
        />
      </View>
      <View style={style.viewStyle}>
        <CustomButton
          text="Criar conta"
          onPress={handleSubmit(submit)}
          buttonStyle={buttonStyle}
        />
      </View>
      <View style={style.footer}>
        <Text style={style.footerText}>Já tem conta?</Text>
        <ActionText text="Faça login" onPress={() => router.push("/")} />
      </View>
    </View>
  );
};

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#1A1A1A", fontSize: 18 },
};

const style = StyleSheet.create({
  viewStyle: {
    paddingHorizontal: 20,
    gap: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  footerText: {
    textAlign: "center",
  },
});

export { RegisterForm };

