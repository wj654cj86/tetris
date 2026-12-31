let hall = 80;
let h = 20;
let w = 10;
let boardarr = [];
let sl = 40;
let holdarr = [];
let nextarr = [];
let slmin = 35;
let nextlen = 5;
let color = {
	mino: [
		'#000',
		'#0ff',
		'#ff0',
		'#f0f',
		'#00f',
		'#f70',
		'#f00',
		'#0f0',
		'#111',
		'#444',
		'#777'
	],
	sent: [
		'#fff',
		'#0f0',
		'#00f',
		'#ff0',
		'#0ff',
	]
};
let minodata = [
	{
		name: 'X', ofs: 0, srs: 0, bonus: -1, md: [[
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		]]
	}, {
		name: 'I', ofs: -1, srs: 4, bonus: 0, md: [[
			[0, 0, 0, 0],
			[1, 1, 1, 1],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 1, 0],
			[0, 0, 1, 0],
			[0, 0, 1, 0],
			[0, 0, 1, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[1, 1, 1, 1],
			[0, 0, 0, 0]
		], [
			[0, 1, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0]
		]]
	}, {
		name: 'O', ofs: 0, srs: 4, bonus: -1, md: [[
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 1, 0],
			[0, 0, 0, 0]
		]]
	}, {
		name: 'T', ofs: 0, srs: 3, bonus: 1, md: [[
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[1, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[1, 1, 1, 0],
			[0, 1, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[1, 1, 0, 0],
			[0, 1, 0, 0]
		]]
	}, {
		name: 'J', ofs: 0, srs: 3, bonus: 0, md: [[
			[0, 0, 0, 0],
			[1, 0, 0, 0],
			[1, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[1, 1, 1, 0],
			[0, 0, 1, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0],
			[1, 1, 0, 0]
		]]
	}, {
		name: 'L', ofs: 0, srs: 3, bonus: 0, md: [[
			[0, 0, 0, 0],
			[0, 0, 1, 0],
			[1, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 1, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[1, 1, 1, 0],
			[1, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[1, 1, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 0, 0]
		]]
	}, {
		name: 'Z', ofs: 0, srs: 3, bonus: 0, md: [[
			[0, 0, 0, 0],
			[1, 1, 0, 0],
			[0, 1, 1, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 1, 0],
			[0, 1, 1, 0],
			[0, 1, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[1, 1, 0, 0],
			[0, 1, 1, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[1, 1, 0, 0],
			[1, 0, 0, 0]
		]]
	}, {
		name: 'S', ofs: 0, srs: 3, bonus: 0, md: [[
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[1, 1, 0, 0],
			[0, 0, 0, 0]
		], [
			[0, 0, 0, 0],
			[0, 1, 0, 0],
			[0, 1, 1, 0],
			[0, 0, 1, 0]
		], [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 1, 1, 0],
			[1, 1, 0, 0]
		], [
			[0, 0, 0, 0],
			[1, 0, 0, 0],
			[1, 1, 0, 0],
			[0, 1, 0, 0]
		]]
	}
];
for (let i = 0; i <= 7; i++) {
	minodata[i].mr = [];
	for (let j = 0; j < 4; j++) {
		minodata[i].mr[j] = []
		for (let k = 0; k < 4; k++) {
			minodata[i].mr[j][k] = minodata[i].md[j][4 - 1 - k];
		}
	}
}
let bonus = [
	{ open: 0, mino: [1] },
	{ open: 1, mino: [3] },
	{ open: 0, mino: [4, 5] },
	{ open: 0, mino: [6, 7] }
];

let srs = {
	3: {
		0: {
			1: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 }],
			2: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }],
			3: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 }]
		},
		1: {
			0: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
			2: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
			3: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }]
		},
		2: {
			0: [{ x: 0, y: 0 }, { x: 0, y: -1 }, { x: 0, y: -2 }, { x: 0, y: -3 }, { x: 0, y: -4 }],
			1: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 }],
			3: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 }]
		},
		3: {
			0: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 }],
			1: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -2, y: 0 }, { x: -3, y: 0 }, { x: -4, y: 0 }],
			2: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 }]
		}
	},
	4: {
		0: {
			1: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: -2, y: -1 }, { x: 1, y: 2 }],
			2: [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }],
			3: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: 2, y: -1 }, { x: -1, y: 2 }]
		},
		1: {
			0: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: -2 }, { x: 2, y: 1 }],
			2: [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 2 }, { x: 2, y: -1 }],
			3: [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }]
		},
		2: {
			0: [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }],
			1: [{ x: 0, y: 0 }, { x: -2, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 1 }, { x: 1, y: -2 }],
			3: [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 1 }, { x: -1, y: -2 }]
		},
		3: {
			0: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: -2 }, { x: -2, y: 1 }],
			1: [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }],
			2: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: 2 }, { x: -2, y: -1 }]
		}
	}
}

