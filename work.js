{
const $ = id => document.getElementById(id);
const T = [[0.703,0.74,0.733,0.701,0.676,0.644,0.616,0.595,0.581,0.575,0.571,0.564,0.563,0.562,0.562,0.561,0.558,0.558,0.551,0.547,0.547,0.552,0.552,0.551,0.544,0.542,0.541,0.539,0.538,0.529,0.529,0.523,0.522],[0.705,0.757,0.747,0.715,0.677,0.655,0.635,0.624,0.621,0.613,0.601,0.595,0.587,0.585,0.584,0.583,0.583,0.581,0.582,0.58,0.576,0.57,0.563,0.557,0.556,0.557,0.558,0.557,0.556,0.553,0.577,0.56,0.536]], EL = [[-35,-99,0],[-46,-48,0],[-93,-56,0],[-132,-23,0],[-79,-19,0],[-25,-19,0],[-50,9,0],[-105,20,0],[-112,61,0],[-69,40,0],[-22,29,0],[0,49,0],[-37,55,1],[-71,72,1],[-24,92,1],[0,92,1],[24,92,1],[38,54,1],[72,72,1],[112,61,0],[70,39,0],[24,29,0],[0,6,0],[51,8,0],[105,19,0],[132,-23,0],[79,-20,0],[26,-20,0],[47,-49,0],[93,-57,0],[35,-99,0],[-67,-84,0],[-34,-77,0],[0,-74,0],[-22,-46,0],[-70,-52,0],[-107,-19,0],[-51,-19,0],[0,-19,0],[-24,7,0],[-77,13,0],[-92,50,0],[-45,33,0],[-18,51,1],[-55,62,0],[-48,86,1],[-27,74,1],[0,71,1],[27,74,1],[49,86,1],[55,62,0],[20,50,1],[0,28,0],[47,33,0],[92,49,0],[78,12,0],[26,7,0],[52,-20,0],[107,-20,0],[71,-52,0],[24,-47,0],[35,-76,0],[67,-84,0],[-116,-69,0],[-10,-60,0],[-11,-32,0],[-62,-35,0],[-93,-1,0],[-38,-5,0],[-11,18,0],[-61,24,0],[-72,57,0],[-87,88,0],[-66,89,0],[-58,104,1],[-29,112,0],[-13,103,0],[-8,61,0],[-30,42,0],[32,41,0],[9,60,0],[13,103,0],[29,112,0],[58,104,1],[66,89,0],[87,88,0],[73,56,0],[62,23,0],[13,18,0],[39,-6,0],[94,-2,0],[63,-36,0],[13,-32,0],[11,-60,0],[116,-68,0],[-13,-89,0],[-51,-65,0],[-116,-41,0],[-89,-37,0],[-36,-33,0],[-12,-6,0],[-65,-4,0],[-122,3,0],[-87,31,0],[-36,20,0],[-10,39,0],[-51,48,0],[-91,71,0],[-40,67,0],[-10,81,0],[-40,100,0],[40,99,0],[10,82,0],[41,67,0],[91,70,0],[53,47,0],[12,39,0],[37,19,0],[87,30,0],[122,3,0],[66,-5,0],[13,-6,0],[38,-34,0],[89,-38,0],[115,-41,0],[52,-65,0],[14,-88,0]], IM = {"WW":[0.5583,0.549,0.5675],"RR":[0.5164,0.5078,0.5251],"WR":[0.5088,0.503,0.5147]};

/* Score over time */
const svg = $('time'), t = i => .125 + i * .1;
function chart() {
  const W = svg.clientWidth, H = svg.clientHeight, X = s => 40 + s / 3.4 * (W - 52), Y = v => H - 30 - (v - .48) / .3 * (H - 56);
  const line = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(t(i)).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), grid = [.6, .7];
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<rect x="${X(0)}" y="0" width="${X(1) - X(0)}" height="${H - 30}" fill="#b3245a" opacity=".09"/><text x="${X(0) + 8}" y="18">first second</text>`
    + grid.map(v => `<line x1="40" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="#1d2b3a" opacity=".16"/><text x="0" y="${Y(v) + 5}">${v}</text>`).join('')
    + `<line x1="40" x2="${W}" y1="${Y(.5)}" y2="${Y(.5)}" stroke="#1d2b3a" stroke-dasharray="4 5"/><text x="0" y="${Y(.5) + 5}">0.5</text><text x="${X(0) + 8}" y="${Y(.5) - 7}">guessing</text>`
    + `<line x1="${X(3)}" x2="${X(3)}" y1="0" y2="${H - 30}" stroke="#1d2b3a" opacity=".5"/><text x="${X(3) - 8}" y="18" text-anchor="end">video ends</text>`
    + [0, 1, 2, 3].map(s => `<text x="${X(s)}" y="${H - 6}" text-anchor="middle">${s} s</text>`).join('')
    + `<path d="${line(T[0])}" fill="none" stroke="#1d2b3a" stroke-width="2.5"/><path d="${line(T[1])}" fill="none" stroke="#b3245a" stroke-width="2.5"/>`
    + `<text x="${X(1.72)}" y="${Y(T[1][16]) - 14}" style="fill:#b3245a">person 2</text><text x="${X(1.72)}" y="${Y(T[0][16]) + 24}">person 1</text><g id="cur"></g>`;
  svg.onpointermove = e => {
    const x = e.clientX - svg.getBoundingClientRect().left, i = Math.max(0, Math.min(T[0].length - 1, Math.round(((x - 40) / (W - 52) * 3.4 - .125) / .1)));
    $('cur').innerHTML = `<line x1="${X(t(i))}" x2="${X(t(i))}" y1="26" y2="${H - 30}" stroke="#1d2b3a" opacity=".4"/>` + T.map((a, k) => `<rect x="${X(t(i)) - 5}" y="${Y(a[i]) - 5}" width="10" height="10" fill="${k ? '#b3245a' : '#1d2b3a'}"/>`).join('');
    $('read').textContent = `At ${t(i).toFixed(1)} s, person 1 scores ${T[0][i].toFixed(2)} and person 2 scores ${T[1][i].toFixed(2)}.`;
  };
}
const ro = new ResizeObserver(chart); ro.observe(svg);

/* Electrodes seen from above, nose up */
$('head').innerHTML = `<circle r="106" fill="none" stroke="#1d2b3a" opacity=".45"/><path d="M-13-105L0-124L13-105" fill="none" stroke="#1d2b3a" opacity=".45"/><text y="-132" text-anchor="middle" style="font-size:12px">front</text>`
  + EL.map(([x, y, b]) => b ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#b3245a"/>` : `<rect x="${x - 1.7}" y="${y - 1.7}" width="3.4" height="3.4" fill="#1d2b3a"/>`).join('');

/* Watching and imagining */
const pc = v => (v - .5) / .072 * 100;
$('rows').innerHTML = [['Trained on watching, tested on watching', 'WW'], ['Trained on imagining, tested on imagining', 'RR'], ['Trained on watching, tested on imagining', 'WR']].map(([n, k]) => { const [v, a, b] = IM[k];
  return `<div><span>${n}</span><div class="axis"><s style="left:${pc(a)}%;width:${pc(b) - pc(a)}%"></s><u style="left:${pc(v)}%"></u></div><output>${v.toFixed(3)}</output></div>`; }).join('');
}
