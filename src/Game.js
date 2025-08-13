export default class Game {
  constructor({
    boardSelector = '#board',
    cellSelector = '.cell',
    imgSrc,
    interval = 1000,
    rng = Math.random, 
    mount = document,  // корень для querySelector
  } = {}) 
  
  {
    this.boardSelector = boardSelector;
    this.cellSelector = cellSelector;
    this.imgSrc = imgSrc;
    this.intervalMs = interval;
    this.rng = rng;
    this.mount = mount;     //DOM-элемент, в котором искать доску boardSelector

    this.boardEl = null;    //ссылка на найденный элемент доски в DOM
    this.cells = [];        //на ячейку
    this.goblinEl = null;   //на гоблина
    this.currentIndex = -1; //номер текущей ячейки, в которой сидит гоблин. -1 пока не сидит
    this.timer = null;      //идентификатор интервала (setInterval), двигающий гоблина
  }

  //создание доски
  init() {
    const board = this.mount.querySelector(this.boardSelector);    // поиск полей из HTML
    if (!board) {
      throw new Error(`Board not found by selector: ${this.boardSelector}`);
    }
    const cells = Array.from(board.querySelectorAll(this.cellSelector));

    this.boardEl = board;
    this.cells = cells;

    // создание гоблина
    const img = document.createElement('img');
    img.className = 'goblin';
    img.src = this.imgSrc;
    this.goblinEl = img;

    // первичное появление
    this._moveGoblin();
  }

  //перемещение гоблина
  _moveGoblin() {
    const idx = this._nextIndex();
    this.cells[idx].appendChild(this.goblinEl); // замена родителя
    this.currentIndex = idx;
  }

  //расчет движения
  _nextIndex() {
    const max = this.cells.length;
    if (max <= 1) return 0;

    // первый выбор — равномерно из всех клеток
    if (this.currentIndex < 0) {
      return Math.floor(this.rng() * max);
    }

    // последующие сдвиги
    const shift = Math.floor(this.rng() * (max - 1)) + 1; 
    return (this.currentIndex + shift) % max;
  }

  start() {
    if (!this.boardEl) this.init();
    if (this.timer) return;
    this.timer = setInterval(() => this._moveGoblin(), this.intervalMs);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
} 