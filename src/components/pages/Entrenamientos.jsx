import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "./entrenamientos.css"

function Entrenamientos() {
    const [entrenamientos, setEntrenamiento] = useState([])
    const [estaCargado, setEstaCargado] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        async function obtenerEntrenamientos() {
            try {
                const response = await fetch(`${import.meta.env.BASE_URL}api/entrenamiento`, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error('No se pudieron obtener los entrenamientos')
                }

                const resultado = await response.json()

                if (resultado.errors?.length) {
                    throw new Error(resultado.errors[0].message)
                }

                setEntrenamiento(resultado)
                setEstaCargado(true)
            } catch (error) {
                if (error.name !== 'AbortError') {
                    console.error(error)
                    setEstaCargado(false)
                }
            }
        }

        obtenerEntrenamientos()

        return () => controller.abort()
    }, [])

    return (
        <>
            <h1>ENTRENAMIENTOS</h1>

            {estaCargado === false ? (
                <div className="mensaje-error">
                    <h3>Los datos no se han cargado</h3>
                    <h4>Vuelva mas tarde, y si el error persiste contactese con nosotros</h4>
                </div>
            ) : (
                entrenamientos.length === 0 ? (
                    <div className="mensaje-error">
                        <h3>No hay entrenamientos disponibles.</h3>
                    </div>
                ) : (
                    <div className="entrenamientos-container">
                        {entrenamientos.map((entrenamiento) => (
                            <div className="entrenamientos" data-cy="entrenamientos-cy" key={entrenamiento.id}>
                                <div className="detalle">
                                    <h2 data-cy="entrenamiento-titulo">Entrenamiento: {entrenamiento.titulo}</h2>
                                    <p data-cy="entrenamiento-duracion">Duracion: {entrenamiento.duracion}</p>
                                    <p data-cy="entrenamiento-categoria">Categoria: {entrenamiento.categoria}</p>
                                    <Link to={`/entrenamientos/${entrenamiento.id}`} data-cy="link-detalle" className="boton">Ver detalles</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            )}
        </>
    )
}

export default Entrenamientos