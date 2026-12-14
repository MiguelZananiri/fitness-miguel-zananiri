import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { expect, test } from "vitest";
import { server } from "../setup";
import { http, HttpResponse } from "msw";
import { base } from "../../mocks/handlers";
import userEvent from "@testing-library/user-event";
import Entrenamientos from '../../components/pages/Entrenamientos'

test('los entrenamientos se renrerizan correctamente', async () => {

    render(
        <MemoryRouter>
            <Entrenamientos />
        </MemoryRouter>
    )

    expect(await screen.findByText('Entrenamiento: Cardio intenso')).toBeInTheDocument()
    expect(screen.getByText('Duracion: 30')).toBeInTheDocument()
    expect(screen.getByText('Categoria: cardio')).toBeInTheDocument()

})

test('muestra un mensaje cuando no hay entrenamientos', async () => {
    server.use(
        http.get(`${base}api/entrenamiento`, () => {
            return HttpResponse.json([])
        })
    )

    render(
        <MemoryRouter>
            <Entrenamientos />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('No hay entrenamientos disponibles.')
    ).toBeInTheDocument()
})

test('muestra un mensaje cuando los datos no se han cargado', async () => {
    server.use(
        http.get(`${base}api/entrenamiento`, () => {
            return new HttpResponse(null, { status: 500 })
        })
    )

    render(
        <MemoryRouter>
            <Entrenamientos />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('Los datos no se han cargado')
    ).toBeInTheDocument()
})

test('el boton ver detalles lo direcciona a la pagina detalle entrenamiento', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter initialEntries={['/entrenamientos']}>
            <Routes>
                <Route path="/entrenamientos" element={<Entrenamientos />} />
                <Route path="/entrenamientos/:id" element={<h1>DETALLE ENTRENAMIENTO</h1>} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Entrenamiento: Cardio intenso')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Ver detalles'})

    await user.click(enlaces[0])

    expect(screen.getByText('DETALLE ENTRENAMIENTO')).toBeInTheDocument()
})