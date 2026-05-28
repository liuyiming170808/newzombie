let ROWS = 5;
let COLS = 9;
const CELL_SIZE = 70;
const NORMAL_STARTING_DIAMONDS = 1000;
const SPECIAL_STARTING_DIAMONDS = 1500;
const FINAL_LEVEL_STARTING_DIAMONDS = 3500;
const MAX_LEVEL = 15;
const CAR_DAMAGE = 15000;
const CAR_SPEED = 140;
const SHORT_LEVEL_DURATION = 120000;
const LONG_LEVEL_DURATION = 300000;
const MAX_PLAYER_PROJECTILES = 450;
const MAX_ACTIVE_BOSS_SUMMONS = 90;
const SUPER_ELECTRIC_DIRECTIONS = [
  { name: "up", angle: -45 },
  { name: "right", angle: 0 },
  { name: "down", angle: 45 }
];

const items = {
  shooter: { name: "豌豆射手", level: 1, cost: 75, hp: 1500, className: "plant-shooter", fireRate: 500, shotPattern: "horizontal", detectRange: 5, damage: 550 },
  ice: { name: "寒冰射手", level: 1, cost: 125, hp: 1400, className: "plant-ice", fireRate: 1000, shotPattern: "horizontal", detectRange: 5, damage: 420, slowDuration: 10000, slowFactor: 0.6 },
  cheese: { name: "芝士射手", level: 2, cost: 175, hp: 1000, className: "plant-cheese", fireRate: 3000, shotPattern: "horizontal", detectRange: 10, damage: 700, stunDuration: 5000 },
  orangeBomb: { name: "橘子炸弹", level: 3, cost: 750, hp: 300, className: "plant-orange-bomb", unlockLevel: 11, explodeDelay: 3000, explosionDamage: 10000, explosionRadius: 2 },
  typhoonIce: { name: "台风冰锥射手", level: 3, cost: 500, hp: 2000, className: "plant-typhoon-ice", unlockLevel: 5, fireRate: 1000, shotPattern: "typhoon", detectRange: Infinity, damage: 500, freezeDuration: 3000 },
  bigNozzle: { name: "大喷嘴", level: 2, cost: 300, hp: 2000, className: "plant-big-nozzle", unlockLevel: 8, fireRate: 2000, shotPattern: "randomFan", detectRange: Infinity, damage: 500 },
  electric: { name: "电流射手", level: 2, cost: 300, hp: 1500, className: "plant-electric", electricDamage: 1500, electricDuration: 5000, electricCooldown: 10000, electricTriggerRange: 3 },
  superElectric: { name: "超级电流射手", level: 4, cost: 200, hp: 1500, className: "plant-super-electric", unlockLevel: 13, electricDamage: 4000, superElectric: true, chainMultiplier: 2, ultimateInterval: 15000, ultimateDamage: 10000, ultimateArea: 4 },
  gatling: { name: "加特林射手", level: 2, cost: 255, hp: 500, className: "plant-gatling", fireRate: 1000 / 12, shotPattern: "horizontal", detectRange: 6, damage: 100 },
  wall: { name: "坚果", level: 1, cost: 125, hp: 3700, className: "plant-wall" },
  tallWall: { name: "高坚果", level: 1, cost: 200, hp: 9000, className: "plant-tall-wall", unlockLevel: 15 },
  steelWall: { name: "钢铁坚果", level: 2, cost: 200, hp: 12000, className: "plant-steel-wall", unlockLevel: 7, reflect: 0.2 },
  mine: { name: "钻石矿", level: 1, cost: 100, hp: 1000, className: "plant-mine", income: 15 },
  bigMine: { name: "大钻石矿", level: 2, cost: 1500, hp: 300, className: "plant-big-mine", income: 65 }
};

const normalZombie = {
  name: "普通僵尸",
  hp: 3400,
  moveInterval: 2000,
  attackDamage: 275,
  attackRate: 1000
};

const bucketZombie = {
  name: "铁桶僵尸",
  hp: 1200,
  moveInterval: 2600,
  attackDamage: 275,
  attackRate: 1000,
  className: "bucket-zombie"
};

const screenDoorZombie = {
  name: "铁门僵尸",
  hp: 3700,
  shieldHp: 1200,
  moveInterval: 1500,
  attackDamage: 275,
  attackRate: 1000,
  className: "screen-door-zombie"
};

const homeworkZombie = {
  name: "作业僵尸",
  hp: 3700,
  shieldHp: 1200,
  moveInterval: 1500,
  attackDamage: 275,
  attackRate: 1000,
  className: "homework-zombie",
  unlockLevel: 7
};

const superScreenDoorZombie = {
  name: "超级铁门僵尸",
  hp: 10000,
  shieldHp: 15000,
  moveInterval: 3500,
  attackDamage: 800,
  attackRate: 1000,
  className: "screen-door-zombie super-screen-door-zombie",
  unlockLevel: 13
};

const gatlingZombie = {
  name: "加特林僵尸",
  hp: 500,
  moveInterval: 3000,
  attackDamage: 50,
  attackRate: 100,
  attackRange: 6,
  summonRate: 1000,
  className: "gatling-zombie",
  unlockLevel: 7
};

const steelWallZombie = {
  name: "钢铁坚果僵尸",
  hp: 13000,
  moveInterval: 2000,
  attackDamage: 500,
  attackRate: 1000,
  className: "steel-wall-zombie",
  unlockLevel: 5
};

const agentZombie = {
  name: "特工僵尸",
  hp: 7000,
  moveInterval: 2500,
  attackDamage: 1000,
  attackRate: 1000,
  attackRange: 5,
  rangedDamage: 500,
  rangedRate: 2000,
  rangedWindup: 1000,
  cheeseHitsRequired: 2,
  cheeseStunDuration: 2000,
  className: "agent-zombie",
  unlockLevel: 12
};

const finalBossZombie = {
  name: "终极Boss",
  hp: 99999,
  className: "final-boss-zombie",
  unlockLevel: 15
};

const plantDex = [
  { type: "cheese", text: "侦测距离10格。发现僵尸后每3秒水平发射一发芝士，单发700伤害，命中本体会让僵尸暂停5秒，血量1000；子弹发出后可飞到草坪尽头。" },
  { type: "orangeBomb", text: "第11关解锁，三级植物，价格750钻石。种下3秒后爆炸，对5×5范围内僵尸造成10000伤害。" },
  { type: "typhoonIce", text: "第5关解锁，三级植物。全场侦测僵尸后，每秒向5个方向螺旋发射10颗冰锥，每个方向2颗，每颗子弹造成500伤害并冻结3秒，血量2000，价格500钻石。" },
  { type: "bigNozzle", text: "第8关解锁，二级植物，价格300钻石，血量2000。每隔2秒随机往5个方向发射子弹，每个方向15颗，单发500伤害。" },
  { type: "electric", text: "二级植物，价格300钻石，血量1500。释放贯穿一整行的电流5秒，电流命中的僵尸每秒掉1500血；结束后冷却10秒，冷却好后点击它或僵尸进入3格内会再次释放。" },
  { type: "superElectric", text: "第13关解锁，四级植物，价格200钻石，血量1500。朝右上、正右、右下三个方向持续发射电流，命中的僵尸每秒掉4000血；电流经过另一个超级电流射手后，后续伤害翻倍，可多次串联；每15秒划过一道闪电，击中位置4×4范围内僵尸掉10000血。" },
  { type: "shooter", text: "侦测距离5格。发现同一行僵尸后每秒两发，单发550伤害，血量1500；子弹发出后可飞到草坪尽头。" },
  { type: "ice", text: "侦测距离5格。发现同一行僵尸后每秒一发，单发420伤害，并使僵尸减速10秒。" },
  { type: "gatling", text: "侦测距离6格。发现同一行僵尸后每秒12发，单发100伤害，血量500，价格255钻石。" },
  { type: "wall", text: "防御植物，血量3700。" },
  { type: "tallWall", text: "第15关解锁，血量9000，价格200钻石。" },
  { type: "steelWall", text: "第7关解锁，血量12000，被攻击时反弹20%伤害。" },
  { type: "mine", text: "每秒产出15钻石，血量1000。" },
  { type: "bigMine", text: "每秒产出65钻石，血量300，价格1500钻石。" }
];

const requiredPlantDex = [
  { type: "shooter", text: "侦测距离5格。发现同一行僵尸后每秒两发，单发550伤害，血量1500；子弹发出后可飞到草坪尽头。" },
  { type: "ice", text: "侦测距离5格。发现同一行僵尸后每秒一发，单发420伤害，并使僵尸减速10秒。" },
  { type: "typhoonIce", text: "第5关解锁，三级植物。全场侦测僵尸后，每秒向5个方向螺旋发射10颗冰锥，每个方向2颗，每颗子弹造成500伤害并冻结3秒，血量2000，价格500钻石。" },
  { type: "bigNozzle", text: "第8关解锁，二级植物，价格300钻石，血量2000。每隔2秒随机往5个方向发射子弹，每个方向15颗，单发500伤害。" },
  { type: "electric", text: "二级植物，价格300钻石，血量1500。释放贯穿一整行的电流5秒，电流命中的僵尸每秒掉1500血；结束后冷却10秒，冷却好后点击它或僵尸进入3格内会再次释放。" },
  { type: "superElectric", text: "第13关解锁，四级植物，价格200钻石，血量1500。朝右上、正右、右下三个方向持续发射电流，命中的僵尸每秒掉4000血；电流经过另一个超级电流射手后，后续伤害翻倍，可多次串联；每15秒划过一道闪电，击中位置4×4范围内僵尸掉10000血。" },
  { type: "cheese", text: "侦测距离10格。发现僵尸后每3秒水平发射一发芝士，单发700伤害，命中本体会让僵尸暂停5秒，血量1000；子弹发出后可飞到草坪尽头。" },
  { type: "orangeBomb", text: "第11关解锁，三级植物，价格750钻石。种下3秒后爆炸，对5×5范围内僵尸造成10000伤害。" },
  { type: "gatling", text: "侦测距离6格。发现同一行僵尸后每秒12发，单发100伤害，血量500，价格255钻石。" },
  { type: "wall", text: "防御植物，血量3700。" },
  { type: "tallWall", text: "第15关解锁，血量9000，价格200钻石。" },
  { type: "steelWall", text: "第7关解锁，血量12000，被攻击时反弹20%伤害。" },
  { type: "mine", text: "每秒产出15钻石，血量1000。" },
  { type: "bigMine", text: "每秒产出65钻石，血量300，价格1500钻石。" }
];

const zombieTypes = {
  normal: normalZombie,
  bucket: bucketZombie,
  screen: screenDoorZombie,
  homework: homeworkZombie,
  superScreen: superScreenDoorZombie,
  gatling: gatlingZombie,
  steelWall: steelWallZombie,
  agent: agentZombie,
  finalBoss: finalBossZombie
};

const zombieDex = [
  { type: "normal", text: "普通僵尸，血量3400，每2秒移动一格。" },
  { type: "bucket", text: "铁桶僵尸，血量1200，移动更慢。" },
  { type: "screen", text: "第15关出现，铁门1200血，本体3700血。" },
  { type: "homework", text: "第7关出现，作业1200血，本体3700血。芝士会先打掉作业，作业掉了以后才会暂停本体。" },
  { type: "superScreen", text: "第13关出现，铁门15000血，本体10000血，每3.5秒移动一格，近战每秒造成800伤害。" },
  { type: "gatling", text: "第7关出现，射程6格，每秒10发，每秒召唤铁桶僵尸。" },
  { type: "steelWall", text: "第5关出现，血量13000，每2秒移动一格，近战每秒造成500伤害。" },
  { type: "agent", text: "第12关出现，血量7000，每2.5秒移动一格。5格内投飞镖，准备1秒，2秒一次，每发500伤害；贴近后每秒造成1000伤害。需要同时被两发芝士命中才会暂停。" },
  { type: "finalBoss", text: "第15关出现，血量99999。防御解除前无敌，会召唤大量僵尸；不击败它第15关不会结束。" }
];

const requiredZombieDex = [
  { type: "normal", text: "普通僵尸，血量3400，每2秒移动一格。" },
  { type: "bucket", text: "铁桶僵尸，血量1200，移动更慢。" },
  { type: "steelWall", text: "第5关出现，血量13000，每2秒移动一格，近战每秒造成500伤害。" },
  { type: "homework", text: "第7关出现，作业1200血，本体3700血。芝士会先打掉作业，作业掉了以后才会暂停本体。" },
  { type: "gatling", text: "第7关出现，射程6格，每秒10发，每秒召唤铁桶僵尸。" },
  { type: "agent", text: "第12关出现，血量7000，每2.5秒移动一格。5格内投飞镖，准备1秒，2秒一次，每发500伤害；贴近后每秒造成1000伤害。需要同时被两发芝士命中才会暂停。" },
  { type: "superScreen", text: "第13关出现，铁门15000血，本体10000血，每3.5秒移动一格，近战每秒造成800伤害。" },
  { type: "finalBoss", text: "第15关出现，血量99999。防御解除前无敌，会召唤大量僵尸；不击败它第15关不会结束。" },
  { type: "screen", text: "第15关出现，铁门1200血，本体3700血。" }
];

