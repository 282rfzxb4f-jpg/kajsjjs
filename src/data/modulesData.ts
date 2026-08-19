import { ClientModule, HUDElementConfig, AutoBuyItem, UserAccount } from '../types';

export const INITIAL_MODULES: ClientModule[] = [
  // ==========================================
  // COMBAT
  // ==========================================
  {
    id: 'antibot',
    name: 'Anti Bot',
    category: 'Combat',
    description: 'Удаляет фантомных ботов античитов (GrimAC, Matrix, Polar) из таргета KillAura.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'mode', name: 'Режим детекта', type: 'select', value: 'Grim + Matrix Strict', options: ['Grim + Matrix Strict', 'TabList Check', 'Invisible Checks', 'UUID Watcher'] },
      { id: 'remove_ghosts', name: 'Игнорировать невидимых', type: 'boolean', value: true }
    ]
  },
  {
    id: 'killaura',
    name: 'Aura',
    category: 'Combat',
    description: 'Автоматически атакует вражеские цели и мобов в радиусе действия.',
    enabled: true,
    bind: 'R',
    settings: [
      { id: 'range', name: 'Радиус атаки', type: 'slider', value: 3.6, min: 3.0, max: 6.0, step: 0.1 },
      { id: 'aps', name: 'Скорость ударов (CPS)', type: 'slider', value: 14, min: 1, max: 20, step: 1 },
      { id: 'rotation', name: 'Тип наводки', type: 'select', value: 'Smooth Grim 1.21', options: ['Instant', 'Smooth Grim 1.21', 'Legit Matrix', 'Vulcan Smart'] },
      { id: 'target_players', name: 'Игроки', type: 'boolean', value: true },
      { id: 'target_mobs', name: 'Мобы', type: 'boolean', value: false },
      { id: 'shield_break', name: 'Пробитие щита топором', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autoarmor',
    name: 'Auto Armor',
    category: 'Combat',
    description: 'Мгновенно экипирует лучшую броню из инвентаря с расчетом чар защиты.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'delay_ms', name: 'Задержка (мс)', type: 'slider', value: 100, min: 0, max: 300, step: 10 },
      { id: 'smart_protection', name: 'Учет Защиты IV', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autoexp',
    name: 'Auto EXP',
    category: 'Combat',
    description: 'Автоматически бросает пузырьки опыта под ноги для быстрой починки экипировки Mending.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'pitch', name: 'Угол броска вниз', type: 'slider', value: 90, min: 70, max: 90, step: 1 },
      { id: 'durability_trigger', name: 'Порог прочности (%)', type: 'slider', value: 35, min: 10, max: 80, step: 5 }
    ]
  },
  {
    id: 'autoexplosion',
    name: 'Auto Explosion',
    category: 'Combat',
    description: 'Мгновенный взрыв кристаллов Энда и Якорей возрождения (Anchor Macro).',
    enabled: true,
    bind: 'C',
    settings: [
      { id: 'mode', name: 'Тип взрыва', type: 'select', value: 'Anchor + Crystal Combo', options: ['Anchor + Crystal Combo', 'Only Crystals', 'Only Anchors'] },
      { id: 'speed_ms', name: 'Задержка взрыва (мс)', type: 'slider', value: 25, min: 0, max: 100, step: 5 },
      { id: 'self_damage_protect', name: 'Защита от самоурона', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autopotion',
    name: 'Auto Potion',
    category: 'Combat',
    description: 'Автоматический бафф зельями Силы II, Скорости II и Мгновенного исцеления.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'health_trigger', name: 'Порог лечения (HP)', type: 'slider', value: 10, min: 4, max: 16, step: 1 },
      { id: 'smart_switch', name: 'Быстрый свап слота', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autoswap',
    name: 'Auto Swap',
    category: 'Combat',
    description: 'Авто-свап щита, тотема, булавы и меча в зависимости от боевой ситуации.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'mace_combo', name: 'Свап на булаву в падении', type: 'boolean', value: true },
      { id: 'shield_block', name: 'Свап щита от стрел', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autototem',
    name: 'Auto Totem',
    category: 'Combat',
    description: 'Мгновенная вставка Тотема бессмертия в левую руку (Offhand) при падении HP.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'health_threshold', name: 'Порог срабатывания (HP)', type: 'slider', value: 8, min: 2, max: 16, step: 1 },
      { id: 'mode', name: 'Режим перекладывания', type: 'select', value: 'Grim Fast Packet', options: ['Grim Fast Packet', 'Matrix Inventory', 'Matrix Click'] }
    ]
  },
  {
    id: 'grimvelocity',
    name: 'Grim Velocity (0% JumpReset)',
    category: 'Combat',
    description: 'Полный обход античита GrimAC 2026 на отдачу через прыжковый сброс вектора импульса.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'mode', name: 'Алгоритм обхода', type: 'select', value: 'Grim JumpReset 2026', options: ['Grim JumpReset 2026', 'Matrix Ground Reducer', 'Vulcan Packet Delay', 'Reverse 0%'] },
      { id: 'horizontal', name: 'Горизонтальный множитель (%)', type: 'slider', value: 0, min: 0, max: 100, step: 5 },
      { id: 'vertical', name: 'Вертикальный множитель (%)', type: 'slider', value: 100, min: 0, max: 100, step: 5 }
    ]
  },
  {
    id: 'fakelagmatrix',
    name: 'FakeLag Matrix Desync',
    category: 'Combat',
    description: 'Имитация сетевой задержки для противника с рассинхронизацией хитбоксов на сервере.',
    enabled: true,
    bind: 'V',
    settings: [
      { id: 'delay_ticks', name: 'Задержка пакетов (тики)', type: 'slider', value: 6, min: 1, max: 20, step: 1 },
      { id: 'on_attack_only', name: 'Только во время атаки', type: 'boolean', value: true }
    ]
  },
  {
    id: 'hitboxes',
    name: 'Hit Boxes',
    category: 'Combat',
    description: 'Расширяет хитбоксы противников для легкого попадания без точного наведения.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'expansion', name: 'Размер расширения', type: 'slider', value: 0.35, min: 0.1, max: 1.5, step: 0.05 }
    ]
  },
  {
    id: 'itemhelper',
    name: 'Item Helper',
    category: 'Combat',
    description: 'Автоматическое использование паутины, зелий урона и стрел с эффектами.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'web_trap', name: 'Авто-ловушка паутиной', type: 'boolean', value: true }
    ]
  },
  {
    id: 'macehelper',
    name: 'Mace Helper',
    category: 'Combat',
    description: 'Новая функция 1.21: авто-расчет и удар тяжелой булавой с высоты для ваншота.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'fall_height', name: 'Мин. высота падения', type: 'slider', value: 4.5, min: 2.0, max: 15.0, step: 0.5 },
      { id: 'auto_windcharge', name: 'Авто-подскок на Wind Charge', type: 'boolean', value: true }
    ]
  },
  {
    id: 'nofrienddamage',
    name: 'No Friend Damage',
    category: 'Combat',
    description: 'Запрещает наносить урон друзьям, тимейтам и соклановцам.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'clan_protect', name: 'Защита клана', type: 'boolean', value: true }
    ]
  },
  {
    id: 'noserverdesync',
    name: 'No Server Desync',
    category: 'Combat',
    description: 'Предотвращает рассинхронизацию пакетов атаки между клиентом и сервером.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'packet_sync', name: 'Синхронизация тиков', type: 'boolean', value: true }
    ]
  },
  {
    id: 'noslotchange',
    name: 'No Slot Change',
    category: 'Combat',
    description: 'Защита от сброса активного слота хотбара во время каста зелий/предметов.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'tapemouse',
    name: 'Tape Mouse',
    category: 'Combat',
    description: 'Автоматическое зажатие ЛКМ/ПКМ без спама кликов (эмуляция зажатой кнопки).',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'button', name: 'Кнопка мыши', type: 'select', value: 'Left Click (ЛКМ)', options: ['Left Click (ЛКМ)', 'Right Click (ПКМ)'] }
    ]
  },
  {
    id: 'shifttap',
    name: 'Shift TAP',
    category: 'Combat',
    description: 'Сброс спринта и крауч-тап для резкого снижения отдачи и увеличения комбо.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'delay', name: 'Задержка тапа (мс)', type: 'slider', value: 40, min: 20, max: 150, step: 5 }
    ]
  },
  {
    id: 'aimhelper',
    name: 'AimHelper',
    category: 'Combat',
    description: 'Плавная доводка прицела на врага с имитацией естественных движений руки.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'smoothness', name: 'Плавность движения', type: 'slider', value: 5.5, min: 1.0, max: 15.0, step: 0.5 },
      { id: 'fov', name: 'Угол обзора (FOV)', type: 'slider', value: 75, min: 20, max: 180, step: 5 }
    ]
  },
  {
    id: 'triggerbot',
    name: 'Trigger Bot',
    category: 'Combat',
    description: 'Моментальный удар в миллисекунду наведения прицела на хитбокс противника.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'cooldown_sync', name: 'Удар только при 100% КД', type: 'boolean', value: true }
    ]
  },
  {
    id: 'crystaloptimizer',
    name: 'Crystal Optimizer',
    category: 'Combat',
    description: 'Сверхбыстрый расчет тиков взрыва кристаллов с защитой от самоурона (Функция от Delta).',
    enabled: true,
    bind: 'X',
    settings: [
      { id: 'speed', name: 'Скорость расчета (тиков)', type: 'slider', value: 1, min: 0, max: 3, step: 1 },
      { id: 'grim_bypass', name: 'Обход GrimAC 2026', type: 'boolean', value: true }
    ]
  },

  // ==========================================
  // MOVEMENT
  // ==========================================
  {
    id: 'airstuck',
    name: 'Air Stuck',
    category: 'Movement',
    description: 'Зависание в воздухе для уклонения от ударов врагов и падений.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'packet_hold', name: 'Удержание пакетов', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autododge',
    name: 'Auto Dodge',
    category: 'Movement',
    description: 'Автоматическое уклонение от летящих стрел, трезубцев и падающих наковален.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'arrows', name: 'Стрелы и трезубцы', type: 'boolean', value: true },
      { id: 'anvils', name: 'Наковальни', type: 'boolean', value: true }
    ]
  },
  {
    id: 'elytratarget',
    name: 'Elytra Target',
    category: 'Movement',
    description: 'Автонаведение и полет на элитрах прямо в выбранную цель.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'speed_pitch', name: 'Корректировка угла', type: 'slider', value: 45, min: 10, max: 90, step: 5 }
    ]
  },
  {
    id: 'fastbreak',
    name: 'Fast Break',
    category: 'Movement',
    description: 'Ускоренное разрушение блоков с обходом задержки между блоками.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'speed_mult', name: 'Множитель скорости', type: 'slider', value: 1.35, min: 1.0, max: 2.0, step: 0.05 }
    ]
  },
  {
    id: 'fly',
    name: 'Fly',
    category: 'Movement',
    description: 'Полет в режиме выживания с обходом серверных проверок движения (Grim / Matrix).',
    enabled: false,
    bind: 'G',
    settings: [
      { id: 'mode', name: 'Режим полета', type: 'select', value: 'Grim 2026 Boost', options: ['Grim 2026 Boost', 'Damage Glide', 'Vanilla', 'Matrix Boat'] },
      { id: 'speed', name: 'Скорость', type: 'slider', value: 1.6, min: 0.5, max: 4.0, step: 0.1 }
    ]
  },
  {
    id: 'freecamera',
    name: 'Free Camera',
    category: 'Movement',
    description: 'Свободный полет камеры сквозь стены для разведки баз и ловушек.',
    enabled: false,
    bind: 'U',
    settings: [
      { id: 'cam_speed', name: 'Скорость камеры', type: 'slider', value: 2.0, min: 0.5, max: 5.0, step: 0.5 }
    ]
  },
  {
    id: 'nocrouch',
    name: 'No Crouch',
    category: 'Movement',
    description: 'Убирает визуальное замедление и анимацию приседания при быстром перемещении.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'nodelay',
    name: 'No Delay',
    category: 'Movement',
    description: 'Убирает задержку прыжков и позволяет совершать непрерывный BHop.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'jump_delay', name: 'Задержка прыжка (тиков)', type: 'slider', value: 0, min: 0, max: 5, step: 1 }
    ]
  },
  {
    id: 'nopush',
    name: 'No Push',
    category: 'Movement',
    description: 'Игнорирование выталкивания игроками, мобами, текущей водой и поршнями.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'players', name: 'Игроки/мобы', type: 'boolean', value: true },
      { id: 'water', name: 'Вода', type: 'boolean', value: true }
    ]
  },
  {
    id: 'noslowdown',
    name: 'No Slow Down',
    category: 'Movement',
    description: 'Убирает замедление при еде, натягивании лука, щите и паутине.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'mode', name: 'Обход замедления', type: 'select', value: 'Grim Strict Packet', options: ['Grim Strict Packet', 'Matrix Fast', 'Vanilla'] },
      { id: 'eating', name: 'При еде', type: 'boolean', value: true },
      { id: 'webs', name: 'В паутине', type: 'boolean', value: true }
    ]
  },
  {
    id: 'safewalk',
    name: 'Safe Walk',
    category: 'Movement',
    description: 'Защита от падения с краев блоков при скоростном строительстве.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'scaffold',
    name: 'Scaffold',
    category: 'Movement',
    description: 'Скоростное возведение мостов под ногами в любом направлении.',
    enabled: false,
    bind: 'Z',
    settings: [
      { id: 'mode', name: 'Режим', type: 'select', value: 'Grim Fast Snap', options: ['Grim Fast Snap', 'Matrix Diagonal', 'Legit Eagle'] },
      { id: 'sprint', name: 'Спринт', type: 'boolean', value: true },
      { id: 'tower', name: 'Tower (подъем вверх)', type: 'boolean', value: true }
    ]
  },
  {
    id: 'screenwalk',
    name: 'Screen Walk',
    category: 'Movement',
    description: 'Возможность свободно бегать и драться с открытым инвентарем и меню.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'spider',
    name: 'Spider',
    category: 'Movement',
    description: 'Быстрое вертикальное лазание по стенам как паук.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'speed', name: 'Скорость подъема', type: 'slider', value: 0.35, min: 0.1, max: 1.0, step: 0.05 }
    ]
  },
  {
    id: 'waterjump',
    name: 'Water Jump',
    category: 'Movement',
    description: 'Автоматическое отталкивание от поверхности воды для буста скорости.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'sprint',
    name: 'Sprint',
    category: 'Movement',
    description: 'Постоянный авто-спринт во всех 4 направлениях (OmniSprint).',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'omni', name: 'Во всех направлениях', type: 'boolean', value: true }
    ]
  },

  // ==========================================
  // RENDER
  // ==========================================
  {
    id: 'ambience',
    name: 'Ambience',
    category: 'Render',
    description: 'Настройка кастомного времени суток, погоды и цвета тумана.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'time', name: 'Время суток', type: 'select', value: 'Midnight', options: ['Day', 'Sunset', 'Midnight', 'Spooky Purple'] }
    ]
  },
  {
    id: 'animations',
    name: 'Animations',
    category: 'Render',
    description: 'Плавные кастомные анимации блокирования и удара мечом в стиле 1.8 / 1.7.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'style', name: 'Стиль анимации', type: 'select', value: '1.7 BlockHit Smooth', options: ['1.7 BlockHit Smooth', 'Exhibition Swing', 'Slide Smooth'] }
    ]
  },
  {
    id: 'aspectratio',
    name: 'Aspect Ratio',
    category: 'Render',
    description: 'Изменение соотношения сторон экрана (Stretched 4:3) без смены разрешения.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'ratio', name: 'Соотношение', type: 'slider', value: 1.33, min: 1.0, max: 2.0, step: 0.05 }
    ]
  },
  {
    id: 'blockesp',
    name: 'Block ESP',
    category: 'Render',
    description: 'Подсвечивает ценные руды, сундуки, воронки, спавнеры и кристаллы.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'chests', name: 'Сундуки/Шалкеры', type: 'boolean', value: true },
      { id: 'ores', name: 'Древние обломки / Алмазы', type: 'boolean', value: true }
    ]
  },
  {
    id: 'boardspoofer',
    name: 'Board Spoofer',
    category: 'Render',
    description: 'Скрытие или замена никнеймов, баланса и IP на табло скорборда.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'fake_balance', name: 'Фейковый баланс', type: 'boolean', value: true }
    ]
  },
  {
    id: 'chinahat',
    name: 'China Hat',
    category: 'Render',
    description: 'Надевает стильную светящуюся китайскую конусную шляпу на голову вашего персонажа.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'radius', name: 'Радиус шляпы', type: 'slider', value: 0.7, min: 0.4, max: 1.2, step: 0.05 },
      { id: 'gradient', name: 'Цвет/Градиент', type: 'select', value: 'Cyan Blue Delta', options: ['Cyan Blue Delta', 'Rainbow Wave', 'Golden Luxury', 'Neon Pink'] }
    ]
  },
  {
    id: 'crosshair',
    name: 'Crosshair',
    category: 'Render',
    description: 'Кастомный анимированный прицел (круг, крестик, точка, индикатор кд).',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'style', name: 'Стиль прицела', type: 'select', value: 'Delta Dot + Circle', options: ['Delta Dot + Circle', 'Classic Cross', 'Dynamic Cooldown'] }
    ]
  },
  {
    id: 'entitybox',
    name: 'Entity Box',
    category: 'Render',
    description: '2D/3D цветные боксы вокруг игроков и мобов.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'mode', name: 'Тип бокса', type: 'select', value: '2D Corner Box', options: ['2D Corner Box', '3D Outline', 'Full Mesh'] }
    ]
  },
  {
    id: 'entityesp',
    name: 'Entity ESP',
    category: 'Render',
    description: 'Glow и Chams шейдеры подсвечивания игроков сквозь стены.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'style', name: 'Стиль подсветки', type: 'select', value: 'Glow Outline', options: ['Glow Outline', 'Color Chams', 'Flat Color'] },
      { id: 'health_bar', name: 'Полоска HP сбоку', type: 'boolean', value: true }
    ]
  },
  {
    id: 'fullbright',
    name: 'Full Bright',
    category: 'Render',
    description: 'Максимальная гамма 1000% без факелов и зелий в темноте.',
    enabled: true,
    bind: 'C',
    settings: [
      { id: 'gamma', name: 'Уровень гаммы (%)', type: 'slider', value: 1000, min: 100, max: 2000, step: 100 }
    ]
  },
  {
    id: 'handsshader',
    name: 'Hands Shader',
    category: 'Render',
    description: 'Переливающийся неоновый шейдер на руках и оружии.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'shader_type', name: 'Тип шейдера', type: 'select', value: 'Cosmic Gradient', options: ['Cosmic Gradient', 'Matrix Cyber', 'Hologram Grid'] }
    ]
  },
  {
    id: 'interface_theme',
    name: 'Interface',
    category: 'Render',
    description: 'Глобальные настройки интерфейса, шрифтов и эффекта размытия.',
    enabled: true,
    bind: 'RSHIFT',
    settings: [
      { id: 'blur', name: 'Размытие фона (Blur)', type: 'boolean', value: true },
      { id: 'glow', name: 'Свечение активных элементов', type: 'boolean', value: true }
    ]
  },
  {
    id: 'itemphysic',
    name: 'Item Physic',
    category: 'Render',
    description: '3D реалистичная физика падающих предметов на землю.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'pointers',
    name: 'Pointers',
    category: 'Render',
    description: 'Стрелки по краям экрана, указывающие точное направление на врагов.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'radius', name: 'Радиус стрелок', type: 'slider', value: 80, min: 30, max: 150, step: 5 }
    ]
  },
  {
    id: 'predictions',
    name: 'Predictions',
    category: 'Render',
    description: 'Траектория полета стрел, жемчугов Края, зелий и кристаллов.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'pearls', name: 'Перлы Края', type: 'boolean', value: true },
      { id: 'arrows', name: 'Стрелы', type: 'boolean', value: true }
    ]
  },
  {
    id: 'removals',
    name: 'Removals',
    category: 'Render',
    description: 'Отключение эффектов слепоты, тошноты, огня на пол-экрана и тыквы.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'fire', name: 'Убрать огонь на экране', type: 'boolean', value: true },
      { id: 'blindness', name: 'Убрать слепоту/тьму', type: 'boolean', value: true }
    ]
  },
  {
    id: 'shulkerpreview',
    name: 'Shulker Preview',
    category: 'Render',
    description: 'Просмотр содержимого шалкер-боксов в инвентаре при наведении курсора.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'soundesp',
    name: 'Sound ESP',
    category: 'Render',
    description: 'Визуальные пульсирующие кольца на месте шагов, выстрелов и сундуков.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'viewmodel',
    name: 'View Model',
    category: 'Render',
    description: 'Настройка положения рук, меча и щита от первого лица (FOV, смещение X/Y/Z).',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'fov', name: 'Item FOV', type: 'slider', value: 110, min: 70, max: 140, step: 5 }
    ]
  },
  {
    id: 'scoreboard',
    name: 'Scoreboard HUD',
    category: 'Render',
    description: 'Отображает и настраивает серверную таблицу со статистикой, рангом, балансом и монетами.',
    enabled: true,
    bind: 'None',
    hasSubEditor: true,
    subEditorType: 'scoreboard',
    settings: [
      { id: 'custom_balance', name: 'Скрыть баланс', type: 'boolean', value: false },
      { id: 'glow_border', name: 'Неоновая рамка', type: 'boolean', value: true }
    ]
  },

  // ==========================================
  // PLAYER
  // ==========================================
  {
    id: 'actiontracker',
    name: 'Action Tracker',
    category: 'Player',
    description: 'Логирование действий врагов (когда съел гэпл, зажег якорь, свапнул тотем).',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'chat_alert', name: 'Уведомления в чат', type: 'boolean', value: true }
    ]
  },
  {
    id: 'antiafk',
    name: 'Anti AFK',
    category: 'Player',
    description: 'Периодические микро-движения и повороты камеры против авто-кика за АФК.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'jump', name: 'Микро-прыжки', type: 'boolean', value: true }
    ]
  },
  {
    id: 'aucreissue',
    name: 'Auc Reissue',
    category: 'Player',
    description: 'Автоматическое перевыставление просроченных лотов на аукционе.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'autoaccept',
    name: 'Auto Accept',
    category: 'Player',
    description: 'Автоматическое принятие телепортов /tpaccept от друзей и соклановцев.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'friends_only', name: 'Только от друзей', type: 'boolean', value: true }
    ]
  },
  {
    id: 'autoauth',
    name: 'Auto Auth',
    category: 'Player',
    description: 'Автоматический ввод пароля /login при входе на сервер.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'autoeat',
    name: 'Auto Eat',
    category: 'Player',
    description: 'Авто-поедание золотой моркови/яблок при падении полоски сытости или HP.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'hunger_trigger', name: 'Порог голода', type: 'slider', value: 14, min: 6, max: 19, step: 1 }
    ]
  },
  {
    id: 'autofish',
    name: 'Auto Fish',
    category: 'Player',
    description: 'Автоматическая рыбалка с идеальным таймингом подсечки.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'autoleave',
    name: 'Auto Leave',
    category: 'Player',
    description: 'Мгновенный выход с сервера при появлении админа или при критическом HP.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'health_trigger', name: 'Порог HP для выхода', type: 'slider', value: 4, min: 2, max: 10, step: 1 }
    ]
  },
  {
    id: 'autorespawn',
    name: 'Auto Respawn',
    category: 'Player',
    description: 'Моментальное возрождение после смерти без показа экрана Death Screen.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'autotool',
    name: 'Auto Tool',
    category: 'Player',
    description: 'Автоматический выбор лучшего инструмента под ломаемый блок.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'captchasolver',
    name: 'Captcha Solver',
    category: 'Player',
    description: 'Распознавание и авто-решение капчи на русскоязычных серверах (FunTime, ReallyWorld).',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'funtime_mode', name: 'Оптимизация под FunTime', type: 'boolean', value: true }
    ]
  },
  {
    id: 'cheststealer',
    name: 'Chest Stealer',
    category: 'Player',
    description: 'Мгновенный лут ценных предметов из сундуков и бочек.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'speed_ms', name: 'Задержка забора (мс)', type: 'slider', value: 35, min: 10, max: 200, step: 5 },
      { id: 'auto_close', name: 'Закрывать после лута', type: 'boolean', value: true }
    ]
  },
  {
    id: 'clickaction',
    name: 'Click Action',
    category: 'Player',
    description: 'Быстрые действия по клику в инвентаре (выбросить мусор, одеть сет).',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'deathcoords',
    name: 'Death Coords',
    category: 'Player',
    description: 'Автоматическое сохранение координат смерти в чате и маркерах.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'elytrahelper',
    name: 'Elytra Helper',
    category: 'Player',
    description: 'Авто-взлет на фейерверках и контроль скорости на элитрах.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'auto_firework', name: 'Авто-запуск фейерверка', type: 'boolean', value: true }
    ]
  },
  {
    id: 'fakelags',
    name: 'Fake Lags',
    category: 'Player',
    description: 'Имитация высокого пинга для рассинхронизации хитбокса у противников.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'lag_ms', name: 'Задержка пакетов (мс)', type: 'slider', value: 200, min: 50, max: 1000, step: 50 }
    ]
  },
  {
    id: 'fastexp',
    name: 'Fast EXP',
    category: 'Player',
    description: 'Ускоренное поглощение сфер опыта для мгновенной починки брони.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'fastload',
    name: 'Fast Load',
    category: 'Player',
    description: 'Оптимизация быстрой загрузки чанков мира без микрофризов.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'itemscroller',
    name: 'Item Scroller',
    category: 'Player',
    description: 'Быстрое перемещение стаков предметов колесиком мыши в инвентаре.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'lockslot',
    name: 'Lock Slot',
    category: 'Player',
    description: 'Блокировка от случайного выбрасывания ценных мечей и брони.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'openwalls',
    name: 'Open Walls',
    category: 'Player',
    description: 'Взаимодействие с сундуками, печками и верстаками сквозь стены.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'soundreducer',
    name: 'Sound Reducer',
    category: 'Player',
    description: 'Глушение раздражающих громких звуков порталов, наковален и молний.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'portal', name: 'Глушить порталы', type: 'boolean', value: true },
      { id: 'lightning', name: 'Глушить молнии', type: 'boolean', value: true }
    ]
  },
  {
    id: 'structures',
    name: 'Structures',
    category: 'Player',
    description: 'Поиск и подсветка структур: спавнеров, крепостей, данжей и баз.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'thirdperson',
    name: 'Third Person',
    category: 'Player',
    description: 'Кастомная свободная камера от третьего лица с регулировкой дистанции.',
    enabled: false,
    bind: 'F5',
    settings: [
      { id: 'distance', name: 'Дистанция камеры', type: 'slider', value: 4.0, min: 2.0, max: 10.0, step: 0.5 }
    ]
  },
  {
    id: 'windhop',
    name: 'Wind Hop',
    category: 'Player',
    description: 'Авто-использование ветровых зарядов Wind Charge для супер-прыжков.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'jump_boost', name: 'Множитель прыжка', type: 'slider', value: 2.2, min: 1.0, max: 4.0, step: 0.2 }
    ]
  },

  // ==========================================
  // MISC
  // ==========================================
  {
    id: 'ancientfarmer',
    name: 'Ancient Farmer',
    category: 'Misc',
    description: 'Автоматический фарм древних обломков в Незере с защитой от лавы.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'applefarmer',
    name: 'Apple Farmer',
    category: 'Misc',
    description: 'Авто-сбор золотых яблок и ресурсов с ферм.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'autobuy',
    name: 'Auto Buy',
    category: 'Misc',
    description: 'Автоматическая скупка дешевых предметов на аукционе по заданным фильтрам цены.',
    enabled: true,
    bind: 'None',
    hasSubEditor: true,
    subEditorType: 'autobuy',
    settings: [
      { id: 'speed_ms', name: 'Скорость проверки (мс)', type: 'slider', value: 80, min: 20, max: 300, step: 10 },
      { id: 'sound_alert', name: 'Звук при покупке', type: 'boolean', value: true },
      { id: 'auto_resell', name: 'Авто-перевыставление по рынку', type: 'boolean', value: false }
    ]
  },
  {
    id: 'autowarden',
    name: 'Auto Warden',
    category: 'Misc',
    description: 'Автоматический уворот от звукового удара Хранителя (Вардена).',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'chathelper',
    name: 'Chat Helper',
    category: 'Misc',
    description: 'Авто-ответчик в чате, фильтр спама и очистка мата.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'anti_spam', name: 'Анти-спам фильтр', type: 'boolean', value: true }
    ]
  },
  {
    id: 'clanupgrader',
    name: 'Clan Upgrader',
    category: 'Misc',
    description: 'Автоматическая прокачка перков и вклады в казну клана.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'collector',
    name: 'Collector',
    category: 'Misc',
    description: 'Авто-сбор выпавшего лута и ресурсов в радиусе вокруг игрока.',
    enabled: true,
    bind: 'None',
    settings: [
      { id: 'radius', name: 'Радиус сбора (блоки)', type: 'slider', value: 4.5, min: 2.0, max: 8.0, step: 0.5 }
    ]
  },
  {
    id: 'communication',
    name: 'Communication',
    category: 'Misc',
    description: 'Зашифрованный внутренний чат между пользователями Delta Client.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'fundeliver',
    name: 'Fun Deliver',
    category: 'Misc',
    description: 'Быстрая доставка лута на клановые базы и в схроны.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'mineassistant',
    name: 'Mine Assistant',
    category: 'Misc',
    description: 'Помощник авто-копания шахт с обнаружением руд и обходом лавы.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'nocommands',
    name: 'No Commands',
    category: 'Misc',
    description: 'Защита от случайной отправки ошибочных или опасных команд в чат.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'nointeract',
    name: 'No Interact',
    category: 'Misc',
    description: 'Запрет случайных кликов по стойкам для брони, дверям и рамкам в бою.',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'streamermode',
    name: 'Streamer Mode',
    category: 'Misc',
    description: 'Скрытие ников, названия сервера, координат и чата для стримов.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'hide_names', name: 'Скрывать ники', type: 'boolean', value: true },
      { id: 'hide_coords', name: 'Скрывать координаты', type: 'boolean', value: true }
    ]
  },
  {
    id: 'serverjoiner',
    name: 'Server Joiner',
    category: 'Misc',
    description: 'Автоматический реконнект к переполненным серверам и анархиям.',
    enabled: false,
    bind: 'None',
    settings: []
  },
  {
    id: 'serverassistant',
    name: 'Server Assistant',
    category: 'Misc',
    description: 'Помощник по быстрым командам сервера (/ah, /home, /clan, /rtp).',
    enabled: true,
    bind: 'None',
    settings: []
  },
  {
    id: 'nameprotect',
    name: 'Name Protect',
    category: 'Misc',
    description: 'Подмена своего никнейма на экране на выбранный кастомный ник.',
    enabled: false,
    bind: 'None',
    settings: [
      { id: 'fake_name', name: 'Кастомный ник', type: 'select', value: 'DeltaUser', options: ['DeltaUser', 'BypassGod', 'Steve', 'Notch'] }
    ]
  }
];

