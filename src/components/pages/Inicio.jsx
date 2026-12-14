import { Link } from "react-router-dom"
import "./Inicio.css"

function Inicio() {
    return (
        <>
            <div className="inicio">
                <h1 data-cy="inicio" >INICIO</h1>

                <h2 data-cy="inicio-titulo" >Bienvenido a Fitness</h2>
                <div className="boton-c">
                    <Link to={"/entrenamientos"} className="boton" data-cy="link-entrenamientos">Explorar entrenamientos</Link>
                </div>
            </div>

        </>
    )
}

export default Inicio