function renderDex() {
  ensureDexEntries();
  dexLevel.textContent = `第一大关第${state.level}关`;
  dexLevelText.textContent = `当前：第一大关第${state.level}关`;
  renderDexLoadout();
  plantDexEl.innerHTML = requiredPlantDex
    .map(renderPlantDexCard)
    .join("");

  zombieDexEl.innerHTML = requiredZombieDex
    .map(renderZombieDexCard)
    .join("");
}

function ensureDexEntries() {
  items.cheese.level = 2;
  requiredPlantDex.forEach((entry) => {
    if (!plantDex.some((plant) => plant.type === entry.type)) plantDex.push(entry);
  });
  const order = new Map(requiredPlantDex.map((entry, index) => [entry.type, index]));
  plantDex.sort((a, b) => (order.get(a.type) ?? 999) - (order.get(b.type) ?? 999));
  requiredZombieDex.forEach((entry) => {
    if (!zombieDex.some((zombie) => zombie.type === entry.type)) zombieDex.push(entry);
  });
  const zombieOrder = new Map(requiredZombieDex.map((entry, index) => [entry.type, index]));
  zombieDex.sort((a, b) => (zombieOrder.get(a.type) ?? 999) - (zombieOrder.get(b.type) ?? 999));
}

function renderPlantDexCard({ type, text }) {
  const item = items[type];
  const locked = !isItemUnlocked(type);
  const selected = state.loadout.includes(type);
  const unlockText = item.unlockLevel ? `第${item.unlockLevel}关解锁` : "第1关解锁";
  const lockedText = locked && selected ? ` 第${item.unlockLevel}关后可以种植。` : "";
  const unavailableText = locked && !selected ? " 当前关卡还不能携带。" : "";
  return `<article class="dex-card ${locked && !selected ? "is-unknown" : ""} ${selected ? "is-selected" : ""}" data-plant="${type}">
    ${selected ? `<button class="dex-remove-button" type="button" data-remove-plant="${type}" aria-label="从物品栏删除${item.name}">删除</button>` : ""}
    <span class="item-icon ${iconClassForPlant(type)}"></span>
    <strong>${item.name}</strong>
    <em>${item.level}级植物</em>
    <span class="dex-unlock">${unlockText}</span>
    <p>${text}${selected ? " 已带上。" : ""}${lockedText}${unavailableText}</p>
  </article>`;
}

function renderZombieDexCard({ type, text }) {
  const zombie = zombieTypes[type];
  const seen = state.seenZombies.has(type) || zombie.unlockLevel === undefined || state.level >= zombie.unlockLevel;
  const levelText = zombie.unlockLevel ? `第${zombie.unlockLevel}关出现` : "第1关出现";
  return `<article class="dex-card ${seen ? "" : "is-unknown"}">
    <span class="dex-zombie ${zombie.className || ""}"></span>
    <strong>${zombie.name}</strong>
    <em>${levelText}</em>
    <span class="dex-unlock">${levelText}</span>
    <p>${text}${seen ? "" : " 还没有在当前进度出现。"}</p>
  </article>`;
}

function renderDexLoadout() {
  dexLoadoutEl.innerHTML = Array.from({ length: 10 }, (_, index) => {
      const type = state.loadout[index];
      if (!type) {
        return `<div class="dex-loadout-card is-empty" aria-label="空物品栏格"></div>`;
      }
      const item = items[type];
      const locked = !isItemUnlocked(type);
      return `<button class="dex-loadout-card ${type === state.selected ? "is-selected" : ""}" type="button" data-item="${type}">
        <span class="item-icon ${iconClassForPlant(type)}"></span>
        <span>${item.name}</span>
        <small>${item.level}级${locked ? ` · 第${item.unlockLevel}关` : ""}</small>
      </button>`;
    })
    .join("");
}

function iconClassForPlant(type) {
  return {
    shooter: "shooter-icon",
    ice: "ice-icon",
    cheese: "cheese-icon",
    orangeBomb: "orange-bomb-icon",
    typhoonIce: "typhoon-ice-icon",
    bigNozzle: "big-nozzle-icon",
    electric: "electric-icon",
    superElectric: "super-electric-icon",
    gatling: "gatling-icon",
    wall: "wall-icon",
    tallWall: "tall-wall-icon",
    steelWall: "steel-wall-icon",
    mine: "mine-icon",
    bigMine: "big-mine-icon"
  }[type];
}

const state = {
  running: false,
  ended: false,
  paused: false,
  pausedAt: 0,
  preLevelDex: false,
  level: 1,
  lastWon: false,
  diamonds: NORMAL_STARTING_DIAMONDS,
  selected: "shooter",
  loadout: ["shooter", "ice", "cheese", "typhoonIce", "electric", "superElectric", "wall", "mine"],
  plants: [],
  zombies: [],
  projectiles: [],
  enemyProjectiles: [],
  boss: null,
  cars: [],
  usedCars: new Set(),
  fallingDiamonds: [],
  spawnPlan: [],
  spawned: 0,
  totalZombies: 0,
  lastTime: 0,
  nextDiamondAt: 0,
  nextIncomeAt: 0,
  waveText: "",
  lastWaveLabel: "",
  waveBannerTimer: null,
  seenZombies: new Set(),
  animationId: null
};

const field = document.querySelector("#field");
const fieldWrap = document.querySelector(".field-wrap");
const stackLayer = document.querySelector("#stackLayer");
const shop = document.querySelector(".shop");
const shopCards = document.querySelector("#shopCards");
const projectileLayer = document.querySelector("#projectileLayer");
const carLayer = document.querySelector("#carLayer");
const diamondLayer = document.querySelector("#diamondLayer");
const diamondCount = document.querySelector("#diamondCount");
const zombieCount = document.querySelector("#zombieCount");
const levelCount = document.querySelector("#levelCount");
const statusText = document.querySelector("#statusText");
const progressFill = document.querySelector("#progressFill");
const waveBanner = document.querySelector("#waveBanner");
const encyclopediaButton = document.querySelector("#encyclopediaButton");
const levelSelectButton = document.querySelector("#levelSelectButton");
const levelSelectPanel = document.querySelector("#levelSelectPanel");
const levelSelectClose = document.querySelector("#levelSelectClose");
const levelSelectGrid = document.querySelector("#levelSelectGrid");
const encyclopediaPanel = document.querySelector("#encyclopediaPanel");
const encyclopediaClose = document.querySelector("#encyclopediaClose");
const dexLevel = document.querySelector("#dexLevel");
const dexLevelText = document.querySelector("#dexLevelText");
const plantDexEl = document.querySelector("#plantDex");
const zombieDexEl = document.querySelector("#zombieDex");
const dexLoadoutEl = document.querySelector("#dexLoadout");
const pauseButton = document.querySelector("#pauseButton");
const shovelTool = document.querySelector("#shovelTool");
const glassTool = document.querySelector("#glassTool");
const shopShovelTool = document.querySelector("#shopShovelTool");
const shopGlassTool = document.querySelector("#shopGlassTool");
const startButton = document.querySelector("#startButton");
const overlay = document.querySelector("#overlay");
const overlayButton = document.querySelector("#overlayButton");
let shopButtons = [];

const dragState = {
  active: false,
  item: null,
  ghost: null,
  source: null,
  moved: false,
  mode: null,
  plantId: null,
  fromDex: false
};
let movingPlantId = null;
let suppressNextFieldClick = false;
let suppressNextDexClick = false;

function makeGrid() {
  resizeFieldGrid();
  field.innerHTML = "";
  stackLayer.innerHTML = "";
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const cell = document.createElement("button");
      cell.className = "cell";
      cell.type = "button";
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.setAttribute("aria-label", `第 ${row + 1} 行第 ${col + 1} 列`);
      field.appendChild(cell);
    }
  }
  makeCarButtons();
}

function resizeFieldGrid() {
  const playRect = fieldWrap.parentElement.getBoundingClientRect();
  const rect = fieldWrap.getBoundingClientRect();
  const availableWidth = Math.max(CELL_SIZE, playRect.width);
  const availableHeight = Math.max(CELL_SIZE, window.innerHeight - rect.top - 58);
  const visibleCols = Math.max(1, Math.floor(availableWidth / CELL_SIZE));
  COLS = visibleCols;
  ROWS = Math.max(5, Math.floor(availableHeight / CELL_SIZE));
  syncBattleLayers();
}

function battlefieldWidth() {
  return COLS * CELL_SIZE;
}

function battlefieldHeight() {
  return ROWS * CELL_SIZE;
}

function syncBattleLayers() {
  const width = `${battlefieldWidth()}px`;
  const height = `${battlefieldHeight()}px`;
  fieldWrap.style.width = width;
  fieldWrap.style.height = height;
  fieldWrap.style.minHeight = height;
  [field, stackLayer, projectileLayer, carLayer].forEach((layer) => {
    layer.style.width = width;
    layer.style.height = height;
  });
  field.style.gridTemplateColumns = `repeat(${COLS}, ${CELL_SIZE}px)`;
  field.style.gridTemplateRows = `repeat(${ROWS}, ${CELL_SIZE}px)`;
}

function makeCarButtons() {
  carLayer.innerHTML = "";
  for (let row = 0; row < ROWS; row += 1) {
    const button = document.createElement("button");
    button.className = "car-button";
    button.type = "button";
    button.dataset.row = row;
    button.setAttribute("aria-label", `第 ${row + 1} 行放车`);
    button.textContent = "车";
    const pos = positionFor(row, 0);
    button.style.top = `${pos.y}px`;
    carLayer.appendChild(button);
  }
}

function cellSize() {
  const rect = field.getBoundingClientRect();
  return {
    width: rect.width / COLS,
    height: rect.height / ROWS,
    left: rect.left,
    top: rect.top
  };
}

function positionFor(row, col) {
  const size = cellSize();
  return {
    x: size.width * (col + 0.5),
    y: size.height * (row + 0.5)
  };
}

function updateHud() {
  diamondCount.textContent = state.diamonds;
  levelCount.textContent = `1-${state.level}`;
  const bossRemaining = state.boss && !state.boss.dead ? 1 : 0;
  const remaining = state.totalZombies - state.spawned + state.zombies.length + bossRemaining;
  zombieCount.textContent = Math.max(0, remaining);
  const duration = getLevelDuration();
  const progressNow = state.paused ? state.pausedAt : performance.now();
  const elapsed = state.running ? Math.min(duration, progressNow - state.startedAt) : 0;
  progressFill.style.width = `${(elapsed / duration) * 100}%`;

  shopButtons.forEach((button) => {
    const type = button.dataset.item;
    const locked = !isItemUnlocked(type);
    button.classList.toggle("is-selected", type === state.selected);
    button.classList.toggle("is-locked", false);
    button.classList.toggle("is-unavailable", false);
    button.title = locked ? `第${items[type].unlockLevel}关解锁` : "";
  });
}

function getLevelDuration() {
  return state.level >= 5 ? LONG_LEVEL_DURATION : SHORT_LEVEL_DURATION;
}

function getStartingDiamonds() {
  if (state.level === MAX_LEVEL) return FINAL_LEVEL_STARTING_DIAMONDS;
  return state.level === MAX_LEVEL ? SPECIAL_STARTING_DIAMONDS : NORMAL_STARTING_DIAMONDS;
}

function renderShop() {
  shopCards.innerHTML = state.loadout.map((type) => {
    const item = items[type];
    return `<button class="shop-card" type="button" data-item="${type}">
      <span class="item-icon ${iconClassForPlant(type)}"></span>
      <span class="item-name">${item.name}</span>
      <span class="item-level">${item.level}级</span>
      <span class="item-cost">${item.cost}</span>
    </button>`;
  }).join("");
  shopButtons = [...document.querySelectorAll(".shop-card")];
  bindShopButtons();
}

function bindShopButtons() {
  shopButtons.forEach((button) => {
    button.addEventListener("click", () => selectItem(button.dataset.item));
    button.addEventListener("pointerdown", (event) => startCardDrag(event, button));
    button.addEventListener("mousedown", (event) => startCardDrag(event, button));
    button.addEventListener("touchstart", (event) => startCardDrag(event, button), { passive: false });
  });
}

function isItemUnlocked(type) {
  return type === "typhoonIce" || !items[type].unlockLevel || state.level >= items[type].unlockLevel;
}

function setStatus(text) {
  statusText.textContent = text;
}

function selectItem(type) {
  if (!isItemUnlocked(type)) {
    setStatus(`${items[type].name} 第${items[type].unlockLevel}关解锁`);
    return;
  }
  state.selected = type;
  updateHud();
}

function addToLoadout(type) {
  if (!items[type] || !isItemUnlocked(type)) {
    setStatus("这个植物还没有解锁");
    return;
  }
  if (state.loadout.includes(type)) {
    state.selected = type;
    setStatus(`${items[type].name} 已在物品栏`);
    updateHud();
    if (encyclopediaPanel.classList.contains("is-visible")) renderDex();
    return;
  }
  if (state.loadout.length >= 10) {
    setStatus("最多只能带10种植物");
    return;
  }
  state.loadout.push(type);
  state.selected = type;
  renderShop();
  updateHud();
  if (encyclopediaPanel.classList.contains("is-visible")) renderDex();
  setStatus(`${items[type].name} 加入物品栏`);
}