export const INITIAL_AUTOBUY_ITEMS: AutoBuyItem[] = [
  { id: 'totem', name: 'Тотем бессмертия', maxPrice: 45000, icon: '🌟', category: 'Бой', enabled: true },
  { id: 'gap', name: 'Зачарованное золотое яблоко', maxPrice: 85000, icon: '🍎', category: 'Еда', enabled: true },
  { id: 'netherite_chest', name: 'Незеритовый нагрудник З4', maxPrice: 350000, icon: '🛡️', category: 'Броня', enabled: true },
  { id: 'elytra', name: 'Элитры (Починка + Прочность)', maxPrice: 120000, icon: '🪽', category: 'Транспорт', enabled: true },
  { id: 'mace', name: 'Тяжелая булава 1.21', maxPrice: 480000, icon: '🔨', category: 'Оружие', enabled: true },
  { id: 'crystal', name: 'Кристалл Энда (стак x64)', maxPrice: 60000, icon: '🔮', category: 'Бой', enabled: true },
  { id: 'anchor', name: 'Якорь возрождения (стак x64)', maxPrice: 75000, icon: '⚓', category: 'Бой', enabled: false },
  { id: 'shulker_box', name: 'Шалкеровый ящик', maxPrice: 30000, icon: '📦', category: 'Хранилище', enabled: true }
];

