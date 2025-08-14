import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Header from '../../Componentes/Header';
import style from './style.module.css';
import { FiSearch } from "react-icons/fi";
import botao from "../../assets/Arrow.png"
import { Link } from "react-router-dom";

export default function GeneroPage() {
    const { genero } = useParams();
    const [livros, setLivros] = useState([]);
    const [filtro, setFiltro] = useState("");

    useEffect(() => {
        async function fetchLivrosPorGenero() {
            try {
                const response = await axios.get(`http://localhost:3000/livros?genero=${genero}`);
                const lista = Array.isArray(response.data.livros)
                    ? response.data.livros
                    : response.data;
                setLivros(lista);
            } catch (error) {
                console.error("Erro ao buscar livros do gênero:", error);
            }
        }
        fetchLivrosPorGenero();
    }, [genero]);

    const livrosFiltrados = livros.filter(livro =>
        livro.titulo.toLowerCase().includes(filtro.toLowerCase())
    );

    return (
        <>
            <Header />
            <div className={style.input1}>
                <FiSearch className={style.icon} />
                <input
                    type="text"
                    placeholder="Pesquisar por título"
                    value={filtro}
                    onChange={(e) => setFiltro(e.target.value)}
                    className={style.input}
                />
            </div>
            <div className={style.cabecalho}>
                <a href="/home"> <img src={botao} alt="voltar" className={style.botao} /></a>
                <h2 className={style.titulo}>{genero}</h2>
            </div>
            <div className={style.livros}>
                {livrosFiltrados.map((livro) => (
                    <Link key={livro.id} to={`/detalhes/${livro.id}`} className={style.card}>
                        <div className={style.dcapa}>
                            <img src={livro.capa} alt={livro.titulo} className={style.capa} />
                        </div>
                        <div className={style.detalhes}>
                            <div className={style.detalhe1}>
                                <h3 className={style.cardTitulo}>{livro.titulo}</h3>
                                <p className={style.cardAutor}>{livro.autor}</p>
                            </div>
                            <div className={style.detalhe2}>
                                <p className={style.cardPreco}>R${Number(livro.preco).toFixed(2)}</p>
                            </div>.
                        </div>
                    </Link>
                ))}
            </div>
        </>
    );
}
