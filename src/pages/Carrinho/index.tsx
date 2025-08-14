import Header from '../../Componentes/Header';
import style from './style.module.css';
import botao from "../../assets/Arrow.png";
import useBookStore from "../../Store/BookStore";
import { Link } from "react-router-dom";

export default function CarrinhoPage() {
    const { book, removeFromBook } = useBookStore();

    const subtotal = book.reduce((acc, item) => acc + Number(item.preco), 0);

    return (
        <>
        <Header />
        <div className={style.cabecalho}>

            <Link to="/home">
                <img src={botao} alt="voltar" className={style.botao} />
            </Link>
            <h2 className={style.titulo}>Carrinho</h2>
        </div>

            {book.length === 0 ? (
                <p className={style.vazio}>Seu carrinho está vazio</p>
            ) : (
                <div className={style.lista}>
                {book.map((item) => (
                        <div key={item.id} className={style.item}>
                            <div className={style.dcapa}>
                                <img src={item.capa} alt={item.titulo} className={style.capa} />
                            </div>
                            <div className={style.dinfo}>
                                <h3>{item.titulo}</h3>
                                <p>{item.autor}</p>
                            </div>
                            <div className={style.dpreco}>
                                <p>R${Number(item.preco).toFixed(2)}</p>
                            </div>
                            <div className={style.dbtn}>
                                <button onClick={() => removeFromBook(item.id)} className={style.btn}>Remover</button>
                            </div>
                        </div>
                    ))}
                    <div className={style.dsub}>
                        <h3>Subtotal: R${subtotal.toFixed(2)}</h3>
                    </div>
            </div>
        )}
        </>
    );
}
