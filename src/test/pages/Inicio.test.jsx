import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Inicio from "../../components/pages/Inicio";
import Entrenamientos from "../../components/pages/Entrenamientos";
import userEvent from "@testing-library/user-event";

test('la pagina de inicio se renderiza correctamente', async () => {
    render(
        <MemoryRouter >
            <Inicio />
        </MemoryRouter>
    )

    expect(await screen.findByText('Bienvenido a Fitness')).toBeInTheDocument()
})

test('el boton explorar entrenamientos lo direcciona a la pagina entrenamientos', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter >
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/entrenamientos" element={<Entrenamientos />} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Bienvenido a Fitness')).toBeInTheDocument()

    const enlace = screen.getByRole('link', { name: 'Explorar entrenamientos' })

    await user.click(enlace)

    expect(screen.getByText('ENTRENAMIENTOS')).toBeInTheDocument()
})