describe('pagina de inicio', () => {
    const Inicio = '[data-cy="inicio"]'
    const inicioTitulo = '[data-cy="inicio-titulo"]'
    const enlaceExplorar = '[data-cy="link-entrenamientos"]'
    const entrenamientos = '[data-cy="entrenamientos-cy"]'
    const titulo = '[data-cy="entrenamiento-titulo"]'

    it('la pagina inicio se muestra correctamente', () => {
        cy.visit('/#')

        cy.get(Inicio)
        .should('be.visible')
        .and('include.text', 'INICIO')
        cy.contains(inicioTitulo, 'Bienvenido a Fitness')
    })

    it('acceder a los entrenamientos', () => {
        cy.visit('/#')

        cy.contains(enlaceExplorar, /^Explorar entrenamientos$/).click()

        cy.location('hash').should('eq', '#/entrenamientos')
        cy.get(entrenamientos).should('have.length', 3)
        cy.contains(titulo, /^Entrenamiento: Cardio intenso$/).should('be.visible')
    })
})