import { Image, StyleSheet, Text, View } from "react-native";

const ProfilePicture = ({
  initialLetters,
  imageUrl,
  accessibilityLabel = "Foto de perfil",
}: {
  initialLetters: string;
  imageUrl?: string;
  accessibilityLabel?: string;
}) => {
  return (
    <View
      style={{ alignItems: "center" }}
      accessible
      accessibilityLabel={accessibilityLabel}
    >
      <View style={styles.img}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.avatarImage}
            accessibilityLabel={accessibilityLabel}
          />
        ) : (
          <Text style={styles.text}>{initialLetters}</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  img: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E3A62D",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 32,
    fontWeight: "bold",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
  },
});

export { ProfilePicture };

