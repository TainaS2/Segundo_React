import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "../../Componentes/Header";
import style from "./style.module.css";
import botao from "../../assets/Arrow.png";
import useBookStore from "../../Store/BookStore";

export default function LivroDetalhes() {
    const { id } = useParams();
    const [livro, setLivro] = useState(null);
    const addToBook = useBookStore((state) => state.addToBook);

    useEffect(() => {
        async function fetchLivro() {
        try {
            const response = await axios.get(`http://localhost:3000/livros/${id}`);
            setLivro(response.data);
        } catch (error) {
            console.error("Erro ao buscar o livro:", error);
        }
        }
        fetchLivro();
    }, [id]);

    if (!livro) {
        return <p>Carregando...</p>;
    }

    const handleAdd = () => {
        addToBook(livro);
        alert("Produto adicionado!");
    };

    return (
        <>
        <Header />
        <div className={style.container}>
            <div className={style.cabecalho}>
            <a href="/home">
                <img src={botao} alt="voltar" className={style.botao} />
            </a>
            <h2>Detalhes do Livro</h2>
            </div>

            <div className={style.conteudo}>
            <div className={style.dcapa}>
                <img src={livro.capa} alt={livro.titulo} className={style.capa} />
            </div>
            <div className={style.info}>
                <div className={style.cabeca}>
                <h1 className={style.tit}>{livro.titulo}</h1>
                <h3 className={style.aut}>{livro.autor}</h3>
                </div>
                <div className={style.sino}>
                <p className={style.palavra}>Sinopse</p>
                <p className={style.sinopse}>{livro.sinopse}</p>
                </div>
            </div>
            </div>

            <div className={style.botaoPreco}>
            <button className={style.bot} onClick={handleAdd}>
                <p>R${Number(livro.preco).toFixed(2)}</p>
                <p>Adicionar ao carrinho</p>
            </button>
            </div>
        </div>
        </>
    );
}