export const INITIAL_HUD_ELEMENTS: HUDElementConfig[] = [
  { id: 'watermark', name: 'Watermark (Логотип)', x: 18, y: 16, visible: true, scale: 1 },
  { id: 'arraylist', name: 'Active Modules (Список)', x: 820, y: 16, visible: true, scale: 1 },
  { id: 'keystrokes', name: 'KeyStrokes (WASD/CPS)', x: 18, y: 320, visible: true, scale: 1 },
  { id: 'targethud', name: 'Target HUD (Инфо цели)', x: 400, y: 380, visible: true, scale: 1 },
  { id: 'armorhud', name: 'Armor & Equipment', x: 420, y: 520, visible: true, scale: 1 },
  { id: 'coords', name: 'Coordinates & FPS', x: 18, y: 580, visible: true, scale: 1 },
  { id: 'radar', name: '2D Radar Map', x: 820, y: 360, visible: true, scale: 1 },
  { id: 'scoreboard', name: 'Server Scoreboard', x: 820, y: 140, visible: true, scale: 1 }
];

export const INITIAL_SCOREBOARD_DATA = {
  title: '⚡ Анархия-224',
  serverIp: 'mc.funtime.su',
  username: 'Mr_droper_1',
  rank: '★ Игрок',
  balance: '180,000,000 $',
  tokens: '🎟 724',
  kills: 14,
  deaths: 2,
  timePlayed: '48ч',
  footerText: '🎁 Донат /don',
  visible: true
};

