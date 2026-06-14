describe('Editor Wizard', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Membuat undangan dari landing page', () => {
    // Klik tombol Buat Undangan
    cy.contains('Buat Undangan').click()
    
    // Seharusnya redirect ke editor
    cy.url().should('include', '/editor/')
    
    // Step 1: Isi nama dan generate AI
    cy.get('input[placeholder*="Nama Pasangan"]').type('Dira & Raka')
    cy.contains('Generate dengan AI').click()
    cy.wait(2000) // tunggu respons AI
    cy.get('textarea').should('not.be.empty')
    
    // Lanjut ke step 2
    cy.contains('Lanjut').click()
    
    // Step 2: Isi detail
    cy.get('input[type="date"]').type('2026-12-12')
    cy.get('input[placeholder*="Lokasi"]').type('Gedung Kartika, Jakarta')
    cy.get('input[type="time"]').type('10:00')
    cy.contains('Lanjut').click()
    
    // Step 3: Upload foto
    cy.get('input[type="file"]').selectFile('cypress/fixtures/sample-photo.jpg', { force: true })
    cy.contains('Simpan Undangan').should('be.visible')
  })
})