let sentdata = {
	line: [
		{ name: '      ', sent: { normal: { normal: 0, b2b: 0 }, spin: { normal: 0, b2b: 0 } } },
		{ name: 'Single', sent: { normal: { normal: 0, b2b: 0 }, spin: { normal: 2, b2b: 3 } } },
		{ name: 'Double', sent: { normal: { normal: 1, b2b: 0 }, spin: { normal: 4, b2b: 5 } } },
		{ name: 'Triple', sent: { normal: { normal: 2, b2b: 0 }, spin: { normal: 6, b2b: 8 } } },
		{ name: 'Tetris', sent: { normal: { normal: 4, b2b: 5 }, spin: { normal: 10, b2b: 13 } } }
	],
	combo: [0, 0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5]
};

let ghost = { open: 1 };

let keytmp = { ckn: '', obj: null };

function boardreset() {
	for (let i = 0; i < hall; i++) {
		for (let j = 0; j < w; j++) {
			boardarr[i][j].cnt = 0;
			boardarr[i][j].id = 0;
		}
	}
}

Object.defineProperty(Node.prototype, 'opacity', {
	set: function (o) { this.setAttribute('opacity', o); },
	get: function () { return this.getAttribute('opacity'); }
});
Object.defineProperty(Node.prototype, 'color', {
	set: function (color) {
		let use = this.querySelectorAll('use')[1];
		use.setAttribute('fill', color);
		use.setAttribute('stroke', color);
	}
});
Object.defineProperty(Node.prototype, 'str', { set: function (str) { this.querySelector('text').innerHTML = str; } });
Object.defineProperty(Node.prototype, 'display', { set: function (d) { this.style.display = d ? 'block' : 'none'; } });

let time = (() => {
	let num = 0,
		data = 2,
		interval = null;
	let str = () => Math.floor(num / 60).padStart(2, 0) + ':' + (num % 60).padStart(2, 0);
	function initial() {
		num = data * 60;
		timenum.str = str();
	}
	function reset() {
		num = data * 60;
		timenum.str = str();
	}
	function start() {
		if (num != 0) {
			interval = setInterval(() => {
				num--;
				timenum.str = str();
				if (num == 0) {
					stop();
					action.timeup();
				}
			}, 1000);
		}
	}
	function stop() {
		if (interval != null) clearInterval(interval);
	}
	return {
		initial,
		reset,
		start,
		stop,
		get data() { return data; },
		set data(d) { data = d; }
	};
})();
let sent = (() => {
	let num = 0,
		b2b = 0,
		combo = 0,
		interval = null;
	function initial() {
		sentnum.str = num;
	}
	function reset() {
		num = 0;
		b2b = 0;
		combo = 0;
		sentnum.str = num;
		clear();
	}
	function clear() {
		if (interval != null) clearInterval(interval);
		b2bstr.opacity = 0;
		spinstr.opacity = 0;
		linestr.opacity = 0;
		combonum.opacity = 0;
		combostr.opacity = 0;
	}
	function test(id, line, spinbonus) {
		if (line > 0) {
			let s = '',
				_num = 0,
				_id = 0,
				_idstr = '',
				_b2b = 0,
				_b2bstr = '',
				ls = sentdata.line[line];

			if (spinbonus) {
				_idstr = 'spin';
				_id = id;
				s += minodata[id].name + '-Spin ';
			} else {
				_idstr = 'normal';
				_id = 0;
			}
			if (b2b) {
				if (ls.sent[_idstr].b2b) {
					_b2bstr = 'b2b';
					_b2b = 1;
					s = 'Back to Back ' + s;
					b2b = 1;
				} else {
					_b2bstr = 'normal';
					_b2b = 0;
					b2b = 0;
				}
			} else {
				if (ls.sent[_idstr].b2b) {
					_b2bstr = 'normal';
					_b2b = 0;
					b2b = 1;
				} else {
					_b2bstr = 'normal';
					_b2b = 0;
					b2b = 0;
				}
			}
			_num += ls.sent[_idstr][_b2bstr];
			s += ls.name;

			_num += sentdata.combo[combo];
			s += ' ' + combo + ' Combo';

			num += _num;
			sentnum.str = num;
			// console.log('sent:', _num, s);
			if (interval != null)
				clearInterval(interval);
			if (_b2b) {
				b2bstr.opacity = 1;
			} else {
				b2bstr.opacity = 0;
			}
			if (_id == 0) {
				spinstr.opacity = 0;
				linestr.opacity = 0;
				linestr.setAttribute('y', 400);
				linestr.str = sentdata.line[line].name;
				linestr.color = color.sent[line];
				linestr.opacity = 1;
			} else {
				spinstr.opacity = 0;
				spinstr.str = minodata[_id].name + '-spin';
				spinstr.color = color.mino[_id];
				spinstr.opacity = 1;

				linestr.opacity = 0;
				linestr.setAttribute('y', 440);
				linestr.str = sentdata.line[line].name;
				linestr.color = color.mino[_id];
				linestr.opacity = 1;
			}
			if (combo == 0) {
				combonum.opacity = 0;
				combostr.opacity = 0;
			} else {
				combonum.opacity = 0;
				combonum.str = combo;
				combonum.opacity = 1;
				combostr.opacity = 1;
			}
			interval = setInterval(() => clear(), 3000);
			combo++;
		} else {
			combo = 0;
		}
	}
	return {
		initial,
		reset,
		test,
		clear
	}
})();

