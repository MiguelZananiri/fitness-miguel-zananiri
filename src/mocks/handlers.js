import { http, HttpResponse } from 'msw';
import { graphql } from 'msw/graphql';

export const base = import.meta.env.BASE_URL

const apiGraphQL = graphql.link(`${base}graphql`)

const data = {
    "entrenamientos": [
        {
            "id": 1,
            "titulo": "Cardio intenso",
            "duracion": 30,
            "categoria": "cardio",
            "ejercicios": [
                {
                    "nombre": "Saltos de tijera",
                    "repeticiones": 30,
                    "calorias": 15
                },
                {
                    "nombre": "Rodillas al pecho",
                    "repeticiones": 20,
                    "calorias": 25
                }
            ]
        },
        {
            "id": 2,
            "titulo": "Fuerza de brazos",
            "duracion": 40,
            "categoria": "fuerza",
            "ejercicios": [
                {
                    "nombre": "Flexiones de brazos",
                    "repeticiones": 15,
                    "calorias": 30
                },
                {
                    "nombre": "Curl de biceps",
                    "repeticiones": 12,
                    "calorias": 20
                }
            ]
        },
        {
            "id": 3,
            "titulo": "Piernas y gluteos",
            "duracion": 45,
            "categoria": "fuerza",
            "ejercicios": [
                {
                    "nombre": "Sentadillas",
                    "repeticiones": 20,
                    "calorias": 35
                },
                {
                    "nombre": "Zancadas",
                    "repeticiones": 15,
                    "calorias": 30
                }
            ]
        }
    ]
};



export const handlers = [
    http.get(`${base}api/entrenamiento`, () => {
        return HttpResponse.json(data.entrenamientos)
    }),

    apiGraphQL.query('obtenerEntrenamiento', ({ variables }) => {
        const entrenamiento = data.entrenamientos.find(
            (item) => item.id === Number(variables.id)
        )

        return HttpResponse.json({
            data: {
                obtenerEntrenamiento: entrenamiento ?? null
            }
        })
    })
]