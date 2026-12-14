describe('pagina de detalle entrenamiento', () => {
    const detalleTitulo = '[data-cy="detalle-titulo"]'
    const detalleDuracion = '[data-cy="detalle-duracion"]'
    const detalleCategoria = '[data-cy="detalle-categoria"]'
    const detalleNombre = '[data-cy="detalle-nombre"]'
    const detalleRepeticiones = '[data-cy="detalle-repeticiones"]'
    const detalleCalorias = '[data-cy="detalle-calorias"]'
    const enlaceVolver = '[data-cy="link-volver"]'
    const entrenamientos = '[data-cy="entrenamientos-cy"]'
    const titulo = '[data-cy="entrenamiento-titulo"]'
    

    it('el detalle del entrenamiento se muestran correctamente', () => {
        cy.visit('#/entrenamientos/1')

        cy.get(detalleTitulo)
        .should('be.visible')
        .and('include.text', 'Cardio intenso')
        cy.contains(detalleDuracion, 'Duración: 30 minutos')
        cy.contains(detalleCategoria, 'Categoría: cardio')
        cy.contains(detalleNombre, 'Saltos de tijera')
        cy.contains(detalleRepeticiones, 'Repeticiones: 30')
        cy.contains(detalleCalorias, 'Calorías quemadas: 15')
    })

    it('el boton volver accede a la pagina de entrenamientos', () => {
        cy.visit('#/entrenamientos/1')

        cy.contains(enlaceVolver, /^Volver a entrenamientos$/).click()

        cy.location('hash').should('eq', '#/entrenamientos')
        cy.get(entrenamientos).should('have.length', 3)
        cy.contains(titulo, /^Entrenamiento: Cardio intenso$/).should('be.visible')
    })
})