function removeFromLoadout(type) {
  if (!state.loadout.includes(type)) return;
  state.loadout = state.loadout.filter((item) => item !== type);
  if (state.selected === type) {
    state.selected = state.loadout[0] || "";
  }
  renderShop();
  updateHud();
  if (encyclopediaPanel.classList.contains("is-visible")) renderDex();
  setStatus(`${items[type].name} 已从物品栏撤下`);
}

function toggleDexPlant(type) {
  if (state.loadout.includes(type)) {
    removeFromLoadout(type);
    return;
  }
  addToLoadout(type);
}

function plantAt(row, col) {
  return [...state.plants].reverse().find((plant) => plant.row === row && plant.col === col);
}

function plantsAt(row, col) {
  return state.plants.filter((plant) => plant.row === row && plant.col === col);
}

function updatePlantPosition(plant) {
  const pos = positionFor(plant.row, plant.col);
  plant.el.style.left = `${pos.x}px`;
  plant.el.style.top = `${pos.y}px`;
  plant.el.style.zIndex = String(4 + plantsAt(plant.row, plant.col).findIndex((item) => item.id === plant.id));
}

function refreshPlantStack(row, col) {
  const stack = plantsAt(row, col);
  stack.forEach(updatePlantPosition);
  const cell = field.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
  if (cell) cell.dataset.stackCount = stack.length > 1 ? `×${stack.length}` : "";
  const badgeId = `stack-${row}-${col}`;
  let badge = stackLayer.querySelector(`[data-stack-badge="${badgeId}"]`);
  if (stack.length <= 1) {
    badge?.remove();
    return;
  }
  const pos = positionFor(row, col);
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "stack-badge";
    badge.dataset.stackBadge = badgeId;
    stackLayer.appendChild(badge);
  }
  badge.textContent = `×${stack.length}`;
  badge.style.left = `${pos.x + 17}px`;
  badge.style.top = `${pos.y - 27}px`;
}

function clearMovingPlant() {
  if (!movingPlantId) return;
  const plant = state.plants.find((item) => item.id === movingPlantId);
  if (plant) plant.el.classList.remove("is-move-ready");
  movingPlantId = null;
}

function removePlant(row, col) {
  const plant = plantAt(row, col);
  if (!plant) return false;
  endElectricBeam(plant);
  plant.el.remove();
  state.plants = state.plants.filter((item) => item.id !== plant.id);
  if (movingPlantId === plant.id) movingPlantId = null;
  refreshPlantStack(row, col);
  setStatus(`${items[plant.type].name} 已撤下`);
  updateHud();
  return true;
}

function placePlant(row, col, type = state.selected) {
  if (!state.running || state.ended) return;

  const item = items[type];
  if (!item) {
    setStatus("先选择一种植物");
    return;
  }
  if (!isItemUnlocked(type)) {
    setStatus(`${item.name} 第${item.unlockLevel}关解锁`);
    return;
  }
  if (state.diamonds < item.cost) {
    setStatus(`钻石不够，还差 ${item.cost - state.diamonds}`);
    return;
  }

  state.diamonds -= item.cost;
  const pos = positionFor(row, col);
  const el = document.createElement("div");
  el.className = `unit ${item.className}`;
  el.dataset.plantId = "";
  el.style.left = `${pos.x}px`;
  el.style.top = `${pos.y}px`;
  el.innerHTML = `${type === "electric" || type === "superElectric" ? '<span class="electric-mark"></span>' : ""}<span class="plant-hp"><span></span></span>`;
  field.appendChild(el);

  const plantedAt = performance.now();
  const plant = {
    id: crypto.randomUUID(),
    type,
    row,
    col,
    hp: item.hp,
    maxHp: item.hp,
    plantedAt,
    lastShotAt: item.shotPattern ? plantedAt - item.fireRate : plantedAt,
    electricActiveUntil: 0,
    electricCooldownUntil: 0,
    electricNextDamageAt: 0,
    electricBeamEl: null,
    electricBeamEls: [],
    superUltimateAt: item.ultimateInterval ? plantedAt + item.ultimateInterval : 0,
    el
  };
  el.dataset.plantId = plant.id;
  state.plants.push(plant);
  refreshPlantStack(row, col);
  setStatus(`${item.name} 已就位`);
  updateHud();
}

function movePlantTo(plant, row, col) {
  if (state.diamonds < 100) {
    setStatus(`移动植物需要100钻石，还差 ${100 - state.diamonds}`);
    return false;
  }
  const oldRow = plant.row;
  const oldCol = plant.col;
  state.diamonds -= 100;
  plant.row = row;
  plant.col = col;
  state.plants = state.plants.filter((item) => item.id !== plant.id);
  state.plants.push(plant);
  updatePlantPosition(plant);
  refreshPlantStack(oldRow, oldCol);
  refreshPlantStack(row, col);
  clearMovingPlant();
  setStatus(`${items[plant.type].name} 已移动，花费100钻石`);
  updateHud();
  return true;
}

function distributeWeighted(total, weights) {
  if (total <= 0) return weights.map(() => 0);
  const sum = weights.reduce((acc, weight) => acc + weight, 0);
  const exact = weights.map((weight) => (total * weight) / sum);
  const counts = exact.map(Math.floor);
  let remaining = total - counts.reduce((acc, count) => acc + count, 0);
  exact
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction)
    .forEach(({ index }) => {
      if (remaining <= 0) return;
      counts[index] += 1;
      remaining -= 1;
    });
  return counts;
}

function buildSpawnPlan() {
  const plan = [];
  const duration = getLevelDuration();
  const durationScale = duration / SHORT_LEVEL_DURATION;
  const waveLabels = ["第一波", "第二波", "第三波", "第四波", "最后一波"];
  const waveStarts = [1200, duration * 0.22, duration * 0.43, duration * 0.63, duration * 0.82].map(Math.round);
  let normalCount = Math.round((34 + state.level * 5) * durationScale);
  let bucketCount = Math.round(Math.min(36, 8 + Math.floor(state.level * 1.8)) * durationScale);
  let screenCount = state.level >= 7 ? Math.round(30 * durationScale) : 0;
  let homeworkCount = state.level >= 7 ? Math.round(24 * durationScale) : 0;
  let superScreenCount = state.level >= 13 ? Math.min(8, 1 + Math.floor((state.level - 13) * 1.4)) : 0;
  let gatlingCount = state.level >= 7 ? Math.min(12, 1 + Math.floor((state.level - 7) * 0.8)) : 0;
  let steelWallCount = state.level >= 5 ? Math.min(10, 1 + Math.floor((state.level - 5) * 0.75)) : 0;
  let agentCount = state.level >= 12 ? Math.min(10, 1 + Math.floor((state.level - 12) * 1.2)) : 0;
  if (state.level >= 5) {
    let totalCount = normalCount + bucketCount + screenCount + homeworkCount + superScreenCount + gatlingCount + steelWallCount + agentCount;
    let missing = Math.max(0, 300 - totalCount);
    const addTo = (key, amount) => {
      if (amount <= 0) return;
      if (key === "bucket") bucketCount += amount;
      if (key === "steelWall") steelWallCount += amount;
      if (key === "gatling") gatlingCount += amount;
      if (key === "agent") agentCount += amount;
      if (key === "superScreen") superScreenCount += amount;
      if (key === "screen") screenCount += amount;
      if (key === "homework") homeworkCount += amount;
      missing -= amount;
    };
    const normalRoom = Math.max(0, Math.floor(300 * 0.2) - normalCount);
    const normalAdd = Math.min(missing, normalRoom);
    normalCount += normalAdd;
    missing -= normalAdd;
    const unlockedPool = ["bucket", "steelWall"];
    if (state.level >= 7) unlockedPool.push("gatling");
    if (state.level >= 7) unlockedPool.push("screen");
    if (state.level >= 7) unlockedPool.push("homework");
    if (state.level >= 12) unlockedPool.push("agent");
    if (state.level >= 13) unlockedPool.push("superScreen");
    let poolIndex = 0;
    while (missing > 0) {
      const amount = Math.ceil(missing / unlockedPool.length);
      addTo(unlockedPool[poolIndex % unlockedPool.length], Math.min(missing, amount));
      poolIndex += 1;
    }
    totalCount = normalCount + bucketCount + screenCount + homeworkCount + superScreenCount + gatlingCount + steelWallCount + agentCount;
    let normalOverflow = Math.max(0, normalCount - Math.floor(totalCount * 0.2));
    poolIndex = 0;
    while (normalOverflow > 0) {
      const key = unlockedPool[poolIndex % unlockedPool.length];
      normalCount -= 1;
      if (key === "bucket") bucketCount += 1;
      if (key === "steelWall") steelWallCount += 1;
      if (key === "gatling") gatlingCount += 1;
      if (key === "agent") agentCount += 1;
      if (key === "superScreen") superScreenCount += 1;
      if (key === "screen") screenCount += 1;
      if (key === "homework") homeworkCount += 1;
      normalOverflow -= 1;
      poolIndex += 1;
    }
    totalCount = normalCount + bucketCount + screenCount + homeworkCount + superScreenCount + gatlingCount + steelWallCount + agentCount;
    const steelWallTarget = Math.ceil(totalCount * 0.45);
    let steelWallMissing = Math.max(0, steelWallTarget - steelWallCount);
    while (steelWallMissing > 0) {
      const canTakeNormal = normalCount > Math.floor(totalCount * 0.2);
      if (canTakeNormal) {
        normalCount -= 1;
      } else if (bucketCount > 0) {
        bucketCount -= 1;
      } else if (gatlingCount > 0) {
        gatlingCount -= 1;
      } else if (agentCount > 0) {
        agentCount -= 1;
      } else if (superScreenCount > 0) {
        superScreenCount -= 1;
      } else if (screenCount > 0) {
        screenCount -= 1;
      } else if (homeworkCount > 0) {
        homeworkCount -= 1;
      } else {
        normalCount = Math.max(0, normalCount - 1);
      }
      steelWallCount += 1;
      steelWallMissing -= 1;
    }
    if (state.level >= 13) {
      totalCount = normalCount + bucketCount + screenCount + homeworkCount + superScreenCount + gatlingCount + steelWallCount + agentCount;
      let superScreenMissing = Math.max(0, Math.ceil(totalCount * 0.3) - superScreenCount);
      while (superScreenMissing > 0) {
        const canTakeNormal = normalCount > Math.floor(totalCount * 0.2);
        if (canTakeNormal) {
          normalCount -= 1;
        } else if (bucketCount > 0) {
          bucketCount -= 1;
        } else if (gatlingCount > 0) {
          gatlingCount -= 1;
        } else if (agentCount > 0) {
          agentCount -= 1;
        } else if (steelWallCount > steelWallTarget) {
          steelWallCount -= 1;
        } else if (screenCount > 0) {
          screenCount -= 1;
        } else if (homeworkCount > 0) {
          homeworkCount -= 1;
        } else {
          normalCount = Math.max(0, normalCount - 1);
        }
        superScreenCount += 1;
        superScreenMissing -= 1;
      }
    }
    const raiseSpecialCount = (key, targetRatio) => {
      totalCount = normalCount + bucketCount + screenCount + homeworkCount + superScreenCount + gatlingCount + steelWallCount + agentCount;
      let missingSpecial = Math.max(0, Math.ceil(totalCount * targetRatio) - (key === "gatling" ? gatlingCount : agentCount));
      while (missingSpecial > 0) {
        const canTakeNormal = normalCount > Math.floor(totalCount * 0.2);
        if (canTakeNormal) {
          normalCount -= 1;
        } else if (bucketCount > 0) {
          bucketCount -= 1;
        } else if (screenCount > 0) {
          screenCount -= 1;
        } else if (homeworkCount > 0) {
          homeworkCount -= 1;
        } else if (steelWallCount > steelWallTarget) {
          steelWallCount -= 1;
        } else if (superScreenCount > (state.level >= 13 ? Math.ceil(totalCount * 0.3) : 0)) {
          superScreenCount -= 1;
        } else {
          normalCount = Math.max(0, normalCount - 1);
        }
        if (key === "gatling") gatlingCount += 1;
        if (key === "agent") agentCount += 1;
        missingSpecial -= 1;
      }
    };
    if (state.level >= 7) raiseSpecialCount("gatling", 0.12);
    if (state.level >= 12) raiseSpecialCount("agent", 0.12);
  }
  const normalByWave = distributeWeighted(normalCount, [1, 1, 1.15, 1.2, 1.9]);
  const bucketByWave = distributeWeighted(bucketCount, [0.8, 1, 1.1, 1.3, 2]);
  const screenByWave = distributeWeighted(screenCount, [0.6, 0.8, 1, 1.2, 2.2]);
  const homeworkByWave = distributeWeighted(homeworkCount, [0.6, 0.8, 1, 1.2, 2.2]);
  const superScreenByWave = distributeWeighted(superScreenCount, [0.5, 0.7, 0.9, 1.1, 2.4]);
  const gatlingByWave = distributeWeighted(gatlingCount, [0, 0.7, 1, 1.2, 2.1]);
  const steelWallByWave = distributeWeighted(steelWallCount, [0.7, 0.8, 1, 1.2, 2.2]);
  const agentByWave = distributeWeighted(agentCount, [0, 0.4, 0.8, 1.1, 2.5]);

  const waves = waveLabels.map((label, index) => ({
    normal: normalByWave[index],
    bucket: bucketByWave[index],
    screen: screenByWave[index],
    homework: homeworkByWave[index],
    superScreen: superScreenByWave[index],
    gatling: gatlingByWave[index],
    steelWall: steelWallByWave[index],
    agent: agentByWave[index],
    start: waveStarts[index],
    end: index === waveLabels.length - 1 ? duration - 6000 : waveStarts[index + 1] - 3500,
    label
  }));

  waves.forEach((wave) => {
    const waveZombies = [
      ...Array.from({ length: wave.normal }, () => ({ ...normalZombie, type: "normal" })),
      ...Array.from({ length: wave.bucket }, () => ({ ...bucketZombie, type: "bucket" })),
      ...Array.from({ length: wave.screen }, () => ({ ...screenDoorZombie, type: "screen" })),
      ...Array.from({ length: wave.homework }, () => ({ ...homeworkZombie, type: "homework" })),
      ...Array.from({ length: wave.superScreen }, () => ({ ...superScreenDoorZombie, type: "superScreen" })),
      ...Array.from({ length: wave.gatling }, () => ({ ...gatlingZombie, type: "gatling" })),
      ...Array.from({ length: wave.steelWall }, () => ({ ...steelWallZombie, type: "steelWall" })),
      ...Array.from({ length: wave.agent }, () => ({ ...agentZombie, type: "agent" }))
    ].sort(() => Math.random() - 0.5);

    waveZombies.forEach((zombieConfig, index) => {
      const windowLength = Math.max(1000, wave.end - wave.start);
      const spread = waveZombies.length <= 1 ? 0 : windowLength / (waveZombies.length - 1);
      plan.push({
        at: wave.start + spread * index,
        row: Math.floor(Math.random() * ROWS),
        wave: wave.label,
        type: zombieConfig.type,
        name: zombieConfig.name,
        hp: zombieConfig.hp,
        shieldHp: zombieConfig.shieldHp || 0,
        moveInterval: zombieConfig.moveInterval,
        attackDamage: zombieConfig.attackDamage,
        attackRate: zombieConfig.attackRate,
        attackRange: zombieConfig.attackRange || 0,
        rangedDamage: zombieConfig.rangedDamage || zombieConfig.attackDamage,
        rangedRate: zombieConfig.rangedRate || zombieConfig.attackRate,
        rangedWindup: zombieConfig.rangedWindup || 0,
        summonRate: zombieConfig.summonRate || 0,
        cheeseHitsRequired: zombieConfig.cheeseHitsRequired || 1,
        cheeseStunDuration: zombieConfig.cheeseStunDuration || 0,
        className: zombieConfig.className || ""
      });
    });
  });
  return plan;
}

