import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../Componentes/Header";
import style from "./style.module.css";
import banner from "../../assets/Banner Area.png";
import { Link } from "react-router-dom";

export default function Home() {
    const [agrupadosPorGenero, setAgrupadosPorGenero] = useState({});

    useEffect(() => {
        async function fetchLivros() {
            try {
                const response = await axios.get(" http://localhost:3000/livros"); 
                const listaLivros = Array.isArray(response.data.livros)
                    ? response.data.livros
                    : response.data;

                const agrupados = listaLivros.reduce((acc, livro) => {
                    const { genero } = livro;
                    if (!acc[genero]) acc[genero] = [];
                    acc[genero].push(livro);
                    return acc;
                }, {});

                setAgrupadosPorGenero(agrupados);
            } catch (error) {
                console.error("Erro ao buscar livros:", error);
            }
        }

        fetchLivros();
    }, []);

    return (
        <>
            <Header />
            <div className={style.post}>
                <img src={banner} alt="fundo" className={style.banner} />
            </div>

            <div className={style.livrosContainer}>
                {Object.keys(agrupadosPorGenero).map((genero) => (
                    <div key={genero} className={style.generoSection}>
                        <div className={style.generoHeader}>
                            <h2>{genero}</h2>
                            <a href={`/genero/${genero}`} className={style.verMais}>Ver mais</a>
                        </div>
                        <div className={style.livroLista}>
                        {agrupadosPorGenero[genero]?.slice(0, 4).map((livro) => (
                        <Link key={livro.id} to={`/detalhes/${livro.id}`} className={style.livroItem}>
                                <div className={style.capa}>
                                    <img src={livro.capa} alt={livro.titulo} className={style.livroCapa} />
                                </div>
                                <div  className={style.info}> 
                                    <h3>{livro.titulo}</h3>
                                    <p className={style.autor}>{livro.autor}</p>
                                    <p className={style.preco}>R${Number(livro.preco).toFixed(2)}</p>
                                </div>
                        </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}