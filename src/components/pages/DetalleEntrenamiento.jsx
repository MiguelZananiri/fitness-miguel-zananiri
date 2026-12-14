import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'
import "./DetalleEntrenamiento.css"

function DetalleEntrenamiento() {
    const { id } = useParams();
    const [entrenamiento, setEntrenamiento] = useState(null)
    const [estaCargado, setEstaCargado] = useState(null)

    const OBTENER_ENTRENAMIENTO = `
    query obtenerEntrenamiento($Id: ID!) {
      obtenerEntrenamiento(id: $id) {
        id
        titulo
        duracion
        categoria 
        ejercicios {
            nombre
            repeticiones
            calorias
        }
      }
    }
  `

    useEffect(() => {
        const controller = new AbortController()

        async function obtenerDetalle() {
            try {
                const response = await fetch(`${import.meta.env.BASE_URL}graphql`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query: OBTENER_ENTRENAMIENTO, variables: { id } }),
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error('No se pudieron obtener los entrenamientos')
                }

                const resultado = await response.json()

                if (resultado.errors?.length) {
                    throw new Error(resultado.errors[0].message)
                }

                setEntrenamiento(resultado.data.obtenerEntrenamiento)
                setEstaCargado(true)
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError(error.message)
                    setEstaCargado(false)
                }

            }
        }

        obtenerDetalle()

        return () => controller.abort()
    }, [id])

    if (!entrenamiento) {
        return <p>No se encontro el entrenamiento</p>
    }

    return (
        <>
            <h1>DETALLE ENTRENAMIENTO</h1>

            {estaCargado === false ? (
                <div className="mensaje-error">
                    <h3>Los datos no se han cargado</h3>
                    <h4>Vuelva mas tarde, y si el error persiste contactese con nosotros</h4>
                </div>
            ) : (
                <>
                    <Link className="boton" to="/entrenamientos" data-cy="link-volver">
                        Volver a entrenamientos
                    </Link>

                    <div className="detalle-container">
                        <h2 data-cy="detalle-titulo">{entrenamiento.titulo}</h2>
                        <p data-cy="detalle-duracion">Duración: {entrenamiento.duracion} minutos</p>
                        <p data-cy="detalle-categoria">Categoría: {entrenamiento.categoria}</p>

                        <h3>Ejercicios</h3>

                        {entrenamiento.ejercicios.map((ejercicio, index) => (
                            <div key={index}>
                                <h4 data-cy="detalle-nombre">{ejercicio.nombre}</h4>
                                <p data-cy="detalle-repeticiones">Repeticiones: {ejercicio.repeticiones}</p>
                                <p data-cy="detalle-calorias">Calorías quemadas: {ejercicio.calorias}</p>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    )
}

export default DetalleEntrenamiento