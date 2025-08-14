import img from "../../assets/Picture.png";
import logo from "../../assets/Logo.png";
import style from "./style.module.css";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type User = z.infer<typeof userSchema>;

const userSchema = z.object({
    senha: z
        .string()
        .nonempty("O campo senha está vazio")
        .min(6, "A senha deve ter 6 caracteres"),
    email: z
        .string()
        .nonempty("O campo e-mail está vazio")
        .email("E-mail inválido"),
    });

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<User>({
        resolver: zodResolver(userSchema),
    });

    function User(data: User) {
        setLoading(true);
        console.log(data);

        // Simulando requisição
        setTimeout(() => {
        reset();
        setLoading(false);
        navigate("/home");
        }, 1500);
    }

    return (
        <div className={style.main}>
        <div className={style.img}>
            <img src={img} alt="fundo" className={style.fundo} />
        </div>
        <div className={style.form}>
            <div className={style.barra}>
            <img src={logo} alt="logo" className={style.logo} />
            </div>
            <div className={style.inicio}>
            <p className={style.bv}>Bem vindo(a)!</p>
            <p className={style.entrar}>Entre na sua conta</p>
            </div>
            <form onSubmit={handleSubmit(User)} className={style.formulario}>
            <label>E-mail:</label>
            <input
                type="text"
                placeholder="Digite aqui seu email"
                className={style.input}
                {...register("email")}
            />
            {errors.email && (
                <span className={style.erro}>{errors.email.message}</span>
            )}
            <label>Senha:</label>
            <input
                type="password"
                placeholder="Digite aqui sua senha"
                className={style.input}
                {...register("senha")}
            />
            {errors.senha && (
                <span className={style.erro}>{errors.senha.message}</span>
            )}

            <div className={style.botoes}>
                <button type="submit" className={style.botao1} disabled={loading}>
                {loading ? "Entrando..." : "Entrar"}
                </button>
                <button type="button" className={style.botao2} disabled={loading}>
                Cadastre-se
                </button>
            </div>
            </form>
        </div>
        </div>
    );
    }
