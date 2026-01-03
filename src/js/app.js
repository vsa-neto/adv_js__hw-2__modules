console.log('app worked');

import Game, { GameSavingData, readGameSaving, writeGameSaving } from './game.js';

const game = new Game();
game.start();