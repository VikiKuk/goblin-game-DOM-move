/**
 * @jest-environment jsdom
 */
import Game from '../src/Game.js';

describe('Game init (динамическая доска)', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  test('init создаёт .board с 16 .cell и ОДИН <img.goblin>, вставленный в ячейку', () => {
    // отдельный mount, чтобы не мешать другим тестам
    const mount = document.createElement('div');
    document.body.appendChild(mount);

    // фиксируем RNG, чтобы первый индекс был предсказуемым
    const game = new Game({
      mount,
      imgSrc: 'goblin.png',
      rows: 4,
      cols: 4,
      rng: () => 0.2, // 0.2 * 16 => индекс 3 (для первого появления)
    });

    game.init();

    // доска создана в mount
    const board = mount.querySelector('.board');
    expect(board).not.toBeNull();

    // 16 ячеек
    const cells = board.querySelectorAll('.cell');
    expect(cells.length).toBe(16);

    // ровно один гоблин
    const imgs = board.querySelectorAll('img.goblin');
    expect(imgs.length).toBe(1);

    // гоблин реально находится в одной из ячеек
    const img = imgs[0];
    expect(Array.from(cells)).toContain(img.parentElement);
  });

  test('init НЕ кидает ошибку, даже если доски нет — он сам её создаёт', () => {
    const mount = document.createElement('div');
    document.body.appendChild(mount);

    const game = new Game({ mount, imgSrc: 'goblin.png' });
    expect(() => game.init()).not.toThrow();

    expect(mount.querySelector('.board')).not.toBeNull();
  });
});