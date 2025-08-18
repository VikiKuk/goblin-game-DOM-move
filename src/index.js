import './style.css';
import Game from './Game.js';
import goblinImg from './goblin.png';

const root = document.querySelector('#game-root') || document.body;
const game = new Game({ mount: root, rows: 4, cols: 4, imgSrc: goblinImg });
game.start();