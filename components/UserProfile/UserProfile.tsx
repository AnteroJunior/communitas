import { UserContext } from "@/context/user-context";
import { useContext } from "react";
import { Badge } from "../Badge/Badge";
import { ProfilePicture } from "../ProfilePicture/ProfilePicture";
import { TextWithSubtitle } from "../TitleWithSubtitle/TitleWithSubtitle";

const UserProfile = () => {
  const { user } = useContext(UserContext)!;

  const getInitialLetters = (): string => {
    const names = user.name.split(" ");
    return names[0][0] + names[1][0];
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
      <ProfilePicture initialLetters={getInitialLetters()} />
      <TextWithSubtitle
        title={user.name}
        subtitle={user.course + " | " + user.year + "° período"}
        style={{
          mainTitle: { textAlign: "center" },
          secondaryTitle: { textAlign: "center" },
        }}
      />
      <Badge text={getUserRole()} backgroundColor="#f7d792" color="#E8B130" />
    </>
  );
};

export { UserProfile };
