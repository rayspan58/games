// @ts-nocheck
//document.onselectstart = function() { return false; };
var cols = 3, rows = 3, tiles = [], moves = 0, solvedFlag = false;

function getVal(arr, i) { return arr.slice(i, i + 1).pop(); }
function setVal(arr, i, v) { arr.splice(i, 1, v); }

function newGame() {
const selectEl = document.querySelector("select");
  if (selectEl && selectEl.value) {
  	if(selectEl == "Easy")var mode = "3x3".split('x');
    else if(selectEl == "Medium")var mode = "3x4".split('x');
    else if(selectEl == "Easy")var mode = "4x4".split('x');
  } else var mode = "3x3".split('x');
  cols = parseInt(mode.shift(), 10);
  rows = parseInt(mode.shift(), 10);
  moves = 0;
  solvedFlag = false;

  document.getElementById('message').textContent = '';
  document.getElementById('message').style.display = 'none';

  var total = cols * rows;
  tiles = [];
  for (var i = 1; i < total; i++) tiles.push(i);
  tiles.push(0); // 0 = leeg vakje

  // Hussel via geldige zetten zodat de puzzel 100% oplosbaar is
  var lastEmpty = -1;
  var steps = total * 25;
  for (var s = 0; s < steps; s++) {
    var emptyIdx = tiles.indexOf(0);
    var neighbors = getNeighbors(emptyIdx).filter(function(n) { return n !== lastEmpty; });
    var pick = getVal(neighbors, Math.floor(Math.random() * neighbors.length));
    swap(emptyIdx, pick);
    lastEmpty = emptyIdx;
  }

  render();
}
(function(){document.querySelector('select').addEventListener('change', newGame);});
function getNeighbors(idx) {
  var r = Math.floor(idx / cols), c = idx % cols, list = [];
  if (r > 0) list.push(idx - cols);
  if (r < rows - 1) list.push(idx + cols);
  if (c > 0) list.push(idx - 1);
  if (c < cols - 1) list.push(idx + 1);
  return list;
}

function swap(a, b) {
  var tmp = getVal(tiles, a);
  setVal(tiles, a, getVal(tiles, b));
  setVal(tiles, b, tmp);
}

function render() {
  var g = document.getElementById('grid');
  g.innerHTML = '';

  // Schaal het bord schermvullend op telefoon en tablet
  var maxW = Math.min(window.innerWidth * 0.88, 520);
  var maxH = window.innerHeight - 140;
  var tilePx = Math.floor(Math.min(maxW / cols, maxH / rows));

  g.style.gridTemplateColumns = 'repeat(' + cols + ', ' + tilePx + 'px)';
  g.style.gridTemplateRows = 'repeat(' + rows + ', ' + tilePx + 'px)';

  for (var i = 0; i < tiles.length; i++) {
    (function(idx) {
      var val = getVal(tiles, idx);
      var el = document.createElement('div');
      if (val === 0) {
        el.className = 'tile empty';
      } else {
        el.className = val === idx + 1 ? 'tile correct' : 'tile';
        el.textContent = val;
        el.onclick = function() { handleTap(idx); };
      }
      g.appendChild(el);
    })(i);
  }
}

function handleTap(idx) {
  if (solvedFlag) return;
  var emptyIdx = tiles.indexOf(0);
  var r1 = Math.floor(idx / cols), c1 = idx % cols;
  var r2 = Math.floor(emptyIdx / cols), c2 = emptyIdx % cols;

  // Schuif 1 of meerdere tegels tegelijk als ze op dezelfde rij of kolom staan
  if (r1 === r2 && c1 !== c2) {
    var step = c1 < c2 ? -1 : 1;
    for (var c = c2; c !== c1; c += step) swap(r1 * cols + c, r1 * cols + c + step);
    moves++;
  } else if (c1 === c2 && r1 !== r2) {
    var step = r1 < r2 ? -1 : 1;
    for (var r = r2; r !== r1; r += step) swap(r * cols + c1, (r + step) * cols + c1);
    moves++;
  } else {
    return;
  }

  render();
  checkSolved();
}

function checkSolved() {
  for (var i = 0; i < tiles.length - 1; i++) {
    if (getVal(tiles, i) !== i + 1) return;
  }
  solvedFlag = true;
  var ojoos = ['Whoohoo', 'Wonderful', 'Spectacular', 'Marvelous', 'Outstanding', 'Remarkable', 'Shazam', 'Impressive', 'Great', 'Well done', 'Fabulous', 'Clever', 'Dazzling', 'Fantastic', 'Excellent', 'Nice', 'Super', 'Awesome', 'Ojoo', 'Brilliant', 'Splendid', 'Exceptional', 'Magnificent', 'Yay'];
  var ran = Math.floor(Math.random() * 24);
  var msg = document.getElementById('message');
  msg.style.color = 'goldenrod';
  msg.textContent = '👍 ' + ojoos[ran] + '! Solved in ' + moves + ' moves!';
  msg.style.display = "block";
}

window.onresize = render;
newGame();