let mino = (() => {
	let cnt = 1,
		next = [0],
		nextcnt = 0,
		_hold = 0,
		holduse = 0,
		spinbonus = 0,
		id, rotate, x, y, gy;
	function reset() {
		cnt = 1;
		next = [0];
		nextcnt = 0;
		_hold = 0;
		holduse = 0;
		spinbonus = 0;
		for (let i = 0; i < nextlen; i++) { showmin(nextarr[i], 0); }
		showmin(holdarr, 0);
	}
	function nextload() {
		while (nextcnt * 7 - cnt < 14) {
			let arr = [1, 2, 3, 4, 5, 6, 7];
			for (let i = 0; i < 7; i++) {
				let j = Math.floor(Math.random() * 7);
				[arr[i], arr[j]] = [arr[j], arr[i]];
			}
			for (let i = 0; i < 7; i++) { next.push(arr[i]); }
			nextcnt++;
		}
		id = next[cnt++];
		rotate = 0;
		x = 5;
		y = 20;
		for (let i = 0; i < nextlen; i++) { showmin(nextarr[i], next[cnt + i]); }
	}
	function showmin(minarr, id) {
		let md = minodata[id];
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				let _x = j;
				let _y = i;
				let ma = minarr[_y][_x];
				if (md.mr[0][i][j] == 1) {
					ma.id = id;
					ma.mod = 'active';
				} else { ma.id = 0; }
			}
		}
	}
	function show() {
		findghost();
		if (ghost.open) showmino(x, gy, 'ghost');
		showmino(x, y, 'active');
	}
	function clear() {
		showmino(x, y, 'clear');
		if (ghost.open) showmino(x, gy, 'clear');
	}
	function showmino(tx, ty, activename) {
		let md = minodata[id];
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				let _x = tx + j - 2;
				let _y = ty + i - 2 + md.ofs;
				if (md.mr[rotate][i][j] == 1) {
					let ba = boardarr[_y][_x];
					ba.id = id;
					ba.mod = activename;
				}
			}
		}
	}
	function findghost() {
		for (gy = y; gy > -2; gy--) { if (!canmove(0, gy - y)) break; }
		gy++;
	}
	function testgameover() {
		if (!trymove()) {
			y = 21;
			if (!trymove()) action.over();
		}
	}
	function set() {
		let md = minodata[id];
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				let _x = x + j - 2;
				let _y = y + i - 2 + md.ofs;
				if (md.mr[rotate][i][j] == 1) {
					let ba = boardarr[_y][_x];
					ba.id = id;
					ba.mod = 'locked';
					ba.cnt = cnt;
				}
			}
		}
		clearline();
		nextload();
		testgameover();
		spinbonus = 0;
		show();
		holduse = 0;
	}
	function canmove(__x = 0, __y = 0, tr = rotate) {
		let md = minodata[id];
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				let _x = x + __x + j - 2;
				let _y = y + __y + i - 2 + md.ofs;
				if (md.mr[tr][i][j] == 1) {
					if (_x < 0 || _x >= w) return false;
					if (_y < 0 || _y >= hall) return false;
					let ba = boardarr[_y][_x];
					if (ba.mod == 'locked') return false;
				}
			}
		}
		return true;
	}
	function trymove(__x = 0, __y = 0, tr = rotate) {
		if (!canmove(__x, __y, tr)) return false;
		x += __x;
		y += __y;
		rotate = tr;
		return true;
	}
	function spin(r) {
		clear();
		let md = minodata[id];
		let j = rotate;
		let k = j + r;
		if (k < 0) k += 4;
		if (k >= 4) k -= 4;
		let s = srs[md.srs][j][k];
		for (let i = 0; i < 5; i++) {
			if (trymove(s[i].x, s[i].y, k)) {
				spinbonus = md.bonus && !canmove(-1, 0);
				break;
			}
		}
		show();
	}
	function movex(x) {
		clear();
		trymove(x, 0);
		show();
	}
	function movey(y) {
		clear();
		trymove(0, y);
		show();
	}
	function harddrop() {
		clear();
		y = gy;
		set();
	}
	function hold() {
		if (holduse == 1) return;
		holduse = 1;
		clear();
		if (_hold == 0) {
			_hold = id;
			showmin(holdarr, id);
			nextload();
			testgameover();
			show();
		} else {
			[_hold, id] = [id, _hold];
			showmin(holdarr, _hold);
			rotate = 0;
			x = 5;
			y = 20;
			testgameover();
			show();
		}
	}
	function clearline() {
		let linecnt = 0;
		let lineclear = [];
		let linenew = [];
		for (let i = 0; i < hall; i++) {
			lineclear[i] = 1;
			for (let j = 0; j < w; j++) {
				if (boardarr[i][j].mod != 'locked') {
					lineclear[i] = 0;
					break;
				}
			}
			if (lineclear[i] == 1) linecnt++;
		}
		let linecnt2 = 0;
		for (let i = 0; i < hall; i++) {
			while (lineclear[i + linecnt2] !== undefined && lineclear[i + linecnt2] == 1) {
				linecnt2++;
			}
			linenew[i] = i + linecnt2;
		}
		for (let i = 0; i < hall; i++) {
			if (linenew[i] < hall) {
				let k = linenew[i];
				for (let j = 0; j < w; j++) {
					boardarr[i][j].cnt = boardarr[k][j].cnt;
					boardarr[i][j].id = boardarr[k][j].id;
					boardarr[i][j].mod = boardarr[k][j].mod;
				}
			} else {
				for (let j = 0; j < w; j++) {
					boardarr[i][j].cnt = 0;
					boardarr[i][j].id = 0;
				}
			}
		}
		sent.test(id, linecnt, spinbonus);
	}
	return {
		reset,
		nextload,
		show,
		spin,
		movex,
		movey,
		harddrop,
		hold,
	};
})();

