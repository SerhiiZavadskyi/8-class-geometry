import { useState, useSyncExternalStore } from "react";
const tabs = [
  ["theory", "📚 Теорія"],
  ["interactive", "🎛️ Інтерактивна модель"],
  ["quiz", "✅ Перевір себе"],
  ["life", "🌳 Життєва математика"],
];
const quizData = [
  {
    q: "1. Чи подібні два прямокутні трикутники, якщо гострий кут одного з них дорівнює 35°, а другого — 55°?",
    options: ["Так, подібні", "Ні, не подібні", "Визначити неможливо"],
    correct: 0,
    explain:
      "Сума гострих кутів прямокутного трикутника 90°. Якщо один 35°, то другий 90° - 35° = 55°. Отже, гострі кути рівні, трикутники подібні!",
  },
  {
    q: "2. Висота прямокутного трикутника, проведена до гіпотенузи, ділить її на відрізки 2 см і 8 см. Знайдіть цю висоту.",
    options: ["10 см", "4 см", "16 см", "5 см"],
    correct: 1,
    explain:
      "За теоремою про середні пропорційні відрізки: CD² = 2 · 8 = 16, тому CD = √16 = 4 см.",
  },
  {
    q: "3. Знайдіть катет прямокутного трикутника, якщо його проєкція на гіпотенузу дорівнює 4 см, а гіпотенуза — 16 см.",
    options: ["8 см", "64 см", "10 см", "12 см"],
    correct: 0,
    explain: "AC² = AB · AD = 16 · 4 = 64, звідки AC = √64 = 8 см.",
  },
  {
    q: "4. На які подібні трикутники розбиває висота прямокутний трикутник?",
    options: [
      "На два рівні трикутники",
      "На два подібні між собою і кожний подібний даному",
      "На два рівнобедрені трикутники",
    ],
    correct: 1,
    explain: "Це формулювання леми із § 14 підручника: △ABC ~ △ACD ~ △CBD.",
  },
];
function Theory() {
  return (
    <section id="section-theory" className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">
            1
          </span>
          Ознаки подібності прямокутних трикутників
        </h2>
        <p className="text-slate-600 mb-4">
          Оскільки в будь-яких прямокутних трикутниках уже є по одному рівному
          куту (90°), доводити їхню подібність набагато простіше!
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-blue-700 mb-2">
                За гострим кутом (наслідок з II ознаки)
              </h3>
              <p className="text-sm text-slate-700 mb-3">
                Якщо гострий кут одного прямокутного трикутника дорівнює
                гострому куту другого прямокутного трикутника, то ці трикутники
                подібні.
              </p>

              <div className="bg-white border border-slate-200 rounded-lg p-3 mb-3 flex justify-center">
                <svg
                  role="img"
                  aria-label="Подібність за рівними гострими кутами"
                  viewBox="0 0 280 110"
                  className="w-full max-w-[260px] h-auto"
                >
                  <polygon
                    points="20,90 20,25 110,90"
                    fill="rgba(59,130,246,0.1)"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 20,80 L 30,80 L 30,90"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M 90,90 A 20,20 0 0,0 94,78"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2"
                  />
                  <text
                    x="10"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    C
                  </text>
                  <text
                    x="12"
                    y="20"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    B
                  </text>
                  <text
                    x="114"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#dc2626"
                  >
                    A
                  </text>

                  <text
                    x="135"
                    y="65"
                    fontSize="22"
                    fontWeight="bold"
                    fill="#2563eb"
                    textAnchor="middle"
                  >
                    ~
                  </text>

                  <polygon
                    points="160,90 160,40 230,90"
                    fill="rgba(99,102,241,0.1)"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 160,81 L 169,81 L 169,90"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M 212,90 A 18,18 0 0,0 216,80"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2"
                  />
                  <text
                    x="148"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    C₁
                  </text>
                  <text
                    x="150"
                    y="34"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    B₁
                  </text>
                  <text
                    x="234"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#dc2626"
                  >
                    A₁
                  </text>
                </svg>
              </div>
            </div>
            <div className="text-xs font-mono bg-white p-2 rounded border border-slate-200 text-slate-600 text-center">
              ∠C = ∠C₁ = 90°, ∠A = ∠A₁ ⇒ △ABC ~ △A₁B₁C₁
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-blue-700 mb-2">
                За двома катетами (наслідок з I ознаки)
              </h3>
              <p className="text-sm text-slate-700 mb-3">
                Прямокутні трикутники подібні, якщо катети одного з них
                пропорційні катетам другого.
              </p>

              <div className="bg-white border border-slate-200 rounded-lg p-3 mb-3 flex justify-center">
                <svg
                  role="img"
                  aria-label="Подібність за пропорційними катетами"
                  viewBox="0 0 280 110"
                  className="w-full max-w-[260px] h-auto"
                >
                  <polygon
                    points="20,90 20,25 110,90"
                    fill="rgba(59,130,246,0.1)"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="20"
                    y1="90"
                    x2="20"
                    y2="25"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                  <line
                    x1="20"
                    y1="90"
                    x2="110"
                    y2="90"
                    stroke="#059669"
                    strokeWidth="3"
                  />
                  <path
                    d="M 20,80 L 30,80 L 30,90"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />
                  <text
                    x="10"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    C
                  </text>
                  <text
                    x="12"
                    y="20"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    B
                  </text>
                  <text
                    x="114"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    A
                  </text>
                  <text
                    x="8"
                    y="60"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#2563eb"
                  >
                    b
                  </text>
                  <text
                    x="65"
                    y="104"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#059669"
                  >
                    a
                  </text>

                  <text
                    x="135"
                    y="65"
                    fontSize="22"
                    fontWeight="bold"
                    fill="#2563eb"
                    textAnchor="middle"
                  >
                    ~
                  </text>

                  <polygon
                    points="160,90 160,40 230,90"
                    fill="rgba(99,102,241,0.1)"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="160"
                    y1="90"
                    x2="160"
                    y2="40"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                  <line
                    x1="160"
                    y1="90"
                    x2="230"
                    y2="90"
                    stroke="#059669"
                    strokeWidth="3"
                  />
                  <path
                    d="M 160,81 L 169,81 L 169,90"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />
                  <text
                    x="148"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    C₁
                  </text>
                  <text
                    x="150"
                    y="34"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    B₁
                  </text>
                  <text
                    x="234"
                    y="95"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1e293b"
                  >
                    A₁
                  </text>
                  <text
                    x="146"
                    y="68"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#2563eb"
                  >
                    b₁
                  </text>
                  <text
                    x="195"
                    y="104"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#059669"
                  >
                    a₁
                  </text>
                </svg>
              </div>
            </div>
            <div className="text-xs font-mono bg-white p-2 rounded border border-slate-200 text-slate-600 text-center">
              ∠C = ∠C₁ = 90°, AC/A₁C₁ = BC/B₁C₁ ⇒ △ABC ~ △A₁B₁C₁
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
          <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">
            2
          </span>
          Лема про висоту прямокутного трикутника
        </h2>
        <p className="text-slate-600 mb-4">
          Висота <strong>CD</strong>, проведена з вершини прямого кута до
          гіпотенузи, розбиває прямокутний трикутник <strong>△ABC</strong> на
          два подібні між собою прямокутні трикутники, кожний з яких подібний
          даному трикутнику:
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 my-4 flex justify-center">
          <svg
            role="img"
            aria-label="Висота CD ділить трикутник ABC на два подібні трикутники"
            viewBox="-10 -16 360 186"
            className="w-full max-w-sm h-auto"
          >
            <polygon
              points="40,140 120,140 120,20"
              fill="rgba(59,130,246,0.14)"
            />
            <polygon
              points="120,140 300,140 120,20"
              fill="rgba(99,102,241,0.14)"
            />

            <polygon
              points="40,140 300,140 120,20"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            <line
              x1="120"
              y1="20"
              x2="120"
              y2="140"
              stroke="#dc2626"
              strokeWidth="2.5"
              strokeDasharray="5,4"
            />

            <line
              x1="40"
              y1="140"
              x2="120"
              y2="140"
              stroke="#2563eb"
              strokeWidth="4"
            />
            <line
              x1="120"
              y1="140"
              x2="300"
              y2="140"
              stroke="#4f46e5"
              strokeWidth="4"
            />

            <path
              d="M 120,128 L 132,128 L 132,140"
              fill="none"
              stroke="#dc2626"
              strokeWidth="1.5"
            />

            <path
              d="M 112,32 L 124,40 L 132,28"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.5"
            />

            <text x="25" y="145" fontSize="14" fontWeight="bold" fill="#1e293b">
              A
            </text>
            <text
              x="306"
              y="145"
              fontSize="14"
              fontWeight="bold"
              fill="#1e293b"
            >
              B
            </text>
            <text x="115" y="8" fontSize="14" fontWeight="bold" fill="#1e293b">
              C
            </text>
            <text
              x="115"
              y="160"
              fontSize="14"
              fontWeight="bold"
              fill="#dc2626"
            >
              D
            </text>

            <text x="128" y="95" fontSize="12" fontWeight="bold" fill="#dc2626">
              висота
            </text>
            <text
              x="80"
              y="158"
              fontSize="11"
              fontWeight="600"
              fill="#2563eb"
              textAnchor="middle"
            >
              проєкція AD
            </text>
            <text
              x="210"
              y="158"
              fontSize="11"
              fontWeight="600"
              fill="#4f46e5"
              textAnchor="middle"
            >
              проєкція BD
            </text>
          </svg>
        </div>
        <div className="flex flex-wrap gap-3 justify-center my-4">
          <span className="formula-badge">△ABC ~ △ACD</span>
          <span className="formula-badge">△ABC ~ △CBD</span>
          <span className="formula-badge">△ACD ~ △CBD</span>
        </div>
        <p className="text-sm text-slate-500 italic text-center">
          Відрізок AD — проєкція катета AC на гіпотенузу; відрізок BD — проєкція
          катета BC на гіпотенузу.
        </p>
      </div>

      <div className="glass-card p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <h2 className="text-xl font-bold text-indigo-900 mb-3 flex items-center gap-2">
          <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
            3
          </span>
          Теорема про середні пропорційні відрізки
        </h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 text-center">
            <div className="text-xs font-bold uppercase text-indigo-500 mb-1">
              Висота
            </div>
            <div className="text-2xl font-extrabold text-slate-800 my-2">
              CD² = AD · BD
            </div>
            <p className="text-xs text-slate-600">
              Висота є середнім пропорційним проєкцій катетів на гіпотенузу.
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 text-center">
            <div className="text-xs font-bold uppercase text-blue-500 mb-1">
              Катет AC
            </div>
            <div className="text-2xl font-extrabold text-slate-800 my-2">
              AC² = AB · AD
            </div>
            <p className="text-xs text-slate-600">
              Катет є середнім пропорційним гіпотенузи та своєї проєкції.
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 text-center">
            <div className="text-xs font-bold uppercase text-blue-500 mb-1">
              Катет BC
            </div>
            <div className="text-2xl font-extrabold text-slate-800 my-2">
              BC² = AB · BD
            </div>
            <p className="text-xs text-slate-600">
              Катет є середнім пропорційним гіпотенузи та своєї проєкції.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Triangle() {
  const [ad, setAD] = useState(9),
    [bd, setBD] = useState(16);
  const ab = ad + bd;
  const cd = Math.sqrt(ad * bd);
  const ac = Math.sqrt(ab * ad);
  const bc = Math.sqrt(ab * bd);

  // Scale to fit SVG
  const maxW = 340;
  const maxH = 160;
  const scale = Math.min(maxW / ab, maxH / cd);

  const drawAB = ab * scale;
  const drawAD = ad * scale;
  const drawCD = cd * scale;

  const startX = (420 - drawAB) / 2;
  const baseY = 215;

  const ax = startX,
    ay = baseY;
  const bx = startX + drawAB,
    by = baseY;
  const dx = startX + drawAD,
    dy = baseY;
  const cx = dx,
    cy = baseY - drawCD;

  const ra = 10;
  return (
    <section id="section-interactive" className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Досліджуй середні пропорційні відрізки
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Змінюй довжини проєкцій катетів <strong>AD</strong> та{" "}
          <strong>BD</strong> за допомогою повзунків і спостерігай, як
          змінюється трикутник та його метричні співвідношення.
        </p>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-4 flex items-center justify-center">
            <svg
              id="triangleSvg"
              viewBox="0 0 420 260"
              className="w-full h-auto max-w-md"
            >
              <polygon
                id="polyACD"
                points={`${ax},${ay} ${dx},${dy} ${cx},${cy}`}
                fill="rgba(59, 130, 246, 0.12)"
                stroke="none"
              />
              <polygon
                id="polyCBD"
                points={`${dx},${dy} ${bx},${by} ${cx},${cy}`}
                fill="rgba(99, 102, 241, 0.12)"
                stroke="none"
              />

              <polygon
                id="polyMain"
                points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
                fill="none"
                stroke="#1e293b"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              <line
                id="lineCD"
                y2={dy}
                x2={dx}
                y1={cy}
                x1={cx}
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeDasharray="5,4"
              />

              <path
                id="rightAngleD"
                d={`M ${dx} ${dy - ra} L ${dx + ra} ${dy - ra} L ${dx + ra} ${dy}`}
                fill="none"
                stroke="#dc2626"
                strokeWidth="1.5"
              />

              <text
                id="labelA"
                y={ay + 5}
                x={ax - 15}
                fontWeight="bold"
                fontSize="14"
                fill="#1e293b"
              >
                A
              </text>
              <text
                id="labelB"
                y={by + 5}
                x={bx + 8}
                fontWeight="bold"
                fontSize="14"
                fill="#1e293b"
              >
                B
              </text>
              <text
                id="labelC"
                y={cy - 10}
                x={cx - 22}
                fontWeight="bold"
                fontSize="14"
                fill="#1e293b"
              >
                C (90°)
              </text>
              <text
                id="labelD"
                y={dy + 18}
                x={dx - 5}
                fontWeight="bold"
                fontSize="14"
                fill="#dc2626"
              >
                D
              </text>

              <text
                id="valAD"
                y={ay + 18}
                x={ax + drawAD / 2}
                fontSize="12"
                fontWeight="600"
                fill="#2563eb"
                textAnchor="middle"
              >
                {ad}
              </text>
              <text
                id="valBD"
                y={by + 18}
                x={dx + (drawAB - drawAD) / 2}
                fontSize="12"
                fontWeight="600"
                fill="#4f46e5"
                textAnchor="middle"
              >
                {bd}
              </text>
              <text
                id="valCD"
                y={cy + drawCD / 2}
                x={cx + 8}
                fontSize="12"
                fontWeight="700"
                fill="#dc2626"
              >{`h=${cd.toFixed(1).replace(/\.0$/, "")}`}</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-blue-700">Проєкція AD:</span>
                  <span id="dispAD" className="font-bold">{`${ad} см`}</span>
                </div>
                <input
                  type="range"
                  id="sliderAD"
                  min="1"
                  max="20"
                  aria-label="AD"
                  value={ad}
                  step="1"
                  className="w-full"
                  onChange={(e) => setAD(e.target.valueAsNumber)}
                />
              </div>
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-indigo-700">Проєкція BD:</span>
                  <span id="dispBD" className="font-bold">{`${bd} см`}</span>
                </div>
                <input
                  type="range"
                  id="sliderBD"
                  min="1"
                  max="20"
                  aria-label="BD"
                  value={bd}
                  step="1"
                  className="w-full"
                  onChange={(e) => setBD(e.target.valueAsNumber)}
                />
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-lg">
                <span className="text-slate-600">
                  Гіпотенуза <strong>AB = AD + BD</strong>:
                </span>
                <span
                  id="calcAB"
                  className="font-bold text-slate-900"
                >{`${ab} см`}</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-red-50 border border-red-200 rounded-lg">
                <span className="text-red-800">
                  Висота <strong>CD = √(AD · BD)</strong>:
                </span>
                <span
                  id="calcCD"
                  className="font-bold text-red-700"
                >{`${cd.toFixed(2).replace(/\.00$/, "")} см`}</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="text-blue-800">
                  Катет <strong>AC = √(AB · AD)</strong>:
                </span>
                <span
                  id="calcAC"
                  className="font-bold text-blue-700"
                >{`${ac.toFixed(2).replace(/\.00$/, "")} см`}</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-indigo-50 border border-indigo-200 rounded-lg">
                <span className="text-indigo-800">
                  Катет <strong>BC = √(AB · BD)</strong>:
                </span>
                <span
                  id="calcBC"
                  className="font-bold text-indigo-700"
                >{`${bc.toFixed(2).replace(/\.00$/, "")} см`}</span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              💡 Спробуй виставити <strong>AD = 9</strong> та{" "}
              <strong>BD = 16</strong> — отримаєш класичний єгипетський
              трикутник, збільшений у 5 разів (15, 20, 25)!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function Quiz({ answers, setAnswers }) {
  return (
    <section id="section-quiz" className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Міні-тест для самоперевірки
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Обери правильний варіант відповіді для кожного завдання. За кожну
          правильну відповідь ти отримуєш 1 бал.
        </p>

        <div className="space-y-6">
          {quizData.map(({ q, options, correct, explain }, i) => {
            const choice = answers[i],
              done = choice !== undefined,
              right = choice === correct;
            return (
              <div
                key={q}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5"
              >
                <p className="font-bold text-slate-800 mb-3">{q}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {options.map((opt, j) => (
                    <button
                      key={opt}
                      disabled={done}
                      onClick={() => setAnswers({ ...answers, [i]: j })}
                      className={`text-left px-4 py-2.5 border rounded-lg transition text-sm font-medium ${done && j === correct ? "bg-emerald-100 border-emerald-500 text-emerald-900" : choice === j ? "bg-red-100 border-red-500 text-red-900" : "bg-white border-slate-300 enabled:hover:bg-blue-50 enabled:hover:border-blue-400"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {done && (
                  <div
                    role="status"
                    className={`mt-3 text-sm p-3 rounded-lg border ${right ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}
                  >
                    <strong>
                      {right ? "✅ Правильно!" : "❌ Не зовсім так."}
                    </strong>{" "}
                    {explain}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function TreeProblem() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  return (
    <section id="section-life" className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm uppercase tracking-wider mb-2">
          <span>Рубрика «Життєва математика»</span>
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Як виміряти висоту ялини, не залазячи на неї?
        </h2>

        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
            <p>
              Уяви, що ти на екскурсії в парку. Щоб виміряти висоту високої
              ялини (як у § 16 підручника), установили жердину заввишки{" "}
              <strong>MN = 2 м</strong>. Відстань від точки спостереження{" "}
              <strong>A</strong> до жердини <strong>AM = 3,2 м</strong>, а до
              ялини <strong>AM₁ = 7,2 м</strong>.
            </p>
            <p className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-emerald-900">
              Оскільки обидва кути прямі (∠M = ∠M₁ = 90°), а гострий кут ∠A —
              спільний, то <strong>△ANM ~ △AN₁M₁</strong> за гострим кутом!
            </p>
            <div className="pt-2">
              <label className="block font-semibold mb-2">
                Яка висота ялини M₁N₁ (у метрах)?
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  aria-label="Висота ялини в метрах"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    setResult(null);
                  }}
                  step="0.1"
                  placeholder="Наприклад: 4.5"
                  className="flex-grow border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-w-0"
                />
                <button
                  onClick={() =>
                    setResult(Math.abs(Number(value) - 4.5) < 0.05)
                  }
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2 rounded-lg transition"
                >
                  Перевірити
                </button>
              </div>
              {result !== null && (
                <div
                  role="status"
                  className={`mt-3 text-sm font-medium ${result ? "text-emerald-700" : "text-red-600"}`}
                >
                  {result
                    ? "🎉 Браво! З пропорції M₁N₁ / 2 = 7,2 / 3,2 отримуємо M₁N₁ = (2 · 7,2) / 3,2 = 4,5 м!"
                    : "Спробуй ще раз! Склади пропорцію: M₁N₁ / MN = AM₁ / AM."}
                </div>
              )}
            </div>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex justify-center">
            <svg viewBox="0 0 320 180" className="w-full h-auto max-w-xs">
              <line
                x1="20"
                y1="150"
                x2="300"
                y2="150"
                stroke="#78350f"
                strokeWidth="3"
              />

              <line
                x1="40"
                y1="150"
                x2="260"
                y2="30"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="4,3"
              />

              <line
                x1="130"
                y1="150"
                x2="130"
                y2="101"
                stroke="#475569"
                strokeWidth="4"
              />

              <line
                x1="260"
                y1="150"
                x2="260"
                y2="30"
                stroke="#15803d"
                strokeWidth="5"
              />
              <polygon
                points="260,20 240,80 280,80"
                fill="#16a34a"
                opacity="0.8"
              />
              <polygon
                points="260,55 235,115 285,115"
                fill="#15803d"
                opacity="0.8"
              />

              <text x="35" y="168" fontSize="12" fontWeight="bold">
                A
              </text>
              <text x="124" y="168" fontSize="12" fontWeight="bold">
                M
              </text>
              <text x="120" y="95" fontSize="12" fontWeight="bold">
                N
              </text>
              <text x="252" y="168" fontSize="12" fontWeight="bold">
                M₁
              </text>
              <text x="265" y="28" fontSize="12" fontWeight="bold">
                N₁
              </text>

              <text
                x="85"
                y="143"
                fontSize="10"
                fill="#0369a1"
                textAnchor="middle"
              >
                3,2 м
              </text>
              <text x="148" y="128" fontSize="10" fill="#334155">
                2 м
              </text>
              <text
                x="150"
                y="175"
                fontSize="11"
                fill="#0369a1"
                fontWeight="bold"
                textAnchor="middle"
              >
                AM₁ = 7,2 м
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

const lessonTitle = "Подібність прямокутних трикутників";
const lessonRoute = "#/right-triangle-similarity";

function subscribeToRoute(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getRoute() {
  return window.location.hash || "#/";
}

export default function App() {
  const route = useSyncExternalStore(subscribeToRoute, getRoute);
  if (route === lessonRoute) return <Lesson />;
  return (
    <main className="min-h-screen bg-gray-100 px-4 pt-[13vh] pb-12">
      <title>Тема</title>
      <h1 className="mb-8 text-center text-4xl font-bold text-black sm:mb-12 sm:text-5xl">
        Тема
      </h1>
      <nav
        aria-label="Тема"
        className="mx-auto max-w-2xl rounded-xl bg-white p-4 shadow-lg sm:p-9"
      >
        <a
          href={lessonRoute}
          className="block rounded-xl bg-[#2f7eff] p-5 text-lg font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:p-6 sm:text-2xl"
        >
          {lessonTitle}
        </a>
      </nav>
    </main>
  );
}

function Lesson() {
  const [tab, setTab] = useState("theory");
  const [answers, setAnswers] = useState({});
  const score = quizData.filter(
    (item, i) => answers[i] === item.correct,
  ).length;
  return (
    <div className="min-h-screen flex flex-col">
      <title>{lessonTitle}</title>
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-6 px-4 shadow-md">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <a
              href="#/"
              className="inline-block mb-3 text-sm font-semibold hover:underline"
            >
              ← На головну
            </a>
            <div className="flex items-center gap-2 text-blue-200 text-sm font-semibold uppercase tracking-wider mb-1">
              <span>Геометрія • 8 клас НУШ</span>
              <span>•</span>
              <span>За підручником О. Істера</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold">
              {lessonTitle}
            </h1>
            <p className="text-blue-100 text-sm md:text-base mt-1">
              Ознаки подібності та середні пропорційні відрізки (§§ 13–14)
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2 text-center">
            <span className="text-xs text-blue-200 block">Твій прогрес</span>
            <span id="scoreDisplay" className="text-xl font-bold">
              {score} / {quizData.length} бали
            </span>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map(([key, label]) => (
            <button
              key={key}
              aria-pressed={tab === key}
              aria-controls={"section-" + key}
              onClick={() => setTab(key)}
              className={`tab-btn px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${tab === key ? "active" : "text-slate-600 hover:bg-slate-100"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8">
        <div hidden={tab !== "theory"}>
          <Theory />
        </div>

        <div hidden={tab !== "interactive"}>
          <Triangle />
        </div>

        <div hidden={tab !== "quiz"}>
          <Quiz answers={answers} setAnswers={setAnswers} />
        </div>

        <div hidden={tab !== "life"}>
          <TreeProblem />
        </div>
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        Інтерактивний урок для 8 класу НУШ • Створено за матеріалами підручника
        О. С. Істера «Геометрія 8» (2025)
      </footer>
    </div>
  );
}
