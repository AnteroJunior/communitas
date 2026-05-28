import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import * as z from "zod";

import { CustomButton } from "@/components/CustomButton/CustomButton";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { InputWithLabel } from "@/components/InputWithLabel/InputWithLabel";
import { ForgotPasswordHelper } from "@/helpers/forgot-password-helper";
import { ForgotPasswordFormSchema } from "@/schemas/forgot-password-form.schema";
import { globalStyle } from "@/styles/global";

const ForgotPasswordForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ForgotPasswordFormSchema),
    defaultValues: {
      email: "",
    },
  });

  const submit = async (
    payload: z.infer<typeof ForgotPasswordFormSchema>,
  ): Promise<void> => {
    try {
      await ForgotPasswordHelper(payload);
      alert("Enviamos um link de recuperação para seu e-mail.");
      router.push("/");
    } catch {
      alert("Não foi possível enviar o link agora. Tente novamente.");
    }
  };

  return (
    <View style={styles.wrapper}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <InputWithLabel
              label="E-mail"
              placeholder="seu@email.com"
              inputKeybordType="email-address"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
            {errors.email && <ErrorMessage text={errors.email.message} />}
          </>
        )}
      />

      <CustomButton
        text="Enviar link"
        onPress={handleSubmit(submit)}
        disabled={isSubmitting}
        accessibilityHint="Envia um e-mail para redefinir sua senha"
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
  wrapper: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 20,
  },
});

export { ForgotPasswordForm };