export const DEFAULT_ACCOUNTS: UserAccount[] = [
  {
    id: 'dev-d3xcore',
    username: 'd3xcore',
    tag: '#OWNER',
    type: 'Developer',
    role: 'developer',
    hasFullAccess: true,
    subscriptionPlan: 'Lifetime Developer',
    badge: 'OWNER',
    licenseKey: 'DELTA-DEV-D3XCORE-LIFETIME-ROOT',
    avatarSeed: 'd3xcore',
    lastUsed: 'Сейчас (Онлайн)',
    cape: 'Delta Royal Crown Cape',
    password: 'Vika19851',
    googleEmail: 'twister120fps@gmail.com',
    isGoogleLinked: true
  },
  {
    id: '1',
    username: 'Mr_droper_1',
    tag: '#1337',
    type: 'Cracked',
    role: 'user',
    hasFullAccess: true,
    subscriptionPlan: '30 Days Pro',
    badge: 'PRO',
    licenseKey: 'DELTA-PRO-30D-GIFT-1337',
    avatarSeed: 'steve',
    lastUsed: '2 часа назад',
    cape: 'Delta Celestial Neon',
    password: 'user1234'
  },
  {
    id: '2',
    username: 'AnarchyGod_2026',
    tag: '#7741',
    type: 'Microsoft',
    role: 'user',
    hasFullAccess: true,
    subscriptionPlan: '30 Days Pro',
    badge: 'PRO',
    licenseKey: 'DELTA-PRO-30D-GIFT-7741',
    avatarSeed: 'alex',
    lastUsed: 'Вчера, 22:40',
    cape: 'Minecon 2016 Enderman',
    password: 'propassword'
  },
  {
    id: '3',
    username: 'GrimBypasser',
    tag: '#9902',
    type: 'EasyMC',
    role: 'user',
    hasFullAccess: true,
    subscriptionPlan: '30 Days Pro',
    badge: 'PRO',
    licenseKey: 'DELTA-PRO-30D-GIFT-9902',
    avatarSeed: 'knight',
    lastUsed: '3 дня назад',
    cape: 'Cyberpunk Matrix Glitch',
    password: 'guestpass'
  }
];