let action = {
	play() {
		mainboard.display = false;
		mino.reset();
		mino.nextload();
		mino.show();
		time.start();
		key.start();
		game.mod = 'play';
	},
	over() {
		game.mod = 'pause';
		key.stop();
		gameover.opacity = 1;
		timeup.opacity = 0;
		overboard.display = true;
		time.stop();
		game.mod = 'over';
	},
	timeup() {
		game.mod = 'pause';
		key.stop();
		gameover.opacity = 0;
		timeup.opacity = 1;
		overboard.display = true;
		time.stop();
		game.mod = 'over';
	},
	tomain() {
		mino.reset();
		sent.reset();
		time.reset();
		boardreset();
		overboard.display = false;
		mainboard.display = true;
		game.mod = 'load';
	}
};

let key = (() => {
	let data = {
		newgame: { name: 'Determine', use: 'Enter' },
		left: { name: 'Move Left', use: 'ArrowLeft' },
		right: { name: 'Move Right', use: 'ArrowRight' },
		soft: { name: 'Soft Drop', use: 'ArrowDown' },
		hard: { name: 'Hard Drop', use: 'Space' },
		hold: { name: 'Hold', use: 'ShiftLeft' },
		hold2: { name: 'Hold', use: 'KeyC' },
		spinleft: { name: 'Rotate Left', use: 'ControlLeft' },
		spinleft2: { name: 'Rotate Left', use: 'KeyZ' },
		spinright: { name: 'Rotate Right', use: 'ArrowUp' },
		spinright2: { name: 'Rotate Right', use: 'KeyX' },
		spinhalf: { name: 'Rotate Half', use: 'AltLeft' },
		spinhalf2: { name: 'Rotate Half', use: 'KeyA' }
	};
	let delay = { das: 100, arr: 0, sdf: 0 };
	let delayName = { das: 'Delayed Auto Shift(DAS)', arr: 'Auto Repeat Rate(ARR)', sdf: 'Soft Drop Factor(SDF)' };
	let lastActionKeyTime = { left: 0, right: 0, down: 0 };
	let dasPass = { left: false, right: false };
	let horizontalKey = new Set();
	let r = { left: 'right', right: 'left' };
	let o = { left: -1, right: 1 };
	let rafId = null;
	let isRafActive = false;
	let softDropHeld = false;
	function horizontalDasArrMove(keyName, now) {
		if (!dasPass[keyName] && lastActionKeyTime[keyName] + delay.das <= now) {
			mino.movex(o[keyName]);
			lastActionKeyTime[keyName] += delay.das;
			dasPass[keyName] = true;
		}
		if (dasPass[keyName]) {
			if (delay.arr == 0) {
				for (let i = 0; i < w; i++) { mino.movex(o[keyName]); }
			} else {
				while (lastActionKeyTime[keyName] + delay.arr <= now) {
					mino.movex(o[keyName]);
					lastActionKeyTime[keyName] += delay.arr;
				}
			}
		}
	}
	function horizontalKeyDown(keyName) {
		let now = lastActionKeyTime[keyName] = performance.now();
		if (horizontalKey.has(r[keyName])) horizontalDasArrMove(r[keyName], now);
		horizontalKey.add(keyName);
		dasPass[keyName] = false;
		mino.movex(o[keyName]);
	}
	function horizontalKeyUp(keyName) {
		let now = performance.now();
		let lastKeyName = [...horizontalKey].at(-1) ?? null;
		if (keyName == lastKeyName) horizontalDasArrMove(keyName, now);
		horizontalKey.delete(keyName);
	}
	function horizontalUpdate(now) {
		let lastKeyName = [...horizontalKey].at(-1) ?? null;
		if (lastKeyName !== null) horizontalDasArrMove(lastKeyName, now);
	}
	function softDropMove(now) {
		if (delay.sdf == 0) {
			for (let i = 0; i < h; i++) { mino.movey(-1); }
		} else {
			while (lastActionKeyTime['down'] + delay.sdf <= now) {
				mino.movey(-1);
				lastActionKeyTime['down'] += delay.sdf;
			}
		}
	}
	function softDropKeyDown() {
		lastActionKeyTime['down'] = performance.now();
		softDropHeld = true;
		mino.movey(-1);
	}
	function softDropKeyUp() {
		softDropMove(performance.now());
		softDropHeld = false;
	}
	function softDropUpdate(now) { if (softDropHeld) softDropMove(now); }
	function keyUpdate(now) {
		horizontalUpdate(now);
		softDropUpdate(now);
		if (isRafActive) rafId = requestAnimationFrame(keyUpdate);
	}
	function start() {
		isRafActive = true;
		rafId = requestAnimationFrame(keyUpdate);
	}
	function stop() {
		if (rafId == null) return;
		cancelAnimationFrame(rafId);
		rafId = null;
		isRafActive = false;
	}
	return {
		data, delay, delayName,
		horizontalKeyDown, horizontalKeyUp,
		softDropKeyDown, softDropKeyUp,
		start, stop
	};
})();

