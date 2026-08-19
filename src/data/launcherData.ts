import { CheatConfig, CheatScript, NewsItem } from '../types';

export const OFFICIAL_CONFIGS: CheatConfig[] = [
  {
    id: 'cfg_funtime_rage',
    name: 'FunTime HvH Rage (GrimAC 0%)',
    author: 'd3xcore',
    server: 'FunTime (mc.funtime.su)',
    category: 'HvH Rage',
    rating: 5.0,
    downloads: 18450,
    description: 'Официальный топовый конфиг для Анархий FunTime. Идеальная Killaura 3.8, Grim Velocity JumpReset 0%, AutoBuy снайпер и моментальный AutoTotem.',
    isOfficial: true,
    version: '1.21.4',
    modulesCount: 28,
    configCode: 'DELTA-CFG-FUNTIME-RAGE-2026-X992',
    tags: ['GrimAC', 'FunTime', 'Rage', 'JumpReset 0%', 'AutoTotem']
  },
  {
    id: 'cfg_reallyworld_closet',
    name: 'ReallyWorld Legit / Closet PvP',
    author: 'DeltaTeam',
    server: 'ReallyWorld (mc.reallyworld.ru)',
    category: 'Closet Legit',
    rating: 4.9,
    downloads: 14210,
    description: 'Полностью легитный конфиг для грифа без шанса бана на проверках. Smooth Aim Assist, HitBoxes 0.2, TriggerBot и кастомный ESP.',
    isOfficial: true,
    version: '1.21.4',
    modulesCount: 16,
    configCode: 'DELTA-CFG-RW-LEGIT-SMOOTH-0041',
    tags: ['ReallyWorld', 'Legit', 'Closet', 'Staff Proof', 'HitBoxes']
  },
  {
    id: 'cfg_holyworld_anarchy',
    name: 'HolyWorld Anarchy Anchor & Crystal',
    author: 'NightLord',
    server: 'HolyWorld (mc.holyworld.ru)',
    category: 'Anarchy',
    rating: 4.8,
    downloads: 9830,
    description: 'Специальный конфиг под Кристалл PvP и Якоря возрождения. Auto Explosion 25ms, AutoTotem Slot Swap, ElytraFly 2.2x и FakeLag.',
    isOfficial: false,
    version: '1.21.4',
    modulesCount: 22,
    configCode: 'DELTA-CFG-HOLY-CRYSTAL-ANCHOR-8821',
    tags: ['HolyWorld', 'CrystalPvP', 'AnchorMacro', 'VulcanBypass']
  },
  {
    id: 'cfg_hypixel_skywars',
    name: 'Hypixel Watchdog & Intave Bypass',
    author: 'GhostUser_v2',
    server: 'Hypixel (mc.hypixel.net)',
    category: 'PvP Tournament',
    rating: 4.9,
    downloads: 12900,
    description: 'Безупречный обход Watchdog и Intave. Silent Scaffold, FastBridge, Velocity 80% horizontal, AutoArmor и Sprint.',
    isOfficial: false,
    version: '1.16.5',
    modulesCount: 19,
    configCode: 'DELTA-CFG-HYPIXEL-INTAVE-BYPASS-5512',
    tags: ['Hypixel', 'Watchdog', 'Scaffold', 'Intave', 'SkyWars']
  },
  {
    id: 'cfg_2b2t_travel',
    name: '2b2t Travel & Elytra+ Anarchy',
    author: 'AnarchyKing_2b2t',
    server: '2b2t (2b2t.org)',
    category: 'Anarchy',
    rating: 4.9,
    downloads: 8740,
    description: 'Конфиг для путешествий по хайвеям Незера на 2b2t. PacketFly, Freecam, AutoEat, HighwayBuilder, Tracers и AntiHunger.',
    isOfficial: false,
    version: '1.16.5',
    modulesCount: 24,
    configCode: 'DELTA-CFG-2B2T-PACKETFLY-TRAVEL-9914',
    tags: ['2b2t', 'PacketFly', 'Freecam', 'Highway', 'Anarchy']
  }
];