function spawnZombie(config, options = {}) {
  const size = cellSize();
  const el = document.createElement("div");
  el.className = `zombie ${config.className}`.trim();
  el.setAttribute("aria-label", config.name);
  el.innerHTML = '<span class="hp"><span></span></span><span class="eyes"></span><span class="door-shield"></span><span class="ice-shell"></span>';
  field.appendChild(el);

  const zombie = {
    id: crypto.randomUUID(),
    row: config.row,
    type: config.type,
    col: options.col ?? COLS - 1,
    targetCol: options.col ?? COLS - 1,
    fromX: size.width * ((options.col ?? COLS - 1) + 0.5),
    targetX: size.width * ((options.col ?? COLS - 1) + 0.5),
    x: size.width * ((options.col ?? COLS - 1) + 0.5),
    y: size.height * (config.row + 0.5),
    hp: config.hp,
    maxHp: config.hp,
    shieldHp: config.shieldHp,
    maxShieldHp: config.shieldHp,
    moveInterval: config.moveInterval,
    moveCooldown: config.moveInterval,
    moveElapsed: config.moveInterval,
    attackDamage: config.attackDamage,
    attackRate: config.attackRate,
    attackRange: config.attackRange || 0,
    rangedDamage: config.rangedDamage || config.attackDamage,
    rangedRate: config.rangedRate || config.attackRate,
    rangedWindup: config.rangedWindup || 0,
    rangedWindupLeft: 0,
    rangedTargetId: null,
    summonRate: config.summonRate || 0,
    summonCooldown: config.summonRate || 0,
    cheeseHitsRequired: config.cheeseHitsRequired || 1,
    cheeseStunDuration: config.cheeseStunDuration || 0,
    cheeseHitCount: 0,
    cheeseHitWindowUntil: 0,
    bossSummon: Boolean(config.bossSummon),
    wave: config.wave,
    slowedUntil: 0,
    stunnedUntil: 0,
    frozenUntil: 0,
    biteCooldown: 0,
    el
  };
  if (options.col !== undefined) {
    zombie.moveElapsed = zombie.moveInterval;
  }
  state.seenZombies.add(config.type || "normal");
  state.waveText = config.wave;
  if (!options.silent && state.lastWaveLabel !== config.wave) {
    showWaveBanner(config.wave === "最后一波" ? "最后一波" : "僵尸正在来袭");
    state.lastWaveLabel = config.wave;
  }
  if (!options.silent) setStatus(`${config.wave}：${config.name} 出现了`);
  state.zombies.push(zombie);
}

function spawnFinalBoss() {
  const el = document.createElement("div");
  el.className = "final-boss is-shielded";
  el.setAttribute("aria-label", finalBossZombie.name);
  el.innerHTML = '<span class="boss-shield"></span><span class="boss-core"></span>';
  field.appendChild(el);
  const boss = {
    id: crypto.randomUUID(),
    hp: finalBossZombie.hp,
    maxHp: finalBossZombie.hp,
    x: battlefieldWidth() - CELL_SIZE * 0.45,
    y: battlefieldHeight() / 2,
    spawnedAt: performance.now(),
    nextSummonAt: performance.now() + 1000,
    nextAgentSummonAt: performance.now() + 3000,
    cycleStartAt: performance.now(),
    shielded: true,
    windowDamage: 0,
    fullLockDone: false,
    ultimateDone: false,
    dead: false,
    exploding: false,
    el
  };
  state.boss = boss;
  updateBossPosition();
  state.seenZombies.add("finalBoss");
  showWaveBanner("BOSS出现");
  setStatus("终极Boss出现了。15秒后会解除防御。");
}

function updateBossPosition() {
  const boss = state.boss;
  if (!boss) return;
  boss.x = battlefieldWidth() - CELL_SIZE * 0.45;
  boss.y = battlefieldHeight() / 2;
  boss.el.style.left = `${boss.x}px`;
  boss.el.style.top = `${boss.y}px`;
}

function showWaveBanner(text) {
  waveBanner.textContent = text;
  waveBanner.classList.remove("is-visible");
  void waveBanner.offsetWidth;
  waveBanner.classList.add("is-visible");
  window.clearTimeout(state.waveBannerTimer);
  state.waveBannerTimer = window.setTimeout(() => {
    waveBanner.classList.remove("is-visible");
  }, 3000);
}

function spawnProjectile(plant) {
  const pos = positionFor(plant.row, plant.col);
  const item = items[plant.type];
  if (item.shotPattern === "typhoon") {
    spawnTyphoonIceProjectiles(plant, pos, item);
    return;
  }
  if (item.shotPattern === "randomFan") {
    spawnRandomFanProjectiles(plant, pos, item);
    return;
  }
  spawnHorizontalProjectile(plant, pos, item);
}

function spawnHorizontalProjectile(plant, pos, item) {
  const el = document.createElement("div");
  el.className = `projectile ${projectileClassFor(plant.type)}`.trim();
  projectileLayer.appendChild(el);
  state.projectiles.push({
    row: plant.row,
    x: pos.x + 26,
    y: pos.y - 2,
    speed: 300,
    vx: 300,
    vy: 0,
    damage: item.damage,
    type: plant.type,
    ownerId: plant.id,
    fromEnemy: false,
    slowDuration: item.slowDuration || 0,
    slowFactor: item.slowFactor || 1,
    stunDuration: item.stunDuration || 0,
    freezeDuration: item.freezeDuration || 0,
    el
  });
}

function projectileClassFor(type) {
  return {
    shooter: "pea-projectile",
    ice: "ice-projectile",
    cheese: "cheese-projectile",
    bigNozzle: "nozzle-projectile"
  }[type] || "";
}

function spawnTyphoonIceProjectiles(plant, pos, item) {
  const directions = [-2, -1, 0, 1, 2];
  directions.forEach((direction) => {
    for (let index = 0; index < 2; index += 1) {
      const el = document.createElement("div");
      el.className = "projectile typhoon-ice-projectile";
      projectileLayer.appendChild(el);
      state.projectiles.push({
        row: plant.row,
        x: pos.x + 24,
        y: pos.y - 8,
        originX: pos.x + 24,
        originY: pos.y - 8,
        travel: 0,
        radius: 4 + index * 4,
        radialSpeed: 42,
        angle: direction * 0.72 + index * 2.1,
        angularSpeed: 8.5,
        speed: 330 + index * 24,
        vx: 330 + index * 24,
        laneOffset: direction * 16,
        damage: item.damage,
        type: plant.type,
        ownerId: plant.id,
        fromEnemy: false,
        slowDuration: 0,
        slowFactor: 1,
        stunDuration: 0,
        freezeDuration: item.freezeDuration,
        el
      });
    }
  });
}

function spawnRandomFanProjectiles(plant, pos, item) {
  const originX = pos.x + 26;
  const originY = pos.y - 2;
  const directions = Array.from({ length: 5 }, () => -1.05 + Math.random() * 2.1);
  directions.forEach((angle) => {
    for (let index = 0; index < 15; index += 1) {
      const spread = (index - 7) * 0.015;
      const speed = 220 + Math.random() * 120;
      const finalAngle = angle + spread;
      const el = document.createElement("div");
      el.className = "projectile nozzle-projectile";
      projectileLayer.appendChild(el);
      state.projectiles.push({
        row: plant.row,
        x: originX,
        y: originY,
        speed,
        vx: Math.cos(finalAngle) * speed,
        vy: Math.sin(finalAngle) * speed,
        damage: item.damage,
        type: plant.type,
        ownerId: plant.id,
        fromEnemy: false,
        slowDuration: 0,
        slowFactor: 1,
        stunDuration: 0,
        freezeDuration: 0,
        el
      });
    }
  });
}

function spawnEnemyProjectile(zombie, target) {
  const el = document.createElement("div");
  el.className = `projectile enemy-projectile ${zombie.type === "agent" ? "dart-projectile" : ""}`.trim();
  projectileLayer.appendChild(el);
  state.enemyProjectiles.push({
    row: zombie.row,
    x: zombie.x - 28,
    y: zombie.y - 4,
    speed: 320,
    damage: zombie.rangedDamage || zombie.attackDamage,
    targetId: target.id,
    el
  });
}

function addAutoDiamond(now) {
  const el = document.createElement("button");
  el.className = "falling-diamond";
  el.type = "button";
  el.setAttribute("aria-label", "自动获得钻石");
  diamondLayer.appendChild(el);
  const rect = shop.getBoundingClientRect();
  const meterRect = diamondCount.getBoundingClientRect();
  const layerRect = diamondLayer.getBoundingClientRect();
  const startX = 35 + Math.random() * Math.max(1, rect.width - 70);
  const startY = 35 + Math.random() * 12;

  const diamond = {
    id: crypto.randomUUID(),
    x: startX,
    y: startY,
    startX,
    startY,
    targetX: meterRect.left + meterRect.width / 2 - layerRect.left,
    targetY: meterRect.top + meterRect.height / 2 - layerRect.top,
    startedAt: now,
    duration: 900,
    value: 25,
    el
  };

  state.fallingDiamonds.push(diamond);
}

function resetGame() {
  cancelAnimationFrame(state.animationId);
  field.querySelectorAll(".unit, .zombie").forEach((el) => el.remove());
  field.querySelectorAll(".final-boss").forEach((el) => el.remove());
  projectileLayer.innerHTML = "";
  carLayer.querySelectorAll(".lawn-car").forEach((el) => el.remove());
  carLayer.querySelectorAll(".car-button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("is-used");
  });
  diamondLayer.innerHTML = "";

  Object.assign(state, {
    running: true,
    ended: false,
    paused: false,
    pausedAt: 0,
    preLevelDex: false,
    lastWon: false,
    diamonds: getStartingDiamonds(),
    plants: [],
    zombies: [],
    projectiles: [],
    enemyProjectiles: [],
    boss: null,
    cars: [],
    usedCars: new Set(),
    fallingDiamonds: [],
    spawnPlan: buildSpawnPlan(),
    spawned: 0,
    startedAt: performance.now(),
    lastTime: performance.now(),
    nextDiamondAt: performance.now() + 3600,
    nextIncomeAt: performance.now() + 1000,
    waveText: "",
    lastWaveLabel: ""
  });
  state.totalZombies = state.spawnPlan.length;
  if (state.level === MAX_LEVEL) spawnFinalBoss();
  overlay.classList.remove("is-visible");
  startButton.textContent = "重新开始";
  pauseButton.textContent = "暂停游戏";
  setStatus("僵尸来了，守住左边的家");
  updateHud();
  state.animationId = requestAnimationFrame(tick);
}

