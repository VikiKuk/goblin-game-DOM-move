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

// генератор значений для rng
function seqRng(values) {
  let i = 0;
  return () => values[i++] ?? values[values.length - 1];
}

describe('Game move logic (алгоритм со сдвигом)', () => {
  beforeEach(() => { document.body.innerHTML = ''; });

  test('последующий ход даёт другой индекс: (current + shift) % max', () => {
    mountBoard();

    const max = 16;

    // 1) хотим, чтобы первый индекс 3: (3 + 0.5) / 16
    const rngForFirst = (3 + 0.5) / max; // ~0.21875

    // 2) хотим, чтобы следующий индекс стал 10,(current=3) -> нужен shift = 7  
    const rngForShift = 0.45;

    const rng = seqRng([rngForFirst, rngForShift]);
    const game = makeGame({ rng });

    game.init();
    expect(game.currentIndex).toBe(3); // первый равномерный выбор

    game._moveGoblin(); // ход со сдвигом
    expect(game.currentIndex).toBe(10);
  });
});