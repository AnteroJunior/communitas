import { Pressable, Text } from "react-native";

import Feather from "@expo/vector-icons/Feather";

const CustomButtonWithIcon = ({ iconName }: { iconName: string }) => {
  return (
    <Pressable>
      <Feather name="users" size={24} color="black" />
      <Text></Text>
    </Pressable>
  );
};

export { CustomButtonWithIcon };