let game = {
	set mod(name) {
		window.onkeydown = e => {
			if (e.repeat) return;
			// console.log(e.code);
			game[name].down(e);
			return false;
		};
		window.onkeyup = e => {
			// console.log(e.code);
			game[name].up(e);
			return false;
		};
	},
	pause: {
		down(e) { },
		up(e) { }
	},
	load: {
		down(e) { if (e.code == key.data.newgame.use) action.play(); },
		up(e) { }
	},
	over: {
		down(e) { if (e.code == key.data.newgame.use) action.tomain(); },
		up(e) { }
	},
	play: {
		down(e) {
			switch (e.code) {
				case key.data.spinleft.use:
				case key.data.spinleft2.use:
					mino.spin(-1);
					break;
				case key.data.spinright.use:
				case key.data.spinright2.use:
					mino.spin(1);
					break;
				case key.data.spinhalf.use:
				case key.data.spinhalf2.use:
					mino.spin(2);
					break;
				case key.data.left.use:
					key.horizontalKeyDown('left');
					break;
				case key.data.right.use:
					key.horizontalKeyDown('right');
					break;
				case key.data.soft.use:
					key.softDropKeyDown();
					break;
				case key.data.hard.use:
					mino.harddrop();
					break;
				case key.data.hold.use:
				case key.data.hold2.use:
					mino.hold();
					break;
				default:
					break;
			}
		},
		up(e) {
			switch (e.code) {
				case key.data.left.use:
					key.horizontalKeyUp('left');
					break;
				case key.data.right.use:
					key.horizontalKeyUp('right');
					break;
				case key.data.soft.use:
					key.softDropKeyUp();
					break;
				default:
					break;
			}
		}
	},
	keyset: {
		down(e) {
			keytmp.obj.use = e.code;
			keytmp.obj.color = '#444';
			keytmp.obj.show = keytmp.obj.use;
			setCookie(keytmp.ckn, keytmp.obj.use);
			game.mod = 'pause';
		},
		up(e) { }
	}
};

