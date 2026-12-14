describe('pagina de entrenamientos', () => {
    const entrenamientos = '[data-cy="entrenamientos-cy"]'
    const titulo = '[data-cy="entrenamiento-titulo"]'
    const duracion = '[data-cy="entrenamiento-duracion"]'
    const categoria = '[data-cy="entrenamiento-categoria"]'
    const enlaceDetalle = '[data-cy="link-detalle"]'
    const tituloDetalle = '[data-cy="detalle-titulo"]'

    it('los entrenamientos se muestran correctamente', () => {
        cy.visit('/#/entrenamientos')

        cy.get(entrenamientos).should('have.length', 3)
        cy.contains(titulo, /^Entrenamiento: Cardio intenso$/).should('be.visible')
        cy.contains(duracion, /^Duracion: 30$/).should('be.visible')
        cy.contains(categoria, /^Categoria: cardio$/).should('be.visible')
    })

    it('acceder los detalles del entrenamiento', () => {
        cy.visit('/#/entrenamientos')

        cy.contains(enlaceDetalle, /^Ver detalles$/).click()

        cy.location('hash').should('eq', '#/entrenamientos/1')
        cy.get(tituloDetalle)
            .should('be.visible')
            .and('include.text', 'Cardio intenso')
    })
})