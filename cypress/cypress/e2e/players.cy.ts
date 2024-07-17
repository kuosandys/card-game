describe('Players Page', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.injectAxe();
  });

  it('displays a list of players', () => {
    cy.contains('h2#player-list-title', 'Players').should('be.visible');
    cy.get('ul[aria-labelledby="player-list-title"]').should(
      'have.length.at.least',
      1
    );
    cy.checkA11y();
  });

  it('can sort players', () => {
    cy.contains('h2#player-list-title', 'Players').should('be.visible');

    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').should('have.length', 3);
      cy.get('li').first().should('contain', 'Baymax');
      cy.get('li').eq(1).should('contain', 'Capybara');
      cy.get('li').last().should('contain', 'Aardvark');
    });

    // sort ascending
    cy.contains('button', 'Sort Ascending').click();
    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').should('have.length', 3);
      cy.get('li').first().should('contain', 'Aardvark');
      cy.get('li').eq(1).should('contain', 'Baymax');
      cy.get('li').last().should('contain', 'Capybara');
    });

    // sort descending
    cy.contains('button', 'Sort Descending').click();
    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').should('have.length', 3);
      cy.get('li').first().should('contain', 'Capybara');
      cy.get('li').eq(1).should('contain', 'Baymax');
      cy.get('li').last().should('contain', 'Aardvark');
    });

    // rset sort
    cy.contains('button', 'Reset').click();
    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').should('have.length', 3);
      cy.get('li').first().should('contain', 'Baymax');
      cy.get('li').eq(1).should('contain', 'Capybara');
      cy.get('li').last().should('contain', 'Aardvark');
    });
  });

  it('handles errors when fetching players', () => {
    cy.intercept('POST', '**/query', (req) => {
      if (req.body.operationName === 'GetPlayers') {
        req.reply({
          statusCode: 500,
        });
      }
    }).as('getPlayersError');

    cy.visit('/');
    cy.wait('@getPlayersError');
    cy.contains('Unable to load players, please try again later.').should(
      'be.visible'
    );
  });

  it('can submit players', () => {
    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').first().click();
    });

    cy.get('form[aria-label="Player Details"]').within(() => {
      cy.contains('button', 'Submit').click();
    });
    cy.contains('Submitted').should('be.visible');
    cy.checkA11y();
  });

  it('handles submission errors', () => {
    cy.intercept('POST', '**/query', (req) => {
      if (req.body.operationName === 'SubmitPlayer') {
        req.reply({
          statusCode: 500,
        });
      }
    }).as('submitPlayerError');

    cy.get('ul[aria-labelledby="player-list-title"]').within(() => {
      cy.get('li').first().click();
    });

    cy.get('form[aria-label="Player Details"]').within(() => {
      cy.contains('button', 'Submit').click();
      cy.contains('Unable to submit player, please try again later.').should(
        'be.visible'
      );
    });
  });
});