let createUseAndSetId = id => text2svg(`<use xlink:href="#${id}"/>`);

function createBoard(board, w, h, xyfunc) {
	let bd = text2svg(`<g class="board"></g>`);
	board.append(bd);
	let arr = [];
	for (let i = 0; i < h; i++) {
		let g = text2svg(`<g></g>`);
		bd.append(g);
		arr[i] = [];
		for (let j = 0; j < w; j++) {
			let [x, y] = xyfunc(i, j);
			let rect = text2svg(`<rect x="${x}" y="${y}"/>`);
			g.append(rect);
			let id = 0, mod = 'none';
			function applyMinoStyle() {
				if (id == 0) {
					mod = 'none';
					rect.classList.remove('active', 'locked', 'ghost');
				} else {
					switch (mod) {
						case 'active':
							rect.classList.add('active');
							rect.classList.remove('locked', 'ghost');
							break;
						case 'locked':
							rect.classList.add('locked');
							rect.classList.remove('active', 'ghost');
							break;
						case 'ghost':
							rect.classList.add('ghost');
							rect.classList.remove('active', 'locked');
							break;
						default:
							mod = 'none';
							rect.classList.remove('active', 'locked', 'ghost');
							break;
					}
					rect.style.setProperty('--piece-color', color.mino[id]);
				}
			}
			arr[i][j] = {
				cnt: 0,
				get id() { return id; },
				set id(_id) { id = _id; applyMinoStyle(); },
				get mod() { return mod; },
				set mod(_mod) { mod = _mod; applyMinoStyle(); }
			};
		}
	}
	return arr;
}

function createValueSet(obj, key, name, cookie, x, y, low, high, unit, cb = () => { }) {
	let g = text2svg(`<g transform="translate(${x},${y})"></g>`);
	let text = text2svg(`<text x="140" y="22" fill="#222" stroke="#222" stroke-width="1">${name}</text>`);
	g.append(text);
	let vlrt = createUseAndSetId('vlrt');
	g.append(vlrt);
	let value = text2svg(`<text x="140" y="53" fill="#fff" stroke="#fff" stroke-width="1"></text>`);
	g.append(value);

	let valuename = cookie.replace(/ /g, '_');
	let cv = getCookie(valuename);
	if (cv == '' || isNaN(cv)) cv = obj[key];
	obj[key] = cv * 1;
	value.innerHTML = obj[key] + ' ' + unit;
	cb();
	let changevalue = num => {
		obj[key] += num;
		if (obj[key] < low) obj[key] = low;
		if (obj[key] > high) obj[key] = high;
		value.innerHTML = obj[key] + ' ' + unit;
		setCookie(valuename, obj[key]);
		cb();
	};

	let subbt = createUseAndSetId('subbt');
	g.append(subbt);
	subbt.onclick = () => changevalue(-10);

	let decbt = createUseAndSetId('decbt');
	g.append(decbt);
	decbt.onclick = () => changevalue(-1);

	let incbt = createUseAndSetId('incbt');
	g.append(incbt);
	incbt.onclick = () => changevalue(1);

	let addbt = createUseAndSetId('addbt');
	g.append(addbt);
	addbt.onclick = () => changevalue(10);
	return g;
}