function endGame(won) {
  state.running = false;
  state.ended = true;
  state.paused = false;
  state.lastWon = won;
  overlay.querySelector("h2").textContent = won ? "胜利" : "失败";
  overlay.querySelector("p").textContent = won && state.level < MAX_LEVEL
    ? `第 1-${state.level} 关通过。下一关僵尸会更多。`
    : won
    ? "第一大关全部完成，家保住了。"
    : "僵尸闯进了家里，这一局没有守住。";
  overlayButton.textContent = won && state.level < MAX_LEVEL ? "下一关" : "再来一局";
  startButton.textContent = "开始";
  pauseButton.textContent = "暂停游戏";
  overlay.classList.add("is-visible");
  setStatus(won ? "胜利" : "失败");
}

function updateSpawns(elapsed) {
  while (state.spawned < state.spawnPlan.length && elapsed >= state.spawnPlan[state.spawned].at) {
    spawnZombie(state.spawnPlan[state.spawned]);
    state.spawned += 1;
  }
}

function pauseGame(message = "游戏已暂停") {
  if (!state.running || state.ended || state.paused) return;
  state.paused = true;
  state.pausedAt = performance.now();
  pauseButton.textContent = "继续开始";
  setStatus(message);
  updateHud();
  cancelAnimationFrame(state.animationId);
}

function resumeGame(message = "游戏继续") {
  if (!state.running || state.ended || !state.paused) return;
  const pausedDuration = performance.now() - state.pausedAt;
  state.startedAt += pausedDuration;
  state.lastTime = performance.now();
  state.nextDiamondAt += pausedDuration;
  state.nextIncomeAt += pausedDuration;
  state.zombies.forEach((zombie) => {
    if (zombie.slowedUntil > 0) zombie.slowedUntil += pausedDuration;
    if (zombie.stunnedUntil > 0) zombie.stunnedUntil += pausedDuration;
    if (zombie.frozenUntil > 0) zombie.frozenUntil += pausedDuration;
  });
  state.plants.forEach((plant) => {
    plant.plantedAt += pausedDuration;
    if (plant.lastShotAt > 0) plant.lastShotAt += pausedDuration;
    if (plant.electricActiveUntil > 0) plant.electricActiveUntil += pausedDuration;
    if (plant.electricCooldownUntil > 0) plant.electricCooldownUntil += pausedDuration;
    if (plant.electricNextDamageAt > 0) plant.electricNextDamageAt += pausedDuration;
    if (plant.superUltimateAt > 0) plant.superUltimateAt += pausedDuration;
  });
  state.fallingDiamonds.forEach((diamond) => {
    diamond.startedAt += pausedDuration;
  });
  state.paused = false;
  state.preLevelDex = false;
  pauseButton.textContent = "暂停游戏";
  setStatus(message);
  state.animationId = requestAnimationFrame(tick);
}

function openEncyclopedia() {
  renderDex();
  encyclopediaPanel.classList.add("is-visible");
  encyclopediaPanel.setAttribute("aria-hidden", "false");
  encyclopediaPanel.querySelector(".encyclopedia-dialog")?.scrollTo({ top: 0 });
}

function closeEncyclopedia() {
  encyclopediaPanel.classList.remove("is-visible");
  encyclopediaPanel.setAttribute("aria-hidden", "true");
}

function renderLevelSelect() {
  levelSelectGrid.innerHTML = Array.from({ length: MAX_LEVEL }, (_, index) => {
    const level = index + 1;
    return `<button class="level-select-card ${level === state.level ? "is-current" : ""}" type="button" data-level="${level}">
      <strong>1-${level}</strong>
      <span>第${level}关</span>
    </button>`;
  }).join("");
}

function openLevelSelect() {
  renderLevelSelect();
  levelSelectPanel.classList.add("is-visible");
  levelSelectPanel.setAttribute("aria-hidden", "false");
}

function closeLevelSelect() {
  levelSelectPanel.classList.remove("is-visible");
  levelSelectPanel.setAttribute("aria-hidden", "true");
}

function chooseLevel(level) {
  state.level = Math.max(1, Math.min(MAX_LEVEL, level));
  state.lastWon = false;
  closeLevelSelect();
  state.startedAt = performance.now();
  resetGame();
  setStatus(`已选择第一大关第${state.level}关`);
}

function updatePlants(delta, now) {
  state.plants.forEach((plant) => {
    if (plant.hp <= 0) return;
    const item = items[plant.type];
    if (item.explodeDelay && !plant.exploded) {
      plant.el.classList.toggle("is-arming", now - plant.plantedAt < item.explodeDelay);
      if (now - plant.plantedAt >= item.explodeDelay) {
        explodePlant(plant, item);
      }
      return;
    }
    if (item.superElectric) {
      updateSuperElectricPlant(plant, item, now);
      return;
    }
    if (item.electricDamage) {
      updateElectricPlant(plant, item, now);
      return;
    }
    if (!isShooterPlant(plant)) return;
    fireShooterPlant(plant, item, now);
  });
}

function updateBoss(now) {
  const boss = state.boss;
  if (!boss || boss.dead) return;
  updateBossPosition();

  while (now >= boss.nextSummonAt) {
    summonBossMinions([
      ["superScreen", superScreenDoorZombie, 4],
      ["steelWall", steelWallZombie, 4],
      ["screen", screenDoorZombie, 5]
    ]);
    boss.nextSummonAt += 1000;
  }

  while (now >= boss.nextAgentSummonAt) {
    summonBossMinions([["agent", agentZombie, 4]]);
    boss.nextAgentSummonAt += 3000;
  }

  const cycleElapsed = now - boss.cycleStartAt;
  const vulnerable = cycleElapsed >= 15000 && cycleElapsed < 20000;
  boss.shielded = !vulnerable;
  boss.el.classList.toggle("is-shielded", boss.shielded);
  boss.el.classList.toggle("is-vulnerable", vulnerable);

  if (vulnerable && cycleElapsed >= 17000 && !boss.fullLockDone) {
    damageAllPlantsFromBoss(500);
    boss.fullLockDone = true;
    setStatus("BOSS锁定全屏植物，造成500伤害");
  }

  if (cycleElapsed >= 20000 && !boss.ultimateDone) {
    boss.shielded = false;
    boss.el.classList.remove("is-shielded");
    boss.el.classList.add("is-vulnerable");
    if (boss.windowDamage >= 10000) {
      setStatus("对BOSS造成了10000伤害，阻止了大招");
    } else {
      bossUltimate();
    }
    boss.ultimateDone = true;
    boss.cycleStartAt = now;
    boss.windowDamage = 0;
    boss.fullLockDone = false;
    boss.ultimateDone = false;
    boss.shielded = true;
    boss.el.classList.add("is-shielded");
    boss.el.classList.remove("is-vulnerable");
  }
}

function summonBossMinions(groups) {
  groups.forEach(([type, config, count]) => {
    for (let index = 0; index < count; index += 1) {
      if (activeBossSummonCount() >= MAX_ACTIVE_BOSS_SUMMONS) return;
      spawnZombie(
        {
          ...config,
          type,
          wave: "BOSS召唤",
          bossSummon: true
        },
        { silent: true, col: COLS - 1 }
      );
    }
  });
}

function activeBossSummonCount() {
  return state.zombies.filter((zombie) => zombie.bossSummon && zombie.hp > 0).length;
}

function damageAllPlantsFromBoss(damage) {
  state.plants.forEach((plant) => {
    plant.hp -= damage;
    plant.el.classList.remove("is-hit");
    void plant.el.offsetWidth;
    plant.el.classList.add("is-hit");
    updatePlantHp(plant);
  });
}

function bossUltimate() {
  const target = chooseBossUltimateTarget();
  if (!target) {
    setStatus("BOSS释放大招，但没有植物可以锁定");
    return;
  }
  target.hp -= 5000;
  target.el.classList.remove("is-hit");
  void target.el.offsetWidth;
  target.el.classList.add("is-hit", "is-boss-targeted");
  window.setTimeout(() => target.el.classList.remove("is-boss-targeted"), 800);
  updatePlantHp(target);
  setStatus(`BOSS大招命中 ${items[target.type].name}，造成5000伤害`);
}

