/**
 * @jest-environment jsdom
 */
import Game from '../src/Game.js';

function mountBoard(cells = 16) {
  document.body.innerHTML = `
    <div id="board" class="board">
      ${'<div class="cell"></div>'.repeat(cells)}
    </div>
  `;
}

function makeGame(opts = {}) {
  return new Game({
    boardSelector: '#board',
    imgSrc: 'goblin.png',
    interval: 200,
    ...opts,
  });
}

describe('Game timers', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    jest.useFakeTimers();
  });
  afterEach(() => jest.useRealTimers());

  test('start запускает интервал, stop останавливает', () => {
  mountBoard();

  // хотим: сначала индекс 0, затем сдвиг на 4 -> индекс 4.
  const values = [0.0, 0.22]; // 0.22 даёт shift=4
  let p = 0;
  const rng = () => values[p++ < values.length ? p - 1 : values.length - 1];

  const game = new Game({ boardSelector: '#board', imgSrc: 'goblin.png', rng, interval: 200 });
  const spy = jest.spyOn(game, '_moveGoblin');

  game.start(); // init внутри: 1 вызов move
  expect(spy).toHaveBeenCalledTimes(1);
  expect(game.currentIndex).toBe(0); // первый индекс

  jest.advanceTimersByTime(200); // 2-й вызов move: применится shift=4
  expect(spy).toHaveBeenCalledTimes(2);
  expect(game.currentIndex).toBe(4);

  game.stop();
  jest.advanceTimersByTime(1000);
  expect(spy).toHaveBeenCalledTimes(2); // не растёт
  });
});