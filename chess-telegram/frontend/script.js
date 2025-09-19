var board = null;
var game = new Chess();

function onDragStart (source, piece) {
  if (game.game_over()) return false;
  if (piece.search(/^b/) !== -1) return false; // user main putih
}

function makeRandomMove () {
  var moves = game.moves();
  if (moves.length === 0) return;
  var move = moves[Math.floor(Math.random() * moves.length)];
  game.move(move);
  board.position(game.fen());
  updateStatus();
}

function onDrop (source, target) {
  var move = game.move({
    from: source,
    to: target,
    promotion: 'q'
  });
  if (move === null) return 'snapback';
  updateStatus();
  window.setTimeout(makeRandomMove, 400);
}

function onSnapEnd () {
  board.position(game.fen());
}

function updateStatus () {
  var status = '';
  var moveColor = game.turn() === 'b' ? 'Hitam' : 'Putih';

  if (game.in_checkmate()) {
    status = 'Game Over, ' + moveColor + ' kena Skakmat!';
  } else if (game.in_draw()) {
    status = 'Permainan Seri!';
  } else {
    status = moveColor + ' jalan sekarang';
    if (game.in_check()) status += ' (Skak!)';
  }

  document.getElementById('status').innerHTML = status;
  document.getElementById('fen').innerHTML = "FEN: " + game.fen();
  document.getElementById('pgn').innerHTML = "PGN: " + game.pgn();
}

var config = {
  draggable: true,
  position: 'start',
  onDragStart: onDragStart,
  onDrop: onDrop,
  onSnapEnd: onSnapEnd
};
board = Chessboard('board', config);
updateStatus();