function chooseBossUltimateTarget() {
  const livingPlants = state.plants.filter((plant) => plant.hp > 0);
  const nuts = livingPlants.filter((plant) => ["wall", "tallWall", "steelWall"].includes(plant.type));
  const pool = nuts.length > 0 ? nuts : livingPlants;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function updateSuperElectricPlant(plant, item, now) {
  syncSuperElectricBeams(plant);
  plant.el.classList.add("is-electric-active", "is-super-electric-active");
  if (!plant.electricNextDamageAt || now >= plant.electricNextDamageAt) {
    damageSuperElectricBeams(plant, item);
    plant.electricNextDamageAt = now + 1000;
  }
  if (!plant.superUltimateAt) plant.superUltimateAt = now + item.ultimateInterval;
  if (now >= plant.superUltimateAt) {
    triggerSuperElectricUltimate(plant, item);
    plant.superUltimateAt += item.ultimateInterval;
    if (plant.superUltimateAt <= now) plant.superUltimateAt = now + item.ultimateInterval;
  }
}

function syncSuperElectricBeams(plant) {
  if (!plant.electricBeamEls || plant.electricBeamEls.length !== SUPER_ELECTRIC_DIRECTIONS.length) {
    endElectricBeam(plant);
    plant.electricBeamEls = SUPER_ELECTRIC_DIRECTIONS.map((direction) => {
      const beam = document.createElement("div");
      beam.className = `electric-beam super-electric-beam is-${direction.name}`;
      projectileLayer.appendChild(beam);
      return beam;
    });
  }
  const pos = positionFor(plant.row, plant.col);
  plant.electricBeamEls.forEach((beam, index) => {
    const direction = SUPER_ELECTRIC_DIRECTIONS[index];
    beam.style.left = `${pos.x}px`;
    beam.style.top = `${pos.y - 2}px`;
    beam.style.width = `${superElectricBeamLength(pos, direction)}px`;
    beam.style.transform = `translateY(-50%) rotate(${direction.angle}deg)`;
  });
}

function superElectricBeamLength(pos, direction) {
  if (direction.name === "right") return Math.max(0, battlefieldWidth() - pos.x);
  const horizontal = Math.max(0, battlefieldWidth() - pos.x);
  const vertical = direction.name === "up" ? pos.y : battlefieldHeight() - pos.y;
  return Math.max(0, Math.min(horizontal, vertical) * Math.SQRT2);
}

function damageSuperElectricBeams(plant, item) {
  const pos = positionFor(plant.row, plant.col);
  const chainLinks = buildSuperElectricChainLinks(plant, pos);
  state.zombies.forEach((zombie) => {
    if (zombie.hp <= 0) return;
    const damage = superElectricDamageAtPoint(item, pos, chainLinks, zombie.x, zombie.y, 34);
    if (damage <= 0) return;
    damageZombie(zombie, damage);
    zombie.el.classList.remove("is-hit");
    void zombie.el.offsetWidth;
    zombie.el.classList.add("is-hit", "is-electrocuted");
    window.setTimeout(() => zombie.el.classList.remove("is-electrocuted"), 180);
  });

  const boss = state.boss;
  if (boss && !boss.dead) {
    const bossDamage = superElectricDamageAtPoint(item, pos, chainLinks, boss.x, boss.y, 95);
    if (bossDamage > 0) damageBoss(bossDamage);
  }
}

function buildSuperElectricChainLinks(plant, origin) {
  const links = Object.fromEntries(SUPER_ELECTRIC_DIRECTIONS.map((direction) => [direction.name, []]));
  state.plants.forEach((linkedPlant) => {
    if (linkedPlant.id === plant.id || linkedPlant.type !== "superElectric" || linkedPlant.hp <= 0) return;
    const linkedPos = positionFor(linkedPlant.row, linkedPlant.col);
    SUPER_ELECTRIC_DIRECTIONS.forEach((direction) => {
      const dx = linkedPos.x - origin.x;
      if (dx <= 0) return;
      if (pointInSuperElectricBeam(linkedPos.x, linkedPos.y, origin, direction, 28)) links[direction.name].push(dx);
    });
  });
  Object.values(links).forEach((list) => list.sort((a, b) => a - b));
  return links;
}

function superElectricDamageAtPoint(item, origin, chainLinks, x, y, tolerance) {
  return SUPER_ELECTRIC_DIRECTIONS.reduce((bestDamage, direction) => {
    if (!pointInSuperElectricBeam(x, y, origin, direction, tolerance)) return bestDamage;
    const dx = x - origin.x;
    const chainCount = (chainLinks[direction.name] || []).filter((linkDx) => linkDx < dx).length;
    const damage = item.electricDamage * (item.chainMultiplier ** chainCount);
    return Math.max(bestDamage, damage);
  }, 0);
}

function pointInSuperElectricBeam(x, y, origin, direction, tolerance) {
  const dx = x - origin.x;
  if (dx <= 0) return false;
  if (direction.name === "right") return Math.abs(y - origin.y) <= tolerance;
  const expectedY = origin.y + (direction.name === "down" ? dx : -dx);
  return expectedY >= 0 && expectedY <= battlefieldHeight() && Math.abs(y - expectedY) <= tolerance;
}

function triggerSuperElectricUltimate(plant, item) {
  const target = chooseSuperElectricUltimateTarget();
  if (!target) return;
  const point = "row" in target ? { x: target.x, y: target.y } : { x: target.x, y: target.y };
  showSuperLightningUltimate(point.x, point.y);
  damageSuperLightningArea(point.x, point.y, item);
  setStatus("超级电流射手释放闪电大招");
}

function chooseSuperElectricUltimateTarget() {
  const livingZombies = state.zombies.filter((zombie) => zombie.hp > 0);
  if (livingZombies.length > 0) {
    return livingZombies.reduce((best, zombie) => (
      countZombiesInLightningArea(zombie.x, zombie.y) > countZombiesInLightningArea(best.x, best.y) ? zombie : best
    ), livingZombies[0]);
  }
  return state.boss && !state.boss.dead ? state.boss : null;
}

function countZombiesInLightningArea(x, y) {
  const center = gridPositionForPoint(x, y);
  return state.zombies.filter((zombie) => {
    if (zombie.hp <= 0) return false;
    const pos = gridPositionForPoint(zombie.x, zombie.y);
    return pos.row >= center.row - 1 && pos.row <= center.row + 2 && pos.col >= center.col - 1 && pos.col <= center.col + 2;
  }).length;
}

function showSuperLightningUltimate(x, y) {
  const size = cellSize();
  const center = gridPositionForPoint(x, y);
  const width = size.width * 4;
  const height = size.height * 4;
  const left = Math.max(0, Math.min(battlefieldWidth() - width, (center.col - 1) * size.width));
  const top = Math.max(0, Math.min(battlefieldHeight() - height, (center.row - 1) * size.height));
  const effect = document.createElement("div");
  effect.className = "super-lightning-ultimate";
  effect.style.left = `${left}px`;
  effect.style.top = `${top}px`;
  effect.style.width = `${width}px`;
  effect.style.height = `${height}px`;
  projectileLayer.appendChild(effect);
  window.setTimeout(() => effect.remove(), 520);
}

function damageSuperLightningArea(x, y, item) {
  const center = gridPositionForPoint(x, y);
  state.zombies.forEach((zombie) => {
    if (zombie.hp <= 0) return;
    const pos = gridPositionForPoint(zombie.x, zombie.y);
    if (pos.row < center.row - 1 || pos.row > center.row + 2 || pos.col < center.col - 1 || pos.col > center.col + 2) return;
    damageZombie(zombie, item.ultimateDamage);
    zombie.el.classList.remove("is-hit");
    void zombie.el.offsetWidth;
    zombie.el.classList.add("is-hit", "is-electrocuted");
    window.setTimeout(() => zombie.el.classList.remove("is-electrocuted"), 260);
  });

  const boss = state.boss;
  if (!boss || boss.dead) return;
  const bossPos = gridPositionForPoint(boss.x, boss.y);
  if (bossPos.row >= center.row - 1 && bossPos.row <= center.row + 2 && bossPos.col >= center.col - 1 && bossPos.col <= center.col + 2) {
    damageBoss(item.ultimateDamage);
  }
}

function gridPositionForPoint(x, y) {
  const size = cellSize();
  return {
    row: Math.max(0, Math.min(ROWS - 1, Math.floor(y / size.height))),
    col: Math.max(0, Math.min(COLS - 1, Math.floor(x / size.width)))
  };
}

function updateElectricPlant(plant, item, now) {
  if (plant.electricActiveUntil > now) {
    plant.el.classList.add("is-electric-active");
    if (now >= plant.electricNextDamageAt) {
      damageElectricRow(plant, item, now);
      plant.electricNextDamageAt = now + 1000;
    }
    return;
  }

  endElectricBeam(plant, item, now);
  plant.el.classList.remove("is-electric-active");
  if (plant.electricCooldownUntil > now) {
    plant.el.classList.add("is-electric-cooling");
    return;
  }
  plant.el.classList.remove("is-electric-cooling");
  if (hasZombieNearElectric(plant, item)) {
    startElectricBeam(plant, item, now);
  }
}

function startElectricBeam(plant, item, now, manual = false) {
  if (plant.hp <= 0 || plant.electricActiveUntil > now || plant.electricCooldownUntil > now) return false;
  const pos = positionFor(plant.row, plant.col);
  const beam = document.createElement("div");
  beam.className = "electric-beam";
  beam.style.left = `${pos.x}px`;
  beam.style.top = `${pos.y - 2}px`;
  beam.style.width = `${Math.max(0, battlefieldWidth() - pos.x)}px`;
  projectileLayer.appendChild(beam);
  plant.electricBeamEl = beam;
  plant.electricActiveUntil = now + item.electricDuration;
  plant.electricCooldownUntil = plant.electricActiveUntil + item.electricCooldown;
  plant.electricNextDamageAt = now;
  plant.el.classList.add("is-electric-active");
  setStatus(manual ? "电流射手释放电流" : "电流射手自动释放电流");
  return true;
}

function triggerElectricPlant(plant, manual = false) {
  const item = items[plant.type];
  if (!item?.electricDamage) return false;
  const now = performance.now();
  if (plant.electricActiveUntil > now) {
    setStatus("电流射手正在释放电流");
    return true;
  }
  if (plant.electricCooldownUntil > now) {
    setStatus(`电流射手还要冷却 ${Math.ceil((plant.electricCooldownUntil - now) / 1000)} 秒`);
    return true;
  }
  return startElectricBeam(plant, item, now, manual);
}

function endElectricBeam(plant) {
  if (plant.electricBeamEl) {
    plant.electricBeamEl.remove();
    plant.electricBeamEl = null;
  }
  if (plant.electricBeamEls?.length) {
    plant.electricBeamEls.forEach((beam) => beam.remove());
    plant.electricBeamEls = [];
  }
  plant.el?.classList.remove("is-electric-active", "is-electric-cooling", "is-super-electric-active");
}

function damageElectricRow(plant, item, now) {
  const plantX = positionFor(plant.row, plant.col).x;
  state.zombies.forEach((zombie) => {
    if (zombie.row !== plant.row || zombie.x <= plantX || zombie.hp <= 0) return;
    damageZombie(zombie, item.electricDamage);
    zombie.el.classList.remove("is-hit");
    void zombie.el.offsetWidth;
    zombie.el.classList.add("is-hit");
    zombie.el.classList.add("is-electrocuted");
    window.setTimeout(() => zombie.el.classList.remove("is-electrocuted"), 180);
  });
  const boss = state.boss;
  const plantY = positionFor(plant.row, plant.col).y;
  if (boss && !boss.dead && boss.x > plantX && Math.abs(boss.y - plantY) < 145) {
    damageBoss(item.electricDamage);
  }
}

function hasZombieNearElectric(plant, item) {
  const plantX = positionFor(plant.row, plant.col).x;
  const maxDistance = item.electricTriggerRange * CELL_SIZE;
  return state.zombies.some((zombie) => (
    zombie.hp > 0
    && zombie.row === plant.row
    && zombie.x > plantX
    && zombie.x - plantX <= maxDistance
  ));
}

function isShooterPlant(plant) {
  const item = items[plant.type];
  return Boolean(item?.shotPattern && item.fireRate && item.damage);
}

function fireShooterPlant(plant, item, now) {
  if (!plant.lastShotAt) plant.lastShotAt = plant.plantedAt || now;
  if (now < plant.lastShotAt) plant.lastShotAt = now;
  if (!hasDetectedZombie(plant, item)) {
    plant.lastShotAt = now;
    return;
  }
  const elapsed = now - plant.lastShotAt;
  if (elapsed < item.fireRate) return;
  const shotsToFire = Math.max(1, Math.floor(elapsed / item.fireRate));
  const maxCatchUpShots = item.shotPattern === "typhoon" || item.shotPattern === "randomFan" ? 1 : 5;
  const firedShots = Math.min(shotsToFire, maxCatchUpShots);
  for (let shot = 0; shot < firedShots; shot += 1) {
    spawnProjectile(plant);
    enforcePlayerProjectileLimit();
  }
  plant.lastShotAt += firedShots * item.fireRate;
}

function enforcePlayerProjectileLimit() {
  while (state.projectiles.length > MAX_PLAYER_PROJECTILES) {
    const projectile = state.projectiles.shift();
    projectile?.el?.remove();
  }
}

function hasDetectedZombie(plant, item) {
  const plantX = positionFor(plant.row, plant.col).x;
  const plantY = positionFor(plant.row, plant.col).y;
  const maxDistance = item.detectRange === Infinity ? Infinity : item.detectRange * CELL_SIZE;
  const boss = state.boss;
  if (boss && !boss.dead && boss.x > plantX && boss.x - plantX <= maxDistance) {
    if (item.shotPattern === "randomFan" || item.shotPattern === "typhoon" || Math.abs(boss.y - plantY) < 145) return true;
  }
  return state.zombies.some((zombie) => {
    if (zombie.hp <= 0 || zombie.x <= plantX) return false;
    if (item.shotPattern === "randomFan") return zombie.x - plantX <= maxDistance;
    if (item.shotPattern === "typhoon") return zombie.x - plantX <= maxDistance;
    return zombie.row === plant.row && zombie.x - plantX <= maxDistance;
  });
}

function explodePlant(plant, item) {
  plant.exploded = true;
  plant.hp = 0;
  plant.el.classList.add("is-exploding");
  showOrangeExplosionEffect(plant, item);
  const centerCol = plant.col;
  const centerRow = plant.row;
  state.zombies.forEach((zombie) => {
    const zombieCol = Math.round(zombie.x / cellSize().width - 0.5);
    if (Math.abs(zombie.row - centerRow) <= item.explosionRadius && Math.abs(zombieCol - centerCol) <= item.explosionRadius) {
      damageZombie(zombie, item.explosionDamage);
      zombie.el.classList.remove("is-hit");
      void zombie.el.offsetWidth;
      zombie.el.classList.add("is-hit");
    }
  });
  const boss = state.boss;
  if (boss && !boss.dead) {
    const bossCol = Math.round(boss.x / cellSize().width - 0.5);
    const bossRow = Math.round(boss.y / cellSize().height - 0.5);
    if (Math.abs(bossRow - centerRow) <= item.explosionRadius + 1 && Math.abs(bossCol - centerCol) <= item.explosionRadius + 1) {
      damageBoss(item.explosionDamage);
    }
  }
  setStatus("橘子炸弹爆炸了");
}

function showOrangeExplosionEffect(plant, item) {
  const pos = positionFor(plant.row, plant.col);
  const size = cellSize();
  const diameter = (item.explosionRadius * 2 + 1) * CELL_SIZE;
  const effect = document.createElement("div");
  effect.className = "orange-explosion-effect";
  effect.style.left = `${pos.x - diameter / 2}px`;
  effect.style.top = `${pos.y - diameter / 2}px`;
  effect.style.width = `${diameter}px`;
  effect.style.height = `${diameter}px`;
  effect.style.setProperty("--cell-width", `${size.width}px`);
  effect.style.setProperty("--cell-height", `${size.height}px`);
  projectileLayer.appendChild(effect);
  window.setTimeout(() => effect.remove(), 760);
}

function updateProjectiles(delta, now) {
  const width = battlefieldWidth();
  const height = battlefieldHeight();
  const zombiesByRow = groupLivingZombiesByRow();
  state.projectiles.forEach((projectile) => {
    if (projectile.type === "typhoonIce") {
      const seconds = delta / 1000;
      projectile.travel += projectile.speed * seconds;
      projectile.radius += projectile.radialSpeed * seconds;
      projectile.angle += projectile.angularSpeed * seconds;
      projectile.x = projectile.originX + projectile.travel + Math.cos(projectile.angle) * projectile.radius;
      projectile.y = projectile.originY + projectile.laneOffset + Math.sin(projectile.angle) * projectile.radius;
      projectile.el.style.transform = `translate(-50%, -50%) rotate(${projectile.angle}rad)`;
    } else {
      projectile.x += (projectile.vx || projectile.speed) * (delta / 1000);
      projectile.y += (projectile.vy || 0) * (delta / 1000);
    }
    const hit = findProjectileHit(projectile, zombiesByRow);

    if (hit) {
      const damageResult = damageZombie(hit, projectile.damage);
      if (projectile.slowDuration > 0 && now >= hit.slowedUntil) {
        hit.slowedUntil = now + projectile.slowDuration;
        hit.slowFactor = projectile.slowFactor;
      }
      if (projectile.stunDuration > 0 && shouldCheeseStun(hit, damageResult, now) && now >= hit.stunnedUntil) {
        hit.stunnedUntil = now + (hit.cheeseStunDuration || projectile.stunDuration);
      }
      if (projectile.freezeDuration > 0) {
        hit.frozenUntil = Math.max(hit.frozenUntil, now + projectile.freezeDuration);
        hit.stunnedUntil = Math.max(hit.stunnedUntil, hit.frozenUntil);
      }
      hit.el.classList.remove("is-hit");
      void hit.el.offsetWidth;
      hit.el.classList.add("is-hit");
      projectile.hit = true;
    } else if (projectileHitsBoss(projectile)) {
      damageBoss(projectile.damage);
      projectile.hit = true;
    }

    projectile.el.style.left = `${projectile.x}px`;
    projectile.el.style.top = `${projectile.y}px`;
    if (projectile.x < -CELL_SIZE || projectile.x > width + CELL_SIZE || projectile.y < -CELL_SIZE || projectile.y > height + CELL_SIZE) projectile.hit = true;
  });

  state.projectiles = state.projectiles.filter((projectile) => {
    if (!projectile.hit) return true;
    projectile.el.remove();
    return false;
  });

  state.enemyProjectiles.forEach((projectile) => {
    projectile.x -= projectile.speed * (delta / 1000);
    const hit = state.plants.find((plant) => {
      const pos = positionFor(plant.row, plant.col);
      return plant.row === projectile.row && Math.abs(pos.x - projectile.x) < 32 && plant.hp > 0;
    });

    if (hit) {
      hit.hp -= projectile.damage;
      updatePlantHp(hit);
      hit.el.classList.remove("is-hit");
      void hit.el.offsetWidth;
      hit.el.classList.add("is-hit");
      projectile.hit = true;
    }

    projectile.el.style.left = `${projectile.x}px`;
    projectile.el.style.top = `${projectile.y}px`;
    if (projectile.x < -CELL_SIZE) projectile.hit = true;
  });

  state.enemyProjectiles = state.enemyProjectiles.filter((projectile) => {
    if (!projectile.hit) return true;
    projectile.el.remove();
    return false;
  });
}

function groupLivingZombiesByRow() {
  const rows = Array.from({ length: ROWS }, () => []);
  state.zombies.forEach((zombie) => {
    if (zombie.hp > 0 && rows[zombie.row]) rows[zombie.row].push(zombie);
  });
  return rows;
}

function findProjectileHit(projectile, zombiesByRow) {
  if (projectile.type === "typhoonIce" || projectile.type === "bigNozzle") {
    return state.zombies.find((zombie) => (
      zombie.hp > 0
      && Math.abs(zombie.x - projectile.x) < 38
      && Math.abs(zombie.y - projectile.y) < (projectile.type === "typhoonIce" ? 32 : 38)
    ));
  }

  return (zombiesByRow[projectile.row] || []).find((zombie) => (
    Math.abs(zombie.x - projectile.x) < 38
    && Math.abs(zombie.y - projectile.y) < 38
  ));
}

function launchCar(row) {
  if (!state.running || state.ended || state.usedCars.has(row)) return;
  state.usedCars.add(row);
  const button = carLayer.querySelector(`.car-button[data-row="${row}"]`);
  if (button) {
    button.disabled = true;
    button.classList.add("is-used");
  }

  const pos = positionFor(row, 0);
  const el = document.createElement("div");
  el.className = "lawn-car";
  el.style.left = `0px`;
  el.style.top = `${pos.y}px`;
  carLayer.appendChild(el);

  state.cars.push({
    row,
    x: 0,
    y: pos.y,
    hitIds: new Set(),
    el
  });
  setStatus(`第 ${row + 1} 行小车出动`);
}

function updateCars(delta) {
  const size = cellSize();
  state.cars.forEach((car) => {
    car.x += CAR_SPEED * (delta / 1000);
    car.el.style.left = `${car.x}px`;

    state.zombies.forEach((zombie) => {
      if (zombie.row !== car.row || car.hitIds.has(zombie.id)) return;
      if (Math.abs(zombie.x - car.x) <= size.width * 0.55) {
        damageZombie(zombie, CAR_DAMAGE);
        zombie.el.classList.add("is-hit");
        car.hitIds.add(zombie.id);
      }
    });
  });

  state.cars = state.cars.filter((car) => {
    if (car.x <= size.width * (COLS + 1)) return true;
    car.el.remove();
    return false;
  });
}

function updateZombies(delta) {
  const now = performance.now();
  const size = cellSize();

  state.zombies.forEach((zombie) => {
    if (zombie.targetCol <= 1 && !state.usedCars.has(zombie.row)) {
      launchCar(zombie.row);
    }

    if (now < zombie.stunnedUntil) {
      updateZombieMotion(zombie, size);
      zombie.el.style.left = `${zombie.x}px`;
      zombie.el.style.top = `${zombie.y}px`;
      zombie.el.classList.toggle("is-slowed", now < zombie.slowedUntil);
      zombie.el.classList.add("is-stunned");
      zombie.el.classList.toggle("is-frozen", now < zombie.frozenUntil);
      zombie.el.classList.toggle("shield-broken", zombie.shieldHp <= 0);
      zombie.el.classList.toggle("lost-arm", zombie.hp <= 1000);
      zombie.el.classList.toggle("lost-head", zombie.hp <= 500);
      return;
    }

    const attackCol = zombie.targetCol;
    const hasReachedAttackCol = zombie.moveElapsed >= zombie.moveInterval;
    const blocker = hasReachedAttackCol
      ? state.plants.find((plant) => plant.row === zombie.row && plant.col === attackCol)
      : null;
    const rangedTarget = findRangedPlantTarget(zombie);

    if (zombie.summonRate > 0) {
      zombie.summonCooldown -= delta;
      if (zombie.summonCooldown <= 0) {
        summonBucketZombie(zombie);
        zombie.summonCooldown += zombie.summonRate;
      }
    }

    if (zombie.rangedWindupLeft > 0) {
      zombie.rangedWindupLeft -= delta;
      if (zombie.rangedWindupLeft <= 0) {
        const target = state.plants.find((plant) => plant.id === zombie.rangedTargetId && plant.hp > 0);
        if (target) spawnEnemyProjectile(zombie, target);
        zombie.rangedTargetId = null;
        zombie.biteCooldown = Math.max(0, (zombie.rangedRate || zombie.attackRate) - zombie.rangedWindup);
      }
    } else if (blocker) {
      zombie.biteCooldown -= delta;
      if (zombie.biteCooldown <= 0) {
        blocker.hp -= zombie.attackDamage;
        if (items[blocker.type].reflect) {
          damageZombie(zombie, zombie.attackDamage * items[blocker.type].reflect);
          zombie.el.classList.remove("is-hit");
          void zombie.el.offsetWidth;
          zombie.el.classList.add("is-hit");
        }
        blocker.el.classList.toggle("damage", blocker.hp < blocker.maxHp * 0.45);
        blocker.el.classList.remove("is-hit");
        void blocker.el.offsetWidth;
        blocker.el.classList.add("is-hit");
        updatePlantHp(blocker);
        zombie.biteCooldown = zombie.attackRate;
      }
    } else if (rangedTarget) {
      zombie.biteCooldown -= delta;
      if (zombie.biteCooldown <= 0) {
        if (zombie.rangedWindup > 0) {
          zombie.rangedWindupLeft = zombie.rangedWindup;
          zombie.rangedTargetId = rangedTarget.id;
        } else {
          spawnEnemyProjectile(zombie, rangedTarget);
          zombie.biteCooldown = zombie.rangedRate || zombie.attackRate;
        }
      }
    } else {
      const moveFactor = now < zombie.slowedUntil ? zombie.slowFactor : 1;
      if (zombie.moveElapsed >= zombie.moveInterval) {
        if (zombie.targetCol === 0) {
          endGame(false);
          return;
        }
        zombie.col = zombie.targetCol;
        zombie.targetCol -= 1;
        zombie.fromX = size.width * (zombie.col + 0.5);
        zombie.targetX = size.width * (zombie.targetCol + 0.5);
        zombie.moveElapsed = 0;
      } else {
        zombie.moveElapsed += delta * moveFactor;
      }
    }

    updateZombieMotion(zombie, size);
    zombie.el.style.left = `${zombie.x}px`;
    zombie.el.style.top = `${zombie.y}px`;
    zombie.el.classList.toggle("is-slowed", now < zombie.slowedUntil);
    zombie.el.classList.remove("is-stunned");
    zombie.el.classList.toggle("is-frozen", now < zombie.frozenUntil);
    zombie.el.classList.toggle("shield-broken", zombie.shieldHp <= 0);
    zombie.el.classList.toggle("lost-arm", zombie.hp <= 1000);
    zombie.el.classList.toggle("lost-head", zombie.hp <= 500);
  });

  state.plants = state.plants.filter((plant) => {
    if (plant.hp > 0) return true;
    endElectricBeam(plant);
    plant.el.remove();
    if (!plant.exploded) setStatus(`${items[plant.type].name} 被吃掉了`);
    return false;
  });

  state.zombies = state.zombies.filter((zombie) => {
    if (zombie.hp > 0) return true;
    zombie.el.remove();
    state.diamonds += 15;
    updateHud();
    return false;
  });
}

function findRangedPlantTarget(zombie) {
  if (!zombie.attackRange) return null;
  return state.plants.find((plant) => {
    const distance = zombie.targetCol - plant.col;
    return plant.row === zombie.row && distance > 0 && distance <= zombie.attackRange;
  });
}

function summonBucketZombie(zombie) {
  spawnZombie(
    {
      row: zombie.row,
      wave: zombie.wave,
      type: "bucket",
      name: bucketZombie.name,
      hp: bucketZombie.hp,
      shieldHp: 0,
      moveInterval: bucketZombie.moveInterval,
      attackDamage: bucketZombie.attackDamage,
      attackRate: bucketZombie.attackRate,
      className: bucketZombie.className
    },
    { silent: true, col: COLS - 1 }
  );
}

function damageZombie(zombie, damage) {
  const result = {
    shieldBefore: zombie.shieldHp || 0,
    shieldAfter: zombie.shieldHp || 0,
    bodyDamage: 0
  };
  if (zombie.shieldHp > 0) {
    const shieldDamage = Math.min(zombie.shieldHp, damage);
    zombie.shieldHp -= shieldDamage;
    result.shieldAfter = zombie.shieldHp;
    damage -= shieldDamage;
  }
  if (damage > 0) {
    zombie.hp -= damage;
    result.bodyDamage = damage;
  }
  return result;
}

function damageBoss(damage) {
  const boss = state.boss;
  if (!boss || boss.dead || damage <= 0) return false;
  if (boss.shielded) {
    boss.el.classList.remove("is-hit");
    void boss.el.offsetWidth;
    boss.el.classList.add("is-hit");
    return false;
  }
  boss.hp -= damage;
  boss.windowDamage += damage;
  boss.el.classList.remove("is-hit");
  void boss.el.offsetWidth;
  boss.el.classList.add("is-hit");
  if (boss.hp <= 0) killBoss();
  return true;
}

function projectileHitsBoss(projectile) {
  const boss = state.boss;
  if (!boss || boss.dead) return false;
  return Math.abs(projectile.x - boss.x) < 95 && Math.abs(projectile.y - boss.y) < 145;
}

function killBoss() {
  const boss = state.boss;
  if (!boss || boss.dead) return;
  boss.dead = true;
  boss.exploding = true;
  boss.el.classList.remove("is-shielded", "is-vulnerable");
  boss.el.classList.add("is-exploding");
  setStatus("终极Boss爆炸了");
  window.setTimeout(() => {
    boss.el.remove();
    updateHud();
  }, 900);
}

function shouldCheeseStun(zombie, damageResult, now) {
  const canReachBody = damageResult.shieldBefore <= 0 || damageResult.shieldAfter <= 0;
  if (!canReachBody) return false;
  if (zombie.cheeseHitsRequired <= 1) return true;
  if (now > zombie.cheeseHitWindowUntil) {
    zombie.cheeseHitCount = 0;
  }
  zombie.cheeseHitCount += 1;
  zombie.cheeseHitWindowUntil = now + 900;
  if (zombie.cheeseHitCount < zombie.cheeseHitsRequired) return false;
  zombie.cheeseHitCount = 0;
  zombie.cheeseHitWindowUntil = 0;
  return true;
}

function updatePlantHp(plant) {
  const hpBar = plant.el.querySelector(".plant-hp span");
  if (!hpBar) return;
  hpBar.style.width = `${Math.max(0, (plant.hp / plant.maxHp) * 100)}%`;
}

function updateDiamonds(now, delta) {
  if (now >= state.nextDiamondAt) {
    addAutoDiamond(now);
    state.nextDiamondAt = now + 5200 + Math.random() * 2600;
  }

  if (now >= state.nextIncomeAt) {
    const income = state.plants.reduce((total, plant) => total + (items[plant.type].income || 0), 0);
    if (income > 0) {
      state.diamonds += income;
      setStatus(`钻石矿产出 ${income}`);
      updateHud();
    }
    state.nextIncomeAt = now + 1000;
  }

  state.fallingDiamonds.forEach((diamond) => {
    const progress = Math.min(1, (now - diamond.startedAt) / diamond.duration);
    const ease = 1 - (1 - progress) ** 3;
    diamond.x = diamond.startX + (diamond.targetX - diamond.startX) * ease;
    diamond.y = diamond.startY + (diamond.targetY - diamond.startY) * ease;
    diamond.el.style.left = `${diamond.x}px`;
    diamond.el.style.top = `${diamond.y}px`;
    if (progress >= 1) {
      diamond.expired = true;
      state.diamonds += diamond.value;
      setStatus(`自动获得 ${diamond.value} 钻石`);
      updateHud();
    }
  });

  state.fallingDiamonds = state.fallingDiamonds.filter((diamond) => {
    if (!diamond.expired) return true;
    diamond.el.remove();
    return false;
  });
}

function tick(now) {
  if (!state.running || state.paused) return;
  const delta = Math.min(50, now - state.lastTime);
  state.lastTime = now;
  const elapsed = now - state.startedAt;

  updateSpawns(elapsed);
  updatePlants(delta, now);
  updateBoss(now);
  updateProjectiles(delta, now);
  updateCars(delta);
  updateZombies(delta);
  updateDiamonds(now, delta);
  updateHud();

  const bossDefeated = !state.boss || state.boss.dead;
  if (!state.ended && now - state.startedAt >= getLevelDuration() && state.spawned === state.spawnPlan.length && state.zombies.length === 0 && bossDefeated) {
    endGame(true);
    return;
  }

  state.animationId = requestAnimationFrame(tick);
}

function updateZombieMotion(zombie, size) {
  if (zombie.moveElapsed >= zombie.moveInterval) {
    zombie.x = size.width * (zombie.targetCol + 0.5);
    return;
  }
  const progress = Math.min(1, zombie.moveElapsed / zombie.moveInterval);
  zombie.x = zombie.fromX + (zombie.targetX - zombie.fromX) * progress;
}

field.addEventListener("pointerover", (event) => {
  const cell = event.target.closest(".cell");
  if (cell) cell.classList.add("can-place");
});

field.addEventListener("pointerout", (event) => {
  const cell = event.target.closest(".cell");
  if (cell) cell.classList.remove("can-place");
});

field.addEventListener("click", (event) => {
  if (suppressNextFieldClick) {
    suppressNextFieldClick = false;
    return;
  }
  if (!state.running || state.ended || state.paused || dragState.active) return;
  const cell = event.target.closest(".cell");
  if (!cell) return;
  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const plant = plantAt(row, col);
  if (plant?.type === "electric" && triggerElectricPlant(plant, true)) return;
  placePlant(row, col, state.selected);
});

field.addEventListener("pointerdown", (event) => {
  if (!state.running || state.ended || dragState.active || !movingPlantId) return;
  const plant = plantFromPoint(event.clientX, event.clientY);
  if (!plant || plant.id !== movingPlantId) return;
  startPlantMoveDrag(event, plant);
});

carLayer.addEventListener("click", (event) => {
  const button = event.target.closest(".car-button");
  if (!button) return;
  launchCar(Number(button.dataset.row));
});

shop.addEventListener("pointerdown", (event) => {
  const button = event.target.closest(".shop-card");
  if (!button) return;
  startCardDrag(event, button);
});

function clientPointFromEvent(event) {
  const touch = event.changedTouches?.[0] || event.touches?.[0];
  return {
    x: touch ? touch.clientX : event.clientX,
    y: touch ? touch.clientY : event.clientY
  };
}

function startToolDrag(event, mode, source) {
  if (!state.running || state.ended) return;
  dragState.active = true;
  dragState.item = null;
  dragState.source = source;
  dragState.moved = true;
  dragState.fromDex = false;
  dragState.mode = mode;
  dragState.ghost = document.createElement("span");
  dragState.ghost.className = `tool-ghost ${mode}`;
  document.body.appendChild(dragState.ghost);
  moveDragGhost(event.clientX, event.clientY);
  source.setPointerCapture(event.pointerId);
}

function startPlantMoveDrag(event, plant) {
  if (!state.running || state.ended || movingPlantId !== plant.id) return false;
  dragState.active = true;
  dragState.item = null;
  dragState.source = plant.el;
  dragState.moved = true;
  dragState.fromDex = false;
  dragState.mode = "movePlant";
  dragState.plantId = plant.id;
  dragState.ghost = plant.el.cloneNode(true);
  dragState.ghost.classList.add("drag-ghost");
  document.body.appendChild(dragState.ghost);
  moveDragGhost(event.clientX, event.clientY);
  event.preventDefault();
  return true;
}

function startCardDrag(event, button) {
  if (dragState.active) return;
  if (!state.running || state.ended) {
    setStatus("先点击开始游戏，再拖植物到草坪");
    return;
  }
  const point = clientPointFromEvent(event);
  const type = button.dataset.item;
  event.preventDefault();
  if (isItemUnlocked(type)) {
    selectItem(type);
  } else {
    state.selected = type;
    setStatus(`${items[type].name} 第${items[type].unlockLevel}关解锁，先拖到草坪会提示不能种`);
    updateHud();
  }

  dragState.active = true;
  dragState.item = type;
  dragState.source = button;
  dragState.moved = true;
  dragState.fromDex = false;
  dragState.mode = "plant";
  dragState.ghost = button.querySelector(".item-icon").cloneNode(true);
  dragState.ghost.classList.add("drag-ghost");
  document.body.appendChild(dragState.ghost);
  button.classList.add("is-dragging");
  moveDragGhost(point.x, point.y);
  if (event.pointerId !== undefined) try {
    button.setPointerCapture(event.pointerId);
  } catch {
    // Some browsers do not allow capture after event delegation; window listeners still finish the drag.
  }
}

function moveDragGhost(x, y) {
  if (!dragState.ghost) return;
  dragState.ghost.style.left = `${x}px`;
  dragState.ghost.style.top = `${y}px`;
}

function cellFromPoint(x, y) {
  const rect = field.getBoundingClientRect();
  if (x < rect.left || y < rect.top || x >= rect.right || y >= rect.bottom) return null;
  const size = cellSize();
  const col = Math.floor((x - rect.left) / size.width);
  const row = Math.floor((y - rect.top) / size.height);
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return null;
  return field.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
}

function plantFromPoint(x, y) {
  const cell = cellFromPoint(x, y);
  if (!cell) return null;
  return plantAt(Number(cell.dataset.row), Number(cell.dataset.col));
}

function resetDragState() {
  dragState.source?.classList.remove("is-dragging");
  dragState.ghost?.remove();
  dragState.active = false;
  dragState.item = null;
  dragState.ghost = null;
  dragState.source = null;
  dragState.moved = false;
  dragState.mode = null;
  dragState.plantId = null;
  dragState.fromDex = false;
}

function finishCardDrag(event) {
  if (!dragState.active) return;
  const point = clientPointFromEvent(event);
  if (dragState.fromDex) {
    const dropTarget = document.elementFromPoint(point.x, point.y);
    const overShop = Boolean(dropTarget?.closest?.(".shop, .dex-loadout"));
    if (overShop) addToLoadout(dragState.item);
    if (dragState.moved) suppressNextDexClick = true;
    resetDragState();
    return;
  }
  if (dragState.mode === "shovel") {
    const plant = plantFromPoint(point.x, point.y);
    if (plant) {
      removePlant(plant.row, plant.col);
      suppressNextFieldClick = true;
    } else if (dragState.moved) {
      setStatus("把铲子拖到植物上铲除");
    }
    resetDragState();
    return;
  }
  if (dragState.mode === "glass") {
    const plant = plantFromPoint(point.x, point.y);
    clearMovingPlant();
    if (plant) {
      movingPlantId = plant.id;
      plant.el.classList.add("is-move-ready");
      setStatus("玻璃板已盖住植物，现在拖动这株植物可以移动，移动需要100钻石");
      suppressNextFieldClick = true;
    } else if (dragState.moved) {
      setStatus("把玻璃板拖到植物上");
    }
    resetDragState();
    return;
  }
  if (dragState.mode === "movePlant") {
    const plant = state.plants.find((item) => item.id === dragState.plantId);
    const cell = cellFromPoint(point.x, point.y);
    if (plant && cell) {
      movePlantTo(plant, Number(cell.dataset.row), Number(cell.dataset.col));
      suppressNextFieldClick = true;
    } else if (plant) {
      setStatus("把植物拖到棋盘格子上移动");
    }
    resetDragState();
    return;
  }
  const cell = cellFromPoint(point.x, point.y);
  if (cell) {
    placePlant(Number(cell.dataset.row), Number(cell.dataset.col), dragState.item);
    suppressNextFieldClick = true;
  } else if (dragState.moved) {
    setStatus("把卡片拖到棋盘格子上放置");
  }

  resetDragState();
}

window.addEventListener("pointermove", (event) => {
  if (!dragState.active) return;
  dragState.moved = true;
  moveDragGhost(event.clientX, event.clientY);
});

window.addEventListener("mousemove", (event) => {
  if (!dragState.active) return;
  dragState.moved = true;
  moveDragGhost(event.clientX, event.clientY);
});

window.addEventListener("touchmove", (event) => {
  if (!dragState.active) return;
  const point = clientPointFromEvent(event);
  dragState.moved = true;
  moveDragGhost(point.x, point.y);
  event.preventDefault();
}, { passive: false });

window.addEventListener("pointerup", finishCardDrag);
window.addEventListener("pointercancel", finishCardDrag);
window.addEventListener("mouseup", finishCardDrag);
window.addEventListener("touchend", finishCardDrag);
window.addEventListener("touchcancel", finishCardDrag);

[
  [shovelTool, "shovel"],
  [glassTool, "glass"],
  [shopShovelTool, "shovel"],
  [shopGlassTool, "glass"]
].forEach(([button, mode]) => {
  if (!button) return;
  button.addEventListener("pointerdown", (event) => {
    startToolDrag(event, mode, button);
  });
});

encyclopediaButton.addEventListener("click", () => {
  openEncyclopedia();
});

levelSelectButton.addEventListener("click", () => {
  openLevelSelect();
});

levelSelectClose.addEventListener("click", () => {
  closeLevelSelect();
});

levelSelectPanel.addEventListener("click", (event) => {
  if (event.target === levelSelectPanel) closeLevelSelect();
});

levelSelectGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  chooseLevel(Number(button.dataset.level));
});

