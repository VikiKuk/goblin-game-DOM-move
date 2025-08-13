import './style.css';
import goblinImg from './goblin.png';
import Game from './Game.js';

const game = new Game({
  imgSrc: goblinImg,
  interval: 1000,
  boardSelector: '#board',
});
game.start();

export default game;