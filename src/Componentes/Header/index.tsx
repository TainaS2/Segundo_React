import style from "./style.module.css"
import icon from "../../assets/Icon.png"
import logo from "../../assets/Logo.png"
import car from "../../assets/car.png"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate(); 

    function click() {
        navigate("/home");
    }

    function login(){
        navigate("/")
    }
    function carro(){
        navigate("/car")
    }

    return (
        <>
            <div className={style.header}>
                <div className={style.img}>
                    <button type="button" onClick={click} className={style.Button}> 
                        <img src={logo} alt="logo" className={style.logo} />
                    </button>
                </div>
                <div className={style.botoes}>
                    <button className={style.user} type="button" onClick={login}> 
                        <img src={icon} alt="user" className={style.icon} />
                    </button>
                    <button className={style.car} type="button" onClick={carro}> 
                        <img src={car} alt="car" className={style.icon} />
                    </button>
                </div>
            </div>
            <nav>
                <Link to="/home"></Link>
                <Link to="/gereno"></Link>
                <Link to="/car"></Link>
            </nav>
        </>
    );
}