export const DEFAULT_SERVERS = [
  {
    id: 'funtime',
    name: 'FunTime Anarchy & Grief',
    ip: 'mc.funtime.su',
    online: 7420,
    maxOnline: 10000,
    ping: 28,
    version: '1.16.5 - 1.21.4',
    motd: '§6★ §eFunTime §f| §aАнархия 1.21 §f| §cСкидки в /don!',
    icon: '⚡'
  },
  {
    id: 'reallyworld',
    name: 'ReallyWorld (RW Grief)',
    ip: 'mc.reallyworld.ru',
    online: 5190,
    maxOnline: 8000,
    ping: 34,
    version: '1.16.5 - 1.21.4',
    motd: '§dReallyWorld §f- §bГриферский сервер №1 §f| §eИвенты!',
    icon: '💎'
  },
  {
    id: 'holyworld',
    name: 'HolyWorld PvP Anarchy',
    ip: 'mc.holyworld.ru',
    online: 3820,
    maxOnline: 6000,
    ping: 42,
    version: '1.16.5 - 1.21.4',
    motd: '§c⚔ §4HolyWorld §f- §6Хардкорная Анархия без вайпов!',
    icon: '🔥'
  },
  {
    id: '2b2t',
    name: '2b2t Anarchy Server',
    ip: '2b2t.org',
    online: 250,
    maxOnline: 250,
    ping: 110,
    version: '1.20.4',
    motd: '§42b2t §7- The oldest anarchy server in Minecraft',
    icon: '☠️'
  }
];
