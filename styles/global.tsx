import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  label: {
    color: "black",
    fontSize: 16,
    paddingBottom: 8,
  },

  input: {
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    padding: 16,
    fontSize: 16,
  },

  actionButton: {
    backgroundColor: "#E8B130",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },

  actionText: {
    color: "#6A4A00",
    fontSize: 16,
    fontWeight: 500,
  },

  errorText: {
    color: "#B00020",
    fontSize: 16,
    fontWeight: 500,
  },

  mainTitle: {
    fontSize: 32,
    fontFamily: "PlayfairDisplay_400Regular",
    fontWeight: "bold",
  },
  secondaryTitle: {
    fontSize: 20,
    color: "#555555",
  },

  createButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#E8B130",
    borderRadius: 15,
  },
  createButtonText: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "bold",
  },
  createButtonInside: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});

export { style as globalStyle };

