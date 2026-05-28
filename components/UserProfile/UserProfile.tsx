import { UserContext } from "@/context/user-context";
import { useContext } from "react";
import { Badge } from "../Badge/Badge";
import { ProfilePicture } from "../ProfilePicture/ProfilePicture";
import { TextWithSubtitle } from "../TitleWithSubtitle/TitleWithSubtitle";

const UserProfile = () => {
  const { user } = useContext(UserContext)!;
  const displayName = user?.name || user?.displayName || "Usuário";

  const getInitialLetters = (): string => {
    const names = displayName.trim().split(" ").filter(Boolean);
    if (names.length === 1) {
      return names[0][0]?.toUpperCase() || "U";
    }

    return `${names[0][0] || "U"}${names[1][0] || "S"}`.toUpperCase();
  };

  const getUserRole = (): string => {
    return user.role === 0
      ? "Administrador"
      : user.role === 1
        ? "Coordenador"
        : "Membro";
  };

  return (
    <>
      <ProfilePicture
        initialLetters={getInitialLetters()}
        imageUrl={user?.avatarUrl}
        accessibilityLabel={`Foto de perfil de ${displayName}`}
      />
      <TextWithSubtitle
        title={displayName}
        subtitle={`${user.course || "Curso não informado"} | ${user.year || "-"}° período`}
        style={{
          mainTitle: { textAlign: "center" },
          secondaryTitle: { textAlign: "center" },
        }}
      />
      <Badge text={getUserRole()} backgroundColor="#F7D792" color="#5A3B00" />
    </>
  );
};

export { UserProfile };

