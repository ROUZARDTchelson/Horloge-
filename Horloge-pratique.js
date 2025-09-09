const hr  = document.getElementById('hour');
const min = document.getElementById('minute');
const sec = document.getElementById('second');

function displayTime() {
  const d  = new Date();
  const hh = d.getHours();
  const mm = d.getMinutes();
  const ss = d.getSeconds();
  const ms = d.getMilliseconds();

  const s = ss + ms/1000;
  const m = mm + s/60;
  const h = (hh % 12) + m/60;

  const sRotation = 6 * s;          // 360/60
  const mRotation = 6 * m;          // 360/60
  const hRotation = 30 * h;         // 360/12

  const base = 'translate(-50%, -100%) ';
  hr.style.transform  = base + `rotate(${hRotation}deg)`;
  min.style.transform = base + `rotate(${mRotation}deg)`;
  sec.style.transform = base + `rotate(${sRotation}deg)`;
}

(function tick(){
  displayTime();
  requestAnimationFrame(tick);
})();



