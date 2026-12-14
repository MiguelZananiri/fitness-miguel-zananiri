import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import DetalleEntrenamiento from "../../components/pages/DetalleEntrenamiento";


test('el detalle del entrenamiento se renderiza correctamente', async () => {
    const entrenamientos = [
        {
            id: 1,
            titulo: "Cardio intenso",
            duracion: 30,
            categoria: "cardio",
            ejercicios: [
                {
                    nombre: "Saltos de tijera",
                    repeticiones: 30,
                    calorias: 15
                },
                {
                    nombre: "Rodillas al pecho",
                    repeticiones: 20,
                    calorias: 25
                }
            ]
        }
    ]

    render(
        <MemoryRouter initialEntries={['/entrenamientos/1']}>
            <Routes>
                <Route
                    path="/entrenamientos/:id"
                    element={<DetalleEntrenamiento entrenamientos={entrenamientos} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Cardio intenso')).toBeInTheDocument()
    expect(await screen.findByText('Duración: 30 minutos')).toBeInTheDocument()
    expect(await screen.findByText('Categoría: cardio')).toBeInTheDocument()
    expect(await screen.findByText('Ejercicios')).toBeInTheDocument()
    expect(await screen.findByText('Saltos de tijera')).toBeInTheDocument()
    expect(await screen.findByText('Repeticiones: 30')).toBeInTheDocument()
    expect(await screen.findByText('Calorías quemadas: 15')).toBeInTheDocument()
    expect(await screen.findByText('Rodillas al pecho')).toBeInTheDocument()
    expect(await screen.findByText('Repeticiones: 20')).toBeInTheDocument()
    expect(await screen.findByText('Calorías quemadas: 25')).toBeInTheDocument()
})

test('muestra un mensaje cuando no se encuentra el entrenamiento', async () => {

    render(
        <MemoryRouter initialEntries={['/entrenamientos/99']}>
            <Routes>
                <Route
                    path="/entrenamientos/:id"
                    element={<DetalleEntrenamiento entrenamientos={[]} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('No se encontro el entrenamiento')).toBeInTheDocument()
})