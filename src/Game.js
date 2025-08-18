export default class Game {
  constructor({
    rows = 4,
    cols = 4,
    imgSrc,
    interval = 1000,
    rng = Math.random, 
    mount = document.body,  // куда мониторовать поле
  } = {}) 
  
  {
    this.rows = rows;
    this.cols = cols;
    this.imgSrc = imgSrc;
    this.intervalMs = interval;
    this.rng = rng;
    this.mount = mount      //DOM-элемент, в котором искать доску boardSelector

    this.boardEl = null;    //ссылка на найденный элемент доски в DOM
    this.cells = [];        //на ячейку
    this.goblinEl = null;   //на гоблина
    this.currentIndex = -1; //номер текущей ячейки, в которой сидит гоблин. -1 пока не сидит
    this.timer = null;      //идентификатор интервала (setInterval), двигающий гоблина
  }

  //создание доски
   init() {
    const board = document.createElement('div'); // контейнер для поля
    board.className = 'board';
    this.mount.appendChild(board);
    this.boardEl = board;

    const frag = document.createDocumentFragment(); // создание ячеек через DocumentFragment (без перерисовок DOM)
    for (let i = 0; i < this.rows * this.cols; i += 1) {
      const c = document.createElement('div');
      c.className = 'cell';
      frag.appendChild(c);
      this.cells.push(c);
    }
    board.appendChild(frag);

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