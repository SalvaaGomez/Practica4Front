'use client';

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import "./page.css";
import { useQuery } from "@apollo/client/react";
import { GetCharacterQuery, GetCharacterQueryVariables } from "@/gql/graphql";
import { GET_CHARACTER } from "@/features/characters/queries";


const Character = () => {
  const params = useParams();

  const { loading, error, data } = useQuery<
    GetCharacterQuery,
    GetCharacterQueryVariables
  >(GET_CHARACTER, {
    variables: {
      characterId: params.id as string,
    },
    skip: !params.id,
  });

  return (
    <div className="page">
      <div className="titulo">
          <p>DETALLE DEL PERSONAJE</p>
          <Link className="enlace" href="/">Volver al listado</Link>
      </div>

      {loading && (
        <div>
          <p>Cargando personaje…</p>
        </div>
      )}

      {error && (
        <div className="panel errorPanel">
          <h2 className="errorTitle">Error</h2>
          <p className="errorText">{error.message}</p>
          <Link className="enlace" href="/">Volver al listado</Link>
        </div>
      )}

      {data?.character && (
        <div className="card">
          <div className="imageWrap">
            <img className="image" src={data.character.image ?? ""} />
          </div>

          <div className="content">
            <div className="nameRow">
              <h2 className="name">{data?.character?.name}</h2>
              <span className={`statusBadge status-${data?.character?.status?.toLowerCase()}`}>
                {data?.character?.status}
              </span>
            </div>

            <div className="allInfo">
              <div className="infoBox">
                <p className="label">Especie</p>
                <p className="value">{data?.character?.species}</p>
              </div>


              <div className="infoBox">
                <p className="label">Origen</p>
                <p className="value">{data?.character?.origin?.name}</p>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Character;