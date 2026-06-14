describe('Editor Wizard', () => {
  it('Completes 3-step wizard', () => {
    cy.visit('/editor/test-id')
    // Step 1
    cy.get('input[placeholder*="Nama Pasangan"]').type('Dira & Raka')
    cy.contains('Lanjut').click()
    // Step 2
    cy.get('input[type="date"]').type('2026-12-12')
    cy.get('input[placeholder*="Lokasi"]').type('Gedung Kartika')
    cy.contains('Lanjut').click()
    // Step 3
    cy.contains('Simpan Undangan').should('be.visible')
  })
})