function createCheckBox(obj, name, cookie, x, y, cb = () => { }) {
	let g = text2svg(`<g class="check" transform="translate(${x},${y})"></g>`);
	let rect = text2svg(`<use xlink:href="#cbrect"/>`);
	g.append(rect);
	let path = text2svg(`<use xlink:href="#cbpath"/>`);
	g.append(path);
	let text = text2svg(`<text x="30" y="22" fill="#222" stroke="#222" stroke-width="1">${name}</text>`);
	g.append(text);
	let cv = getCookie(cookie);
	if (cv == '' || isNaN(cv)) cv = obj.open;
	obj.open = cv * 1;
	path.opacity = obj.open;
	cb();
	g.onclick = () => {
		obj.open = obj.open ? 0 : 1;
		path.opacity = obj.open;
		setCookie(cookie, obj.open);
		cb();
	};
	return g;
}


document.body.style.setProperty('--w', w);
document.body.style.setProperty('--h', h + 0.2);
document.body.style.setProperty('--sl', sl + 'px');
board.setAttribute('viewBox', [0, -0.2, w, h + 0.2].join(' '));
boardarr = createBoard(board, w, hall, (i, j) => ([j, h - 1 - i]));

document.body.style.setProperty('--slmin', slmin + 'px');
holdarr = createBoard(hold, 4, 4, (i, j) => ([j, 4 - 1 - i]));

next.style.setProperty('--nextlen', nextlen);
for (let k = 0; k < nextlen; k++) {
	let nextsvg = text2svg(`<svg viewBox="0 0 4 4" class="next" style="--n:${k};"></svg>`);
	next.append(nextsvg);
	nextarr[k] = createBoard(nextsvg, 4, 4, (i, j) => ([j, 4 - 1 - i]));
}
game.mod = 'load';

sent.initial();
time.initial();

playbtn.onclick = () => action.play();

keybtn.onclick = () => {
	keysetboard.display = true;
	game.mod = 'pause';
};

otherbtn.onclick = () => {
	otherboard.display = true;
	game.mod = 'pause';
};

overok.onclick = () => action.tomain();

keysetok.onclick = () => {
	Object.entries(key).forEach(([, k]) => k.color = '#444');
	keysetboard.display = false;
	game.mod = 'load';
};

otherok.onclick = () => {
	otherboard.display = false;
	game.mod = 'load';
};

Object.entries(key.data).forEach(([n, k], i) => {
	let g = text2svg(`<g transform="translate(13,${i * 38 + 10})"></g>`);
	keyset.append(g);
	let text = text2svg(`<text y="22" fill="#222" stroke="#222" stroke-width="1">${k.name}</text>`);
	g.append(text);
	let rect = text2svg(`<rect x="120" y="8" rx="5" ry="5" width="135" height="25" fill="#444"/>`);
	g.append(rect);
	Object.defineProperty(k, 'color', { set: c => rect.setAttribute('fill', c) });

	let ckn = 'key_' + n;
	let ck = getCookie(ckn);
	if (ck == '') ck = k.use;
	k.use = ck;
	let show = text2svg(`<text x="130" y="22" fill="#fff" stroke="#fff" stroke-width="1">${k.use}</text>`);
	g.append(show);
	Object.defineProperty(k, 'show', { set: kk => show.innerHTML = kk });

	g.onclick = () => {
		Object.entries(key.data).forEach(([, k]) => k.color = '#444');
		k.color = '#066';
		keytmp.ckn = ckn;
		keytmp.obj = k;
		game.mod = 'keyset';
	};
});

Object.entries(key.delay).forEach(([n], i) => gameset.append(createValueSet(key.delay, n, key.delayName[n], `delay_${n}`, 0, i * 60 + 60, 0, 1000, 'ms')));
gameset.append(createValueSet(time, 'data', 'Game Time', 'game_time', 0, 240, 0, 60, 'min', () => time.reset()));
gameset.append(createCheckBox(ghost, 'Open Ghost', 'open_ghost', 70, 310));
for (let i = 0; i < 4; i++) {
	gameset.append(createCheckBox(bonus[i],
		bonus[i].mino.map(m => minodata[m].name).join(''),
		'spin_bonus_' + i, 30 + i * 60, 380,
		() => bonus[i].mino.forEach(m => minodata[m].bonus = bonus[i].open)
	));
}

document.body.display = true;