export const OFFICIAL_SCRIPTS: CheatScript[] = [
  {
    id: 'script_grim_disabler',
    name: 'GrimAC_Disabler_v4.2.lua',
    author: 'd3xcore',
    type: 'lua',
    version: '4.2',
    description: 'Перехват сетевых пакетов движения C03PacketPlayer и отмена транзакций предсказания коллизий античита GrimAC 2026.',
    enabled: true,
    category: 'Bypass',
    codePreview: `-- Delta Client GrimAC Disabler Script v4.2
local GrimHook = {}
function onPacketSend(packet)
    if packet:getId() == "C03PacketPlayer" then
        if Client.isJumpResetActive() then
            packet:setY(packet:getY() + 0.00001)
            packet:setOnGround(true)
        end
    end
end
Event.register("PacketSend", onPacketSend)`
  },
  {
    id: 'script_matrix_fakelag',
    name: 'Matrix_FakeLag_Desync.js',
    author: 'DeltaTeam',
    type: 'js',
    version: '2.1',
    description: 'Симуляция лагов для пропуска тиков проверки хитбоксов и дистанции атаки на серверах с Matrix Anticheat.',
    enabled: true,
    category: 'Bypass',
    codePreview: `// Delta Client Matrix Desync JS Engine
const fakeLag = {
  ticks: 0,
  maxDelay: 120,
  onTick() {
    if (Player.inCombat && this.ticks++ % 4 === 0) {
      Network.holdPackets(this.maxDelay);
    }
  }
};
registerEvent('onTick', () => fakeLag.onTick());`
  },
  {
    id: 'script_autototem_slot',
    name: 'AutoTotem_DeepSlot_Swap.lua',
    author: 'NightRage',
    type: 'lua',
    version: '1.8',
    description: 'Мгновенный поиск тотема в любом слоте инвентаря (включая хотбар и рюкзаки) и перемещение в левую руку за 0 мс.',
    enabled: true,
    category: 'Combat',
    codePreview: `-- AutoTotem Deep Inventory Search
function onHealthUpdate(health)
    if health <= 8.0 and not Inventory.hasOffhandItem("totem_of_undying") then
        local slot = Inventory.findItem("totem_of_undying")
        if slot ~= -1 then
            Inventory.windowClick(slot, 45, "SWAP")
        end
    end
end
Event.register("HealthChange", onHealthUpdate)`
  },
  {
    id: 'script_crystal_trap',
    name: 'AutoTrap_Obsidian_Box.lua',
    author: 'PvP_Master_RU',
    type: 'lua',
    version: '3.0',
    description: 'Автоматическая постройка обсидиановой коробки вокруг таргет-игрока для проведения комбо кристаллами Энда.',
    enabled: false,
    category: 'Combat',
    codePreview: `-- Obsidian AutoTrap Script for Crystal PvP
function onTargetAcquired(target)
    local pos = target:getPosition()
    local offsets = {{0,2,0}, {1,1,0}, {-1,1,0}, {0,1,1}, {0,1,-1}}
    for _, off in ipairs(offsets) do
        World.placeBlock(pos.x + off[1], pos.y + off[2], pos.z + off[3], "obsidian")
    end
end`
  },
  {
    id: 'script_glass_hud',
    name: 'Delta_Glass_HUD_Renderer.js',
    author: 'd3xcore',
    type: 'js',
    version: '1.4',
    description: 'Кастомный шейдер размытия фона и неоновые индикаторы боевого состояния, пинга и количества тотемов.',
    enabled: true,
    category: 'Render',
    codePreview: `// Delta Glass HUD Custom Theme
Render.registerHUDLayer((ctx) => {
  ctx.drawGlassRect(10, 10, 240, 60, "#8b5cf6", 0.35);
  ctx.drawText("DELTA CLIENT v1.21.4", 18, 22, "#ffffff", "bold 14px");
  ctx.drawText("FPS: " + Engine.getFPS() + " | PING: " + Network.getPing(), 18, 42, "#10b981", "12px");
});`
  }
];

export const LAUNCHER_NEWS: NewsItem[] = [
  {
    id: 'news_promo_30d',
    title: '🎁 Бесплатная PRO подписка на 30 дней для всех новых пользователей!',
    tag: 'Promo',
    date: '19 Августа 2026',
    author: 'd3xcore',
    desc: 'В честь глобального обновления Delta Client v1.21.4 каждый зарегистрированный игрок автоматически получает полный доступ Pro на целый месяц без ограничений!',
    content: 'Приветствуем всех игроков Delta Client! Мы рады сообщить, что в честь масштабного релизного обновления v1.21.4 каждому новому пользователю активируется бесплатная PRO подписка на 30 дней! Вам доступны все 60+ боевых модулей, обходы GrimAC 2026 и Matrix 7, Cloud CFG маркет, кастомные плащи и крылья. Приятной игры на FunTime, ReallyWorld, HolyWorld и других серверах!',
    likes: 342
  },
  {
    id: 'news_1',
    title: 'Delta Client v1.21.4 (Recode Update 2026)',
    tag: 'Release',
    date: '19 Августа 2026',
    author: 'd3xcore',
    desc: 'Масштабный релиз: полная поддержка Minecraft 1.21.4 Fabric, 60+ переписанных модулей, 0% JumpReset обход GrimAC, умный AutoBuy снайпер и новый HUD редактор.',
    content: 'Завершен масштабный рекод ядра Delta Core под актуальный Fabric 0.16.9. Интегрирован новый рендер конвейер OpenGL 4.6, поддержка кастомных шейдеров Chams и Glass HUD, глубокая оптимизация потребления памяти.',
    likes: 218
  },
  {
    id: 'news_2',
    title: 'Обход GrimAC & Matrix 7 на FunTime и ReallyWorld',
    tag: 'Bypass',
    date: '16 Августа 2026',
    author: 'DeltaTeam',
    desc: 'Обновлены алгоритмы ротаций KillAura и расчет угла Raycast. Полный иммунитет к детектам Silent Aim и Knockback reduction.',
    content: 'Новый модуль GrimVelocity JumpReset снижает отдачу ровно до 0% без флагов на перемещение по Y. KillAura с динамическим Smooth Aim полностью имитирует движения мыши киберспортсмена.',
    likes: 189
  },
  {
    id: 'news_3',
    title: 'Новая Cloud-система конфигов, скриптов и кастомизации',
    tag: 'Features',
    date: '12 Августа 2026',
    author: 'd3xcore',
    desc: 'Загружайте и делитесь своими CFG прямо из лаунчера. Поддержка Lua/JS скриптов с прямым доступом к Minecraft JVM Bytecode и студия 3D плащей.',
    content: 'Добавлен встроенный Lua/JS движок с перехватом сетевых пакетов C03PacketPlayer, а также магазин кастомизации с анимированными плащами, крыльями и нимбами.',
    likes: 156
  }
];
