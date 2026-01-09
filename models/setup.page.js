const { expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');

class SetupPage { 
    constructor(page) { 
        this.page = page;

        // title
        this.title = page.locator('#title');

        // players
        this.playersLabel = page.getByRole('heading', { name: 'players' });
        this.playersField = page.locator('.playerName').nth(-1);
        this.addPlayerButton = page.locator('#addPlayerButton');
        this.allPlayers = page.locator('.playerName');

        // rounds
        this.roundsLabel = page.getByRole('heading', { name: 'rounds'});
        this.rounds10Select = page.getByRole('button', { name: '10'});
        this.rounds15Select = page.getByRole('button', { name: '15'});
        this.rounds20Select = page.getByRole('button', { name: '20'});

        // start game
        this.startGameButton = page.locator('#start-game');

    }

    async navigate() {
        await this.page.goto(process.env.APP_URL);
    }

    async startGame() {
        await this.startGameButton.click();
    }
}

module.exports = { SetupPage };