encyclopediaClose.addEventListener("click", () => {
  closeEncyclopedia();
});

encyclopediaPanel.addEventListener("click", (event) => {
  if (event.target === encyclopediaPanel) {
    closeEncyclopedia();
  }
});

encyclopediaPanel.addEventListener("wheel", (event) => {
  const dialog = event.target.closest(".encyclopedia-dialog") || encyclopediaPanel.querySelector(".encyclopedia-dialog");
  if (!dialog) return;
  dialog.scrollTop += event.deltaY;
  event.preventDefault();
}, { passive: false });

pauseButton.addEventListener("click", () => {
  if (!state.running || state.ended) return;
  if (!state.paused) {
    pauseGame();
    return;
  }

  resumeGame();
});

plantDexEl.addEventListener("pointerdown", (event) => {
  startDexPlantDrag(event);
});

plantDexEl.addEventListener("click", (event) => {
  if (suppressNextDexClick) {
    suppressNextDexClick = false;
    return;
  }
  const removeButton = event.target.closest("[data-remove-plant]");
  if (removeButton) {
    event.stopPropagation();
    removeFromLoadout(removeButton.dataset.removePlant);
    return;
  }
  const card = event.target.closest("[data-plant]");
  if (!card) return;
  const type = card.dataset.plant;
  if (card.classList.contains("is-unknown") && !state.loadout.includes(type)) return;
  toggleDexPlant(type);
});

