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
    interval: 500,
    ...opts,
  });
}

describe('Game init', () => {
  beforeEach(() => { document.body.innerHTML = ''; });

  test('создаёт один <img.goblin> и вставляет в одну из ячеек', () => {
    mountBoard();
    const game = makeGame({ rng: () => 0.25 }); // 0.25*16 = 4
    game.init();

    const imgs = document.querySelectorAll('img.goblin');
    expect(imgs).toHaveLength(1);

    const cells = document.querySelectorAll('.cell');
    expect(imgs[0].parentElement).toBe(cells[4]);
  });

  test('кидает ошибку, если board не найден', () => {
    const game = makeGame();
    expect(() => game.init()).toThrow(/Board not found/i);
  });
});