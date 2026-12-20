// Lymma Live Demo Catalog — strictly aligned with main branch (4d37acb)
window.LYMMA_DEMO_DATA = {
  mainVideoPath: 'assets/videos/main-demo.mp4',
  repoUrl: 'https://gitee.com/huangyaozeng5201/lymma',
  deckPdfPath: 'assets/deck/Lymma-BayHack2026-Deck.pdf',

  chapters: [
    {
      id: 'main-live',
      indexLabel: '00',
      category: 'main',
      categoryLabel: '现场主演示',
      title: '现场完整演示录屏（可一键替换 / 拖拽直播）',
      shortTitle: '现场主视频槽',
      src: 'assets/videos/main-demo.mp4',
      poster: 'assets/images/cover-opt.jpg',
      duration: '自定义',
      resolution: '16:9 / 任意比例',
      aspect: 'landscape',
      isMainSlot: true,
      cues: [
        '将录制好的演示视频命名为 main-demo.mp4 放入 assets/videos/ 即自动作为默认首播',
        '现场也可直接拖入本机 .mp4 / .mov / .webm 文件，浏览器离线零上传即时投屏',
        '也可直接点击下方 01–13 实景分镜，开启全自动连播演示'
      ]
    },
    {
      id: 'iphone-interactions',
      indexLabel: '01',
      category: 'iphone',
      categoryLabel: 'iPhone 实景',
      title: 'iPhone 全链路交互实录（语音排期 · 日历 · 饮食 · 社群）',
      shortTitle: 'iPhone 全链路交互',
      src: 'assets/videos/lymma-iphone-interactions.mp4?v=3tab',
      poster: 'assets/images/phone-home.jpg',
      duration: '0:32',
      resolution: '780×1688',
      aspect: 'portrait',
      cues: [
        '采用最新三栏底部导航（运动 · 健康 · 社交），完整串联墨驰对话、智能排期、相机计次核对、安全菜谱、体重趋势与徽章库',
        '887 项标准动作 + 24 道 Atwater 核验菜谱（7 类过敏原过滤）双白名单防幻觉，所有草稿必须本人确认后才落盘',
        '核心训练记录、日历、饮食与 6 大圈子离线指导卡在断网状态下全部可用'
      ]
    },
    {
      id: 'mochi-stage',
      indexLabel: '02',
      category: 'mochi',
      categoryLabel: '墨驰陪伴',
      title: '墨驰 2D 动态小屋与三栏主舞台',
      shortTitle: '墨驰舞台交互',
      src: 'assets/videos/mochi-stage-v1-demo.mp4?v=3tab',
      poster: 'assets/images/phone-home.jpg',
      duration: '0:12',
      resolution: '780×1688',
      aspect: 'portrait',
      cues: [
        '轻量 2D 烘焙光影 + 40 帧精灵动画替代高功耗重渲染，老机型同样省电不发烫',
        '手表会话与手机确认日记共同驱动墨驰 5 级 XP 成长与每日充能胶囊',
        '6 大主练肌群 48h 负荷 + 30 天组数实时联动，识别薄弱部位一键唤起墨驰补强'
      ]
    },
    {
      id: 'vision-squat',
      indexLabel: '03',
      category: 'vision',
      categoryLabel: '2D 骨架视觉',
      title: '端侧 Vision 2D 骨架 · ① 徒手深蹲',
      shortTitle: '视觉 · 徒手深蹲',
      src: 'assets/videos/lymma-demo-squat.mp4',
      poster: 'assets/images/squat-guide.jpg',
      duration: '0:04',
      resolution: '1292×760',
      aspect: 'landscape',
      cues: [
        '纯端侧 Apple Vision 提取 14 关节 2D 骨架，原始相机画面 0 字节上传云端',
        '免手选动作自动识别 5 大力量项目，绿观测 / 灰未知清晰反馈遮挡状态',
        '自动计次仅生成草稿，组后在 ReviewSheet 本人核对或改数后才正式入账'
      ]
    },
    {
      id: 'vision-curl',
      indexLabel: '04',
      category: 'vision',
      categoryLabel: '2D 骨架视觉',
      title: '端侧 Vision 2D 骨架 · ② 哑铃弯举',
      shortTitle: '视觉 · 哑铃弯举',
      src: 'assets/videos/lymma-demo-curl.mp4',
      poster: 'assets/images/curl-guide.jpg',
      duration: '0:04',
      resolution: '1292×760',
      aspect: 'landscape',
      cues: [
        '实时追踪肩—肘—腕关节夹角与行程峰谷，过滤微小抖动误计次',
        '全程离线语音提示「姿势正确」并记录组次草稿，不打断训练节奏',
        '底层 20 条纠偏规则已通过自动化单测，后续版本按节奏开放至主界面'
      ]
    },
    {
      id: 'vision-press',
      indexLabel: '05',
      category: 'vision',
      categoryLabel: '2D 骨架视觉',
      title: '端侧 Vision 2D 骨架 · ③ 哑铃卧推',
      shortTitle: '视觉 · 哑铃卧推',
      src: 'assets/videos/lymma-demo-press.mp4',
      poster: 'assets/images/press-guide.jpg',
      duration: '0:04',
      resolution: '1292×760',
      aspect: 'landscape',
      cues: [
        '开练 → 开始训练一步直达，手机支起即可自动进入动作识别与计数',
        '与 Apple Watch 200Hz 感知共用纯 Swift Foundation TrainingCore 规则层',
        '双端基于 sourceID 幂等去重，重复同步绝不重复记组或误发徽章'
      ]
    },
    {
      id: 'vision-raise',
      indexLabel: '06',
      category: 'vision',
      categoryLabel: '2D 骨架视觉',
      title: '端侧 Vision 2D 骨架 · ④ 哑铃侧平举',
      shortTitle: '视觉 · 哑铃侧平举',
      src: 'assets/videos/lymma-demo-raise.mp4',
      poster: 'assets/images/raise-guide.jpg',
      duration: '0:04',
      resolution: '1292×760',
      aspect: 'landscape',
      cues: [
        '追踪双臂外展轨迹与高度对称区间，适配居家与健身房单人独自训练场景',
        '缺测关节标灰不填零，避免盲目猜测导致的错误指导',
        '完整兼容 iOS 18+ 原生 Vision 姿态接口，免费 Apple Account 即可真机直签运行'
      ]
    },
    {
      id: 'vision-row',
      indexLabel: '07',
      category: 'vision',
      categoryLabel: '2D 骨架视觉',
      title: '端侧 Vision 2D 骨架 · ⑤ 单臂划船',
      shortTitle: '视觉 · 单臂划船',
      src: 'assets/videos/lymma-demo-row.mp4',
      poster: 'assets/images/row-guide.jpg',
      duration: '0:04',
      resolution: '1292×760',
      aspect: 'landscape',
      cues: [
        '识别俯身拉举节奏与单侧动作完整周期，覆盖胸 / 背 / 肩 / 臂 / 腿 5 大核心动作',
        '确认保存后同步刷新 30 天主练肌群分布条，让背部薄弱短板一目了然',
        '原始视频永留本机不上传，彻底消除独自练相机拍摄的隐私顾虑'
      ]
    },
    {
      id: 'mochi-daylight',
      indexLabel: '08',
      category: 'mochi',
      categoryLabel: '墨驰陪伴',
      title: '墨驰小屋昼夜烘焙光影（NOAA 零定位算法）',
      shortTitle: '小屋 · 昼夜光影',
      src: 'assets/videos/lymma-mochi-room-daylight.mp4',
      poster: 'assets/images/room-sunset.jpg',
      duration: '0:06',
      resolution: '720×720',
      aspect: 'square',
      cues: [
        '基于 NOAA 太阳高度角公式按本机时区本地推算晨光、暮色与夜色，0 GPS 权限依赖',
        '3 套烘焙光影贴图自然平滑过渡，陪伴覆盖从早间热身到夜间放松的每一时段',
        '纯 2D 图层合成无重型 3D 着色器开销，高帧流畅且极度省电'
      ]
    },
    {
      id: 'mochi-walk',
      indexLabel: '09',
      category: 'mochi',
      categoryLabel: '墨驰陪伴',
      title: '墨驰小屋深度遮挡漫步与器材互动',
      shortTitle: '小屋 · 深度遮挡',
      src: 'assets/videos/lymma-mochi-room-walk.mp4',
      poster: 'assets/images/room-night-skip.jpg',
      duration: '0:20',
      resolution: '760×816',
      aspect: 'square',
      cues: [
        '通过前后景深度遮挡层实现自然穿梭感，墨驰会在瑜伽垫、哑铃架与跑步机间自由切换状态',
        '训练状态与日常步数即时映射至角色动作（热身、举铁、跳绳、休息）',
        '情绪陪伴与硬核数据同源绑定，让坚持训练拥有即时正向回馈'
      ]
    },
    {
      id: 'mochi-steps',
      indexLabel: '10',
      category: 'mochi',
      categoryLabel: '墨驰陪伴',
      title: '墨驰日常步态与活力反馈动画',
      shortTitle: '小屋 · 日常步态',
      src: 'assets/videos/lymma-mochi-room-steps.mp4',
      poster: 'assets/images/room-morning.jpg',
      duration: '0:09',
      resolution: '720×720',
      aspect: 'square',
      cues: [
        '40 帧手绘精灵序列化驱动，保证动作圆润灵动无僵硬机械感',
        '支持在单账号 Keychain PBKDF2 60 万次隔离空间内保存专属陪伴进度',
        '无网状态下所有动画与成长反馈完整本地运行'
      ]
    },
    {
      id: 'water-level',
      indexLabel: '11',
      category: 'brand',
      categoryLabel: '交互与动效',
      title: '饮食饮水动态液面交互演示',
      shortTitle: '饮水液面动效',
      src: 'assets/videos/lymma-water-level.mp4',
      poster: 'assets/images/nutrition-compact.jpg',
      duration: '0:06',
      resolution: '1280×664',
      aspect: 'landscape',
      cues: [
        '一键 +250 mL 快捷饮水配合实时波浪液面反馈，降低健康打卡心智负担',
        '与 24 道安全菜谱、蛋白质 / 碳水 / 脂肪宏量进度条同屏联动',
        '所有体重、体脂与饮水原始数值留存本机，仅在复盘时向云端发送脱敏趋势枚举'
      ]
    },
    {
      id: 'launch-dark',
      indexLabel: '12',
      category: 'brand',
      categoryLabel: '交互与动效',
      title: 'Apple Watch 深色品牌冷启动动画（围巾飘动成 Lymma）',
      shortTitle: '品牌启动 · 深色版',
      src: 'assets/videos/lymma-logo-launch-dark.mp4',
      poster: 'assets/images/watch-tour.jpg',
      duration: '0:03',
      resolution: '640×640',
      aspect: 'square',
      cues: [
        '原创 Q 版马探头与围巾随风飘展成 L·M 字母形态，专为 watchOS OLED 深色表盘精调',
        '已实机验证二次切回不闪现旧页面缓存，丝滑过渡至「力量 / 跑步」极简双入口',
        'Apple Watch Series 10 免费个人账号直签装机即运行'
      ]
    },
    {
      id: 'launch-light',
      indexLabel: '13',
      category: 'brand',
      categoryLabel: '交互与动效',
      title: 'iPhone 浅色品牌冷启动动画',
      shortTitle: '品牌启动 · 浅色版',
      src: 'assets/videos/lymma-logo-launch-light.mp4',
      poster: 'assets/images/cover-opt.jpg',
      duration: '0:03',
      resolution: '640×640',
      aspect: 'square',
      cues: [
        '呼应 Lymma 暖阳日光黄 #FFCB2E 与奶油白 #FFFDF7 视觉语言',
        '与深色版共用同一套矢量路径时序，在 iPhone 浅/深外观切换时自然衔接',
        '全套官方 Logo 与视频资源统一归档于开源仓库 assets/ 目录'
      ]
    }
  ],

  exercises: [
    {
      id: 'squat',
      num: '①',
      name: '徒手深蹲',
      focus: '下肢与髋膝轨迹',
      video: 'assets/videos/lymma-demo-squat.mp4',
      poster: 'assets/images/squat-guide.jpg',
      summary: '端侧追踪髋—膝—踝纵向深度与起身完成度，绿观测/灰未知实时可见，离线语音播报「姿势正确」'
    },
    {
      id: 'curl',
      num: '②',
      name: '哑铃弯举',
      focus: '肘关节屈伸轨迹',
      video: 'assets/videos/lymma-demo-curl.mp4',
      poster: 'assets/images/curl-guide.jpg',
      summary: '监测肩—肘—腕屈伸峰谷自动判别弯举周期，过滤手臂晃动噪点，组后进入 ReviewSheet 一键核对'
    },
    {
      id: 'press',
      num: '③',
      name: '哑铃卧推',
      focus: '上肢推举行程',
      video: 'assets/videos/lymma-demo-press.mp4',
      poster: 'assets/images/press-guide.jpg',
      summary: '免手选自动判别卧推推举动作，自动计次仅生成草稿，杜绝误计直接污染历史训练汇总'
    },
    {
      id: 'raise',
      num: '④',
      name: '哑铃侧平举',
      focus: '肩部外展角度',
      video: 'assets/videos/lymma-demo-raise.mp4',
      poster: 'assets/images/raise-guide.jpg',
      summary: '实时捕捉双臂外展角度与最高点停顿节奏，缺测关节诚实标灰绝不填零估算'
    },
    {
      id: 'row',
      num: '⑤',
      name: '单臂划船',
      focus: '背部拉举行程',
      video: 'assets/videos/lymma-demo-row.mp4',
      poster: 'assets/images/row-guide.jpg',
      summary: '自动识别单侧拉举起止相位，核对入账后立即累加至 30 天背部肌群负荷统计'
    }
  ],

  mochiClips: [
    {
      id: 'daylight',
      label: '昼夜光影（NOAA 零定位）',
      video: 'assets/videos/lymma-mochi-room-daylight.mp4',
      poster: 'assets/images/room-sunset.jpg',
      aspect: 'square',
      caption: '基于 NOAA 算法本地计算日出日落，无需请求定位权限，3 套烘焙光影丝滑切换'
    },
    {
      id: 'walk',
      label: '深度遮挡漫步',
      video: 'assets/videos/lymma-mochi-room-walk.mp4',
      poster: 'assets/images/room-night-skip.jpg',
      aspect: 'square',
      caption: '前景器材与角色层次精确遮挡，2D 方案兼顾空间立体感与低电量消耗'
    },
    {
      id: 'steps',
      label: '40 帧精灵步态',
      video: 'assets/videos/lymma-mochi-room-steps.mp4',
      poster: 'assets/images/room-morning.jpg',
      aspect: 'square',
      caption: '40 帧手绘角色精灵序列，将每一次确认训练转化为墨驰 5 级 XP 活力状态'
    },
    {
      id: 'stage',
      label: '完整舞台互动',
      video: 'assets/videos/mochi-stage-v1-demo.mp4?v=3tab',
      poster: 'assets/images/phone-home.jpg',
      aspect: 'portrait',
      caption: 'iPhone 首页完整墨驰舞台实景，下方直接唤起按住说话与一键开练'
    },
    {
      id: 'water',
      label: '饮水液面动效',
      video: 'assets/videos/lymma-water-level.mp4',
      poster: 'assets/images/nutrition-compact.jpg',
      aspect: 'landscape',
      caption: '一键 +250 mL 饮水联动波浪液面反馈，与 24 道安全菜谱宏量看板同源记录'
    }
  ],

  // Verified 1:1 from apps/ios/Features/Profile/ProfileBadge.swift
  badges: [
    { id: 1, file: 'assets/images/badges/badge-01.png', title: '一键开燃', stars: 1, condition: '首次单次训练满 5 分钟' },
    { id: 2, file: 'assets/images/badges/badge-02.png', title: '三刷玩家', stars: 1, condition: '任意连续 7 天内，至少有 3 个有效训练日' },
    { id: 3, file: 'assets/images/badges/badge-03.png', title: '心跳打碟机', stars: 1, condition: '累计完成 300 次开合跳' },
    { id: 4, file: 'assets/images/badges/badge-04.png', title: '肩上造浪', stars: 2, condition: '累计完成 150 次哑铃肩上推举' },
    { id: 5, file: 'assets/images/badges/badge-05.png', title: '核心锁定', stars: 2, condition: '累计完成 10 分钟平板支撑' },
    { id: 6, file: 'assets/images/badges/badge-06.png', title: '麒麟臂觉醒', stars: 2, condition: '累计完成 200 次哑铃弯举' },
    { id: 7, file: 'assets/images/badges/badge-07.png', title: '反重力少女', stars: 2, condition: '累计完成 1,000 次跳绳' },
    { id: 8, file: 'assets/images/badges/badge-08.png', title: '人间小弹簧', stars: 2, condition: '累计完成 300 次徒手深蹲' },
    { id: 9, file: 'assets/images/badges/badge-09.png', title: '破风玩家', stars: 3, condition: '累计跑步 20 公里' },
    { id: 10, file: 'assets/images/badges/badge-10.png', title: '爆燃模式', stars: 3, condition: '累计完成 100 次波比跳' },
    { id: 11, file: 'assets/images/badges/badge-11.png', title: '自律外挂', stars: 3, condition: '连续 4 个自然周，每周至少有 3 个有效训练日' },
    { id: 12, file: 'assets/images/badges/badge-12.png', title: '六边形战马', stars: 4, condition: '累计至少 30 个有效训练日，且完成至少 5 种不同训练动作' },
    { id: 13, file: 'assets/images/badges/badge-13.png', title: '马力全开', stars: 5, condition: '集齐全部 12 枚不同的角色徽章即可解锁隐藏款', featured: true }
  ]
};
