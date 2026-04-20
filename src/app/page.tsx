'use client';
import { useQuery } from "@apollo/client/react";
import { SEARCH_CHARACTERS } from "@/features/characters/queries";
import { SearchCharactersQuery, SearchCharactersQueryVariables } from "@/gql/graphql";
import "./page.css";
import { useState } from "react";
import Characters from "./components/character/page";
import Link from "next/link";


const Home = () => {
  const [page, setPage] = useState<number>(1);
  const [filter, setFilter] = useState<string>("");
  const [inputValue, setInputValue] = useState("");
  const { loading, error, data } = useQuery<
    SearchCharactersQuery,
    SearchCharactersQueryVariables
  >(SEARCH_CHARACTERS, {
    variables: {
      "page": page,
      "filter":{
        "name": filter
      }
    },
  });

  const totalPages = data?.characters?.info?.pages || 1;
  const getPages = () => {
    const pages: Set<number> = new Set();

    pages.add(1);
    pages.add(page - 1);
    pages.add(page);
    pages.add(page + 1);
    pages.add(totalPages);

    const sortedPages: number[] = [...pages]
      .filter(p => p >= 1 && p <= totalPages)
      .sort((a, b) => a - b);

    const result = [];
    for (let i = 0; i < sortedPages.length; i++) {
      if (i > 0 && sortedPages[i] - sortedPages[i - 1] > 1) {
        result.push("...");
      }
      result.push(sortedPages[i]);
    }
    return result;
  };

  return (
    <div className="home-container">
        <h1>Buscador Personajes Rick y Morty</h1>
      <input
        type="text"
        placeholder="Buscar personaje..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setPage(1);
            setFilter(inputValue);
          }
        }}
      />
      <div className="character-list">
        {data?.characters?.results?.map((e) => (
          <Link key={e?.id} href={`/character/${e?.id}`}>
            {e && <Characters key={e?.id} character={e} />}
          </Link>
        ))}
      </div>
      <div className="paginacion">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={!data?.characters?.info?.prev}>
          Anterior
        </button>

        {getPages().map((p, index) =>
          p === "..." ? (<p key={index}>...</p>) : (
            <button
              key={index}
              onClick={() => setPage(p as number)}
              className={`${page === p ? "activo" : ""}`}>
              {p}
            </button>
          )
        )}
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!data?.characters?.info?.next}
        >
          Siguiente
        </button>
      </div>
     </div>
  );
}

export default Home;