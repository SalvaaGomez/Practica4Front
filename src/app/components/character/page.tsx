import { GET_CHARACTER } from "@/features/characters/queries";
import { GetCharacterQuery, GetCharacterQueryVariables } from "@/gql/graphql";
import { useQuery } from "@apollo/client/react";
import "./page.css";
const Characters = (params: { character: GetCharacterQuery["character"] }) => {

  const char:GetCharacterQuery["character"] = params.character;

  console.log(char);
  return (
    <div className="character-container">
      <div className="character-card">
        <img src={char?.image ?? ""} alt={char?.name ?? ""} className="character-image" />
        <h2 className="character-name">{char?.name}</h2>
        <p className={`character-status status-${char?.status}`}>
            {char?.status}
        </p>
      </div>
    </div>
  );
};

export default Characters;