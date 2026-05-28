import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { auth, db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { LoginFormSchema } from "@/schemas/login-form.schema";
import { globalStyle } from "@/styles/global";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useContext } from "react";

import { View } from "react-native";
import { ActionText } from "../ActionText/ActionText";
import { CustomButton } from "../CustomButton/CustomButton";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

const LoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { setUser } = useContext(UserContext)!;

  const submit = async (event: z.infer<typeof LoginFormSchema>) => {
    const response = await signInWithEmailAndPassword(
      auth,
      event.email,
      event.password,
    );

    if (response.user) {
      const docSnapshot = await getDoc(doc(db, "users", response.user.uid));
      setUser({ ...docSnapshot.data(), id: response.user.uid });
      return router.replace("/(tabs)");
    }

    alert("Erro ao logar! Tente novamente!");
  };

  return (
    <>
      <View style={{ width: "100%", paddingHorizontal: 20, gap: 20 }}>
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
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <InputWithLabel
                placeholder="*********"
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

        <ActionText
          text="Esqueceu a senha?"
          customStyle={{ alignSelf: "flex-end" }}
          onPress={() => router.push("/forgot-password")}
        />
      </View>
      <View style={{ width: "100%", paddingHorizontal: 20, gap: 20 }}>
        <CustomButton
          text="Entrar"
          onPress={handleSubmit(submit)}
          buttonStyle={buttonStyle}
        />
      </View>
    </>
  );
};

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#1A1A1A", fontSize: 18 },
};

export { LoginForm };

