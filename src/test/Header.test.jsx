import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Header from "../components/Header";
import userEvent from "@testing-library/user-event";
import Entrenamientos from "../components/pages/Entrenamientos";

test('el header se renderiza correctamente', async () => {
    render(
        <MemoryRouter >
            <Header />
        </MemoryRouter>
    )

    expect(await screen.findByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Entrenamientos')).toBeInTheDocument
})

test('el boton entrenamientos lo direcciona a la pagina entrenamientos', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter >
            <Header />
            <Routes>
                <Route path="/entrenamientos" element={<Entrenamientos />} />
            </Routes>
        </MemoryRouter>
    )

    const enlace = screen.getByRole('link', { name: 'Entrenamientos' })

    await user.click(enlace)

    expect(screen.getByText('ENTRENAMIENTOS')).toBeInTheDocument()
})