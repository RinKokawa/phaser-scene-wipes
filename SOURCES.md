# 转场来源索引 · 01–99

每一行对应一个可播放编号。游戏条目注明实际参考的画面或机制；规范和着色器条目给出效果名。最后一列描述本项目的实现。相同技法的派生变体也保留各自的编号。

## 初始合集

| 编号 | 效果 | 来源或对照 | 本项目的表现 |
|---|---|---|---|
| 1 | 斜切 | [《蔚蓝》章节配置 AngledWipe](https://saplonily.top/celeste_wiki/mappings/metadata/orig_metadata/) | 斜边黑板贯穿画面。 |
| 2 | 聚焦 | [本项目初版，沿用章节擦除思路](https://saplonily.top/celeste_wiki/mappings/metadata/orig_metadata/) | 圆孔从离场角色移到出生点。 |
| 3 | 山脊 | [MountainWipe 的章节意象](https://saplonily.top/celeste_wiki/mappings/metadata/orig_metadata/) | 用分段山脊轮廓升起和揭开。 |
| 4 | 风雪 | [初版山地主题的原创变体](https://saplonily.top/celeste_wiki/mappings/metadata/orig_metadata/) | 细条错时扫过。 |
| 5 | 菱格 | [几何擦除设计对照 irisWipe](https://www.w3.org/TR/SMIL/smil-transitions.html) | 错时生长的菱格覆盖画面。 |
| 6 | 合幕 | [几何设计对照 barnDoorWipe](https://www.w3.org/TR/SMIL/smil-transitions.html) | 上下两片遮幅在中央相接。 |
| 7 | 螺旋棋盘 | [《宝可梦 红／蓝》战斗转场](https://github.com/pret/pokered/blob/master/engine/battle/battle_transitions.asm) | 方格沿螺旋路径切换。 |
| 8 | 熔落 | [screen melt](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/f_wipe.c) | 将不等速下坠改为黑色遮幅。 |
| 9 | 颗粒溶解 | [FizzleFade](https://fabiensanglard.net/fizzlefade/) | 将像素放大成固定种子的颗粒。 |
| 10 | 相邻卷屏 | [初代塞尔达的屏间滚动](https://www.zeldadungeon.net/wiki/Screen_Scroll) | 两间房首尾相接。 |
| 11 | 画面熔落 | [screen melt](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/f_wipe.c) | 对旧画面逐列采样并向下滑动。 |
| 12 | 交错抽页 | [项目原创，滑移设计对照 slideleft / slideright](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) | 奇偶条带向反方向抽走。 |
| 13 | 像素失焦 | [SNES 马赛克](https://retrocomputing.stackexchange.com/questions/23835) | 在低分辨率阶段混合两幅画面。 |
| 14 | 金环跃迁 | [《索尼克狂欢》巨环入口](https://strategywiki.org/wiki/Sonic_Mania/Special_Stages) | 把传送入口改成一次扩圈。 |
| 15 | 推门入景 | [初代《生化危机》开门过场](https://residentevil.fandom.com/wiki/Loading_screens_%28RE1%29) | 旧景充当带透视的门板。 |
| 16 | 遇敌涡旋 | [《最终幻想 VII》遇敌涡旋](https://www.squall-leonhart.net/ff-wiki/FF7/Technical/Swirl.html) | 中心加权旋转并放大。 |
| 17 | 剧场绒幕 | [纸片马力欧战斗舞台](https://www.mariowiki.com/Stage_%28Paper_Mario%3A_The_Thousand-Year_Door%29) | 原创绒幕动作。 |
| 18 | 面罩扫描 | [Metroid Prime 扫描面罩](https://wiki.metroidprime.run/wiki/Scan_Visor) | 将扫描动作改为换景边界。 |

## 轮廓开场

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 19 | 星门 · Star Gate | [《超级马力欧64》转场纹理](https://github.com/n64decomp/sm64/blob/master/src/game/screen_transition.c) · 星形转场纹理 | 五角星由画心放大，星尖先触到边界。 |
| 20 | 桃心 · Heart | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · miscShapeWipe / heart | 双瓣从中心张开，下方留出尖角。 |
| 21 | 匙孔 · Keyhole | [《超级马力欧64》转场纹理](https://github.com/n64decomp/sm64/blob/master/src/game/screen_transition.c) · 角色剪影遮罩 | 把剪影思路改为上圆下窄的锁孔。 |
| 22 | 枫叶 · Maple Leaf | [《超级马力欧64》转场纹理](https://github.com/n64decomp/sm64/blob/master/src/game/screen_transition.c) · 星形轮廓 | 多尖轮廓叠入细锯齿，叶片从中央舒展。 |
| 23 | 扁六角 · Hex Iris | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · hexagonWipe | 两条平边与四条斜边同时向外推。 |
| 24 | 沙漏 · Hourglass | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · bowTieWipe | 上下两个三角尖在中线相接，向左右扩展。 |
| 25 | 四角会合 · Corner Boxes | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · fourBoxWipe | 四个角落各发出一块方形，最终在中心会合。 |
| 26 | 十字花窗 · Cross Window | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · fourPoint shape iris | 十字两轴先通，四个角随后打开。 |
| 27 | 猫耳窗 · Cat Ears | [《超级马力欧64》转场纹理](https://github.com/n64decomp/sm64/blob/master/src/game/screen_transition.c) · 马力欧角色剪影 | 用两个尖耳和一张圆脸构成原创轮廓。 |

## 旋转与扇叶

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 28 | 钟面 · Clock | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · clockWipe | 从十二点开始，指针顺时针揭开整幅画面。 |
| 29 | 双风扇 · Double Fan | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · doubleFanWipe | 两片对置扇面同步旋转半圈。 |
| 30 | 四叶风车 · Pinwheel | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · pinWheelWipe | 四个直角扇区分别从同一侧扫开。 |
| 31 | 罗盘折扇 · Compass Fan | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · fanWipe | 从底边中央展开，扇面由中间推向两翼。 |
| 32 | 双雨刷 · Wipers | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · windshieldWipe | 两个下角各转动一臂，最先扫到的位置显出新景。 |
| 33 | 钟摆对开 · Pendulum | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · saloonDoorWipe | 以顶部为铰点，遮挡从中缝向两侧摆开。 |
| 34 | 螺纹唱片 · Spiral Groove | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · clockWipe | 让指针随半径错相，形成连续螺纹。 |
| 35 | 内外逆转 · Counter Rings | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · doubleSweepWipe | 同心环交替顺转和逆转，环间有清晰接缝。 |
| 36 | 花瓣虹膜 · Petal Iris | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · pinWheelWipe | 叶片边缘随半径弯曲，开口呈花瓣状。 |

## 扫线与分割

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 37 | 水位线 · Tide Line | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · wave wipe | 带小幅波浪的水线自下而上。 |
| 38 | 锯齿拉链 · Zipper | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · zigZagWipe | 一列三角齿从左边咬入画面。 |
| 39 | 双齿咬合 · Twin Teeth | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · barnZigZagWipe | 两列锯齿自屏幕左右向中间合拢。 |
| 40 | 箭头推进 · Arrowhead | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · veeWipe | 中间的箭尖领先，上下边缘随后跟进。 |
| 41 | 折线山谷 · Double V | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · barnVeeWipe | 两条折线从中轴向外分开。 |
| 42 | 瀑布帘 · Drip Curtain | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · drips | 一排圆头水滴以不同长度向下延伸。 |
| 43 | 横百叶 · Venetian Blinds | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · blinds | 每一片横叶同时从上缘翻出新景。 |
| 44 | 阶梯切面 · Staircase | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · diagonalWipe | 将斜向切线量化为八级清晰台阶。 |
| 45 | 软边晨雾 · Soft Sweep | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · smoothleft | 宽渐变带水平扫过，边界两侧的房间同时可见。 |

## 格片与排布

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 46 | 波点布 · Polka Dots | [GL Transitions · PolkaDotsCurtain](https://gl-transitions.com/editor/PolkaDotsCurtain) · PolkaDotsCurtain | 错列圆点从左向右逐批长大。 |
| 47 | 棋盘双拍 · Checker Beat | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · checkerBoardWipe | 黑白两组格片分两拍横向擦入。 |
| 48 | 砖墙砌合 · Brickwork | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · brick grid | 半砖错缝，每排砖由底部逐层砌起。 |
| 49 | 蜂巢开孔 · Honeycomb | [GL Transitions](https://gl-transitions.com/editor/hexagonalize) · Hexagonalize | 用错列六边形距离划分蜂巢，单元从中心打开。 |
| 50 | 十字网格 · Wire Grid | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · grid | 格线交点先通，随后沿边框侵入每个单元。 |
| 51 | 盐晶角生 · Crystal Corners | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · shards | 每格从一角长出斜面，相邻行交换生长方向。 |
| 52 | 碎屏三角 · Triangle Shards | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · shards | 每个矩形沿斜线裂为两片，以不同次序消失。 |
| 53 | 格栅透光 · Lattice | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · barnDoorWipe | 格孔交替横开或竖开，像两组交错的窗扇。 |
| 54 | 印刷网点 · Halftone | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · halftone dots | 圆点大小受旧画面亮度驱动，人物轮廓逐渐变为网点。 |

## 笔墨与材质

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 55 | 横扫飞白 · Dry Brush | [《大神》PS2 官方手册 · Celestial Brush](https://static.capcom.com/okami/manuals/PS2_Okami_Manual.pdf) · 天照笔刷 | 长笔触横扫，细小笔丝留下参差的空隙。 |
| 56 | 墨滴晕开 · Ink Bloom | [《大神》PS2 官方手册 · Celestial Brush](https://static.capcom.com/okami/manuals/PS2_Okami_Manual.pdf) · 笔墨作画 | 让中心墨点沿湿润的随机边界扩散。 |
| 57 | 三点泼墨 · Ink Splats | [任天堂 · Splatoon](https://www.nintendo.com/us/store/characters/splatoon/) · 喷墨占地 | 三团着墨点分别膨胀，凹凸边缘最终连片。 |
| 58 | 墨滚碾过 · Paint Roller | [任天堂 · Splatoon](https://www.nintendo.com/us/store/characters/splatoon/) · 涂墨占地 | 滚筒宽幅向前推进，短条刷痕留在接触边上。 |
| 59 | 纸面焦边 · Paper Burn | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · noise burn | 不规则孔洞吞掉旧景，焦口保留橙色细边。 |
| 60 | 烟团交融 · Smoke | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · smoke | 粗细两层噪声形成柔边烟团，两幅画面在烟团内融合。 |
| 61 | 雪粒积线 · Snow Bank | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · noise dissolve | 雪线从地面堆起，边缘保留粗颗粒。 |
| 62 | 石纹裂隙 · Veins | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · noise dissolve | 按噪声等值线露出细纹，再扩展成块。 |
| 63 | 等高墨线 · Contour Ink | [《大神》PS2 官方手册 · Celestial Brush](https://static.capcom.com/okami/manuals/PS2_Okami_Manual.pdf) · 笔墨作画 | 以弯曲的等高线分层描出下一幕。 |

## 路径与次序

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 64 | 蛇行铺格 · Snake Rows | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · snakeWipe | 从首行逐格前进，每换一行就掉头。 |
| 65 | 双蛇汇流 · Parallel Snakes | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · parallelSnakesWipe | 上下半屏同时蛇行，轨迹在中线会合。 |
| 66 | 瀑列穿梭 · Column Shuttle | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · snakeWipe vertical | 交替上下的纵列向两翼分组展开。 |
| 67 | 对角点阵 · Diagonal Matrix | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · snakeWipe diagonal | 格片按反对角线逐队出现，同队从左至右点亮。 |
| 68 | 桥面交织 · Waterfall | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · waterfallWipe | 从顶部中点分成两路台阶，沿两侧下落。 |
| 69 | 中心广播 · Grid Pulse | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · matrix wipes | 以曼哈顿距离从中心按圈点亮方格。 |
| 70 | 二进制铺面 · Bit Order | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · matrix wipes | 把格列按低位优先重排，留下逐轮减半的空隙。 |
| 71 | 梳齿穿插 · Comb | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · parallelSnakesWipe | 相邻细行从左右两侧同时梳入。 |
| 72 | 斜带接力 · Ribbon Relay | [W3C SMIL 3.0 图解](https://www.w3.org/TR/SMIL/smil-transitions.html) · waterfallWipe | 先后触发倾斜条带，带内再从下至上扫过。 |

## 折射与波动

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 73 | 横向热浪 · Heat Haze | [EarthBound 战斗背景参数](https://frameadvance.net/games/earthbound/) · 横向正弦扭曲 | 每条扫描线左右漂移，波峰时交接两帧。 |
| 74 | 隔行错相 · Interlace | [EarthBound 战斗背景参数](https://frameadvance.net/games/earthbound/) · 隔行水平变形 | 奇偶扫描行向相反方向滑动，并在中心错开。 |
| 75 | 重力波腹 · Vertical Wave | [EarthBound 战斗背景参数](https://frameadvance.net/games/earthbound/) · 纵向扭曲 | 旧景沿纵向伸缩，地平线形成移动波腹。 |
| 76 | 水面涟漪 · Ripple | [GL Transitions](https://gl-transitions.com/editor/WaterDrop) · WaterDrop | 同心波纹按半径折射，两幅景在波腹中交接。 |
| 77 | 梦中浮游 · Dream Drift | [GL Transitions](https://gl-transitions.com/editor/Dreamy) · Dreamy | 整幅画面随横坐标上下浮动，再缓缓复位。 |
| 78 | 万花筒 · Kaleidoscope | [GL Transitions · Kaleidoscope](https://gl-transitions.com/editor/Kaleidoscope) · 旋转镜像分区 | 把画面角度折成六个镜面扇区，再展开。 |
| 79 | 镜头鼓起 · Lens Bulge | [GL Transitions](https://gl-transitions.com/editor/crosswarp) · crosswarp | 中心膨胀、边缘锚定，换景后恢复平面。 |
| 80 | 横带抖帧 · Band Glitch | [Godot · Inkharbor](https://inkharbor.itch.io/screen-transitions) · glitch cut | 稀疏横带出现不同距离的水平错位。 |
| 81 | 波纹斜织 · Cross Waves | [EarthBound 战斗背景参数](https://frameadvance.net/games/earthbound/) · 波形背景 | 横向和纵向两组波交织，山脊形成活动网纹。 |

## 镜头与空间

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 82 | 折面转角 · World Pivot | [POLYTRON · FEZ](https://polytron.itch.io/fez) · 视角旋转 | 将两幅画面贴到相交的面上，交线横过视野。 |
| 83 | 胶片升降 · Film Lift | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · slideup | 上下两幅画面首尾相连，沿胶片轨道上行。 |
| 84 | 横向夹扁 · Squeeze H | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · squeezeh | 旧图宽度收为中缝，新图接着由窄变宽。 |
| 85 | 竖向压合 · Squeeze V | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · squeezev | 将上下空间压成横线，再展开目标图。 |
| 86 | 方窗退场 · Postcard | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · rectcrop | 旧景像明信片等比缩小，四周直接露出下一幕。 |
| 87 | 双层推进 · Cross Zoom | [GL Transitions](https://gl-transitions.com/editor/CrossZoom) · CrossZoom | 旧景放大驶过镜头，目的地从远处放大接位。 |
| 88 | 棋格翻牌 · Flip Tiles | [GL Transitions](https://gl-transitions.com/editor/GridFlip) · GridFlip | 按行列错时翻牌，每块在侧对镜头时更换正面。 |
| 89 | 走廊远点 · Tunnel | [GL Transitions](https://gl-transitions.com/editor/doorway) · Doorway | 地平线中央的方形入口长大，外圈景物向四边挤开。 |
| 90 | 光束回收 · Beam Return | [Mega Man · Teleportation](https://megaman.fandom.com/wiki/Teleportation) · 传送光束 | 画面向中央压成发光束，再由光束释放下一幕。 |

## 色彩与信号

| 编号 | 效果 | 来源及参考点 | 本项目的表现 |
|---|---|---|---|
| 91 | 银盐叠印 · Crossfade | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · fade | 按进度连续混合两幅画面的原始色值。 |
| 92 | 白场过曝 · Whiteout | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · fadewhite | 旧景提亮到白场，再显出目的地颜色。 |
| 93 | 熄灯换幕 · Blackout | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · fadeblack | 亮度降到黑场后，下一幕从暗处出现。 |
| 94 | 铅灰过渡 · Silver Gray | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · fadegrays | 中段抽去饱和度，画面显现铅灰明暗。 |
| 95 | 亮部先行 · Luma Key | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · fadefast / fadeslow | 按旧景亮度排序，雪顶和天空先发生变化。 |
| 96 | 差色显影 · Color Distance | [FFmpeg xfade](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_xfade.c) · distance | 两帧颜色接近的位置先交接，反差最大的部分最后显现。 |
| 97 | 色版错位 · RGB Split | [GL Transitions](https://gl-transitions.com/editor/GlitchDisplace) · GlitchDisplace | 三色通道沿不同水平距离采样，随后重合。 |
| 98 | 电视收束 · CRT Shutdown | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · TV shutdown | 先把画面压成亮线，再收成光点，后半反向点亮新景。 |
| 99 | 双色晒印 · Duotone Print | [Godot Screen Transitions 效果目录](https://willosuna.itch.io/godot-screen-transitions) · noise dissolve | 中段生成双色印版，以细颗粒过渡回全彩。 |