function startDexPlantDrag(event) {
  if (event.target.closest("[data-remove-plant]")) return;
  const card = event.target.closest("[data-plant]");
  if (!card || card.classList.contains("is-unknown")) return;
  const type = card.dataset.plant;
  dragState.active = true;
  dragState.item = type;
  dragState.source = card;
  dragState.moved = false;
  dragState.fromDex = true;
  dragState.ghost = card.querySelector(".item-icon").cloneNode(true);
  dragState.ghost.classList.add("drag-ghost");
  document.body.appendChild(dragState.ghost);
  moveDragGhost(event.clientX, event.clientY);
  card.setPointerCapture(event.pointerId);
}

dexLoadoutEl.addEventListener("click", (event) => {
  const card = event.target.closest("[data-item]");
  if (!card) return;
  selectItem(card.dataset.item);
  renderDex();
});

startButton.addEventListener("click", () => {
  state.startedAt = performance.now();
  resetGame();
});

overlayButton.addEventListener("click", () => {
  if (state.lastWon && state.level < MAX_LEVEL) {
    state.level += 1;
  }
  state.startedAt = performance.now();
  resetGame();
});

window.addEventListener("resize", () => {
  makeGrid();
  state.plants.forEach(updatePlantPosition);
  state.plants.forEach((plant) => refreshPlantStack(plant.row, plant.col));
  carLayer.querySelectorAll(".car-button").forEach((button) => {
    const pos = positionFor(Number(button.dataset.row), 0);
    button.style.top = `${pos.y}px`;
  });
  updateBossPosition();
  renderShop();
});

makeGrid();
renderShop();
updateHud();
setStatus("准备开局");
