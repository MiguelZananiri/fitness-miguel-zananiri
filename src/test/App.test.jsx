import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import App from '../App'
import userEvent from "@testing-library/user-event";

describe('pruebas de app', async () => {

    test('la pagina inicio se renderiza correctamente', async () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        )

        expect(await screen.findByText("INICIO")).toBeInTheDocument()
        expect(screen.getByText("Bienvenido a Fitness")).toBeInTheDocument()
    })

    test('la pagina entrenamientos se renderiza correctamente', async () => {
        render(
            <MemoryRouter initialEntries={['/entrenamientos']}>
                <App />
            </MemoryRouter>
        )

        expect(await screen.findByText("ENTRENAMIENTOS"))
        expect(screen.getByText("Entrenamiento: Cardio intenso")).toBeInTheDocument()
    })

    test('la pagina entrenamientos se renderiza correctamente', async () => {
        render(
            <MemoryRouter initialEntries={['/entrenamientos/1']}>
                <App />
            </MemoryRouter>
        )

        expect(await screen.findByText("DETALLE ENTRENAMIENTO"))
        expect(screen.getByText("Cardio intenso")).toBeInTheDocument()
    })

    test('permite navegar desde entrenamientos hasta su detalle', async () => {
        const user = userEvent.setup()

        render(
            <MemoryRouter initialEntries={['/entrenamientos']}>
                <App />
            </MemoryRouter>
        )

        const enlaces = await screen.findAllByRole('link', {
            name: /ver detalles/i
        })

        await user.click(enlaces[0])

        expect(
            await screen.findByText('DETALLE ENTRENAMIENTO')
        ).toBeInTheDocument()
    })
})