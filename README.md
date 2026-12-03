# 幕间 · Phaser Scene Wipes

99 种可离线播放的转场。下载仓库，打开 `index.html`。用下拉目录按分组选择，或用上一种／下一种连续浏览。空格重播，方向键行走，慢放按钮切换至四分之一速。

[查看 01–99 的逐项来源、参考点和实现说明](SOURCES.md)

Phaser 3.90.0 随仓库提供，许可证见 [vendor/LICENSE-phaser.md](vendor/LICENSE-phaser.md)。

## 转场动图预览

### 初始合集

| 01 · 斜切 | 02 · 聚焦 | 03 · 山脊 |
|---|---|---|
| ![斜切](previews/01.gif) | ![聚焦](previews/02.gif) | ![山脊](previews/03.gif) |

| 04 · 风雪 | 05 · 菱格 | 06 · 合幕 |
|---|---|---|
| ![风雪](previews/04.gif) | ![菱格](previews/05.gif) | ![合幕](previews/06.gif) |

| 07 · 螺旋棋盘 | 08 · 熔落 | 09 · 颗粒溶解 |
|---|---|---|
| ![螺旋棋盘](previews/07.gif) | ![熔落](previews/08.gif) | ![颗粒溶解](previews/09.gif) |

| 10 · 相邻卷屏 | 11 · 画面熔落 | 12 · 交错抽页 |
|---|---|---|
| ![相邻卷屏](previews/10.gif) | ![画面熔落](previews/11.gif) | ![交错抽页](previews/12.gif) |

| 13 · 像素失焦 | 14 · 金环跃迁 | 15 · 推门入景 |
|---|---|---|
| ![像素失焦](previews/13.gif) | ![金环跃迁](previews/14.gif) | ![推门入景](previews/15.gif) |

| 16 · 遇敌涡旋 | 17 · 剧场绒幕 | 18 · 面罩扫描 |
|---|---|---|
| ![遇敌涡旋](previews/16.gif) | ![剧场绒幕](previews/17.gif) | ![面罩扫描](previews/18.gif) |

### 轮廓开场

| 19 · 星门 · Star Gate | 20 · 桃心 · Heart | 21 · 匙孔 · Keyhole |
|---|---|---|
| ![星门 · Star Gate](previews/19.gif) | ![桃心 · Heart](previews/20.gif) | ![匙孔 · Keyhole](previews/21.gif) |

| 22 · 枫叶 · Maple Leaf | 23 · 扁六角 · Hex Iris | 24 · 沙漏 · Hourglass |
|---|---|---|
| ![枫叶 · Maple Leaf](previews/22.gif) | ![扁六角 · Hex Iris](previews/23.gif) | ![沙漏 · Hourglass](previews/24.gif) |

| 25 · 四角会合 · Corner Boxes | 26 · 十字花窗 · Cross Window | 27 · 猫耳窗 · Cat Ears |
|---|---|---|
| ![四角会合 · Corner Boxes](previews/25.gif) | ![十字花窗 · Cross Window](previews/26.gif) | ![猫耳窗 · Cat Ears](previews/27.gif) |

### 旋转与扇叶

| 28 · 钟面 · Clock | 29 · 双风扇 · Double Fan | 30 · 四叶风车 · Pinwheel |
|---|---|---|
| ![钟面 · Clock](previews/28.gif) | ![双风扇 · Double Fan](previews/29.gif) | ![四叶风车 · Pinwheel](previews/30.gif) |

| 31 · 罗盘折扇 · Compass Fan | 32 · 双雨刷 · Wipers | 33 · 钟摆对开 · Pendulum |
|---|---|---|
| ![罗盘折扇 · Compass Fan](previews/31.gif) | ![双雨刷 · Wipers](previews/32.gif) | ![钟摆对开 · Pendulum](previews/33.gif) |

| 34 · 螺纹唱片 · Spiral Groove | 35 · 内外逆转 · Counter Rings | 36 · 花瓣虹膜 · Petal Iris |
|---|---|---|
| ![螺纹唱片 · Spiral Groove](previews/34.gif) | ![内外逆转 · Counter Rings](previews/35.gif) | ![花瓣虹膜 · Petal Iris](previews/36.gif) |

### 扫线与分割

| 37 · 水位线 · Tide Line | 38 · 锯齿拉链 · Zipper | 39 · 双齿咬合 · Twin Teeth |
|---|---|---|
| ![水位线 · Tide Line](previews/37.gif) | ![锯齿拉链 · Zipper](previews/38.gif) | ![双齿咬合 · Twin Teeth](previews/39.gif) |

| 40 · 箭头推进 · Arrowhead | 41 · 折线山谷 · Double V | 42 · 瀑布帘 · Drip Curtain |
|---|---|---|
| ![箭头推进 · Arrowhead](previews/40.gif) | ![折线山谷 · Double V](previews/41.gif) | ![瀑布帘 · Drip Curtain](previews/42.gif) |

| 43 · 横百叶 · Venetian Blinds | 44 · 阶梯切面 · Staircase | 45 · 软边晨雾 · Soft Sweep |
|---|---|---|
| ![横百叶 · Venetian Blinds](previews/43.gif) | ![阶梯切面 · Staircase](previews/44.gif) | ![软边晨雾 · Soft Sweep](previews/45.gif) |

### 格片与排布

| 46 · 波点布 · Polka Dots | 47 · 棋盘双拍 · Checker Beat | 48 · 砖墙砌合 · Brickwork |
|---|---|---|
| ![波点布 · Polka Dots](previews/46.gif) | ![棋盘双拍 · Checker Beat](previews/47.gif) | ![砖墙砌合 · Brickwork](previews/48.gif) |

| 49 · 蜂巢开孔 · Honeycomb | 50 · 十字网格 · Wire Grid | 51 · 盐晶角生 · Crystal Corners |
|---|---|---|
| ![蜂巢开孔 · Honeycomb](previews/49.gif) | ![十字网格 · Wire Grid](previews/50.gif) | ![盐晶角生 · Crystal Corners](previews/51.gif) |

| 52 · 碎屏三角 · Triangle Shards | 53 · 格栅透光 · Lattice | 54 · 印刷网点 · Halftone |
|---|---|---|
| ![碎屏三角 · Triangle Shards](previews/52.gif) | ![格栅透光 · Lattice](previews/53.gif) | ![印刷网点 · Halftone](previews/54.gif) |

### 笔墨与材质

| 55 · 横扫飞白 · Dry Brush | 56 · 墨滴晕开 · Ink Bloom | 57 · 三点泼墨 · Ink Splats |
|---|---|---|
| ![横扫飞白 · Dry Brush](previews/55.gif) | ![墨滴晕开 · Ink Bloom](previews/56.gif) | ![三点泼墨 · Ink Splats](previews/57.gif) |

| 58 · 墨滚碾过 · Paint Roller | 59 · 纸面焦边 · Paper Burn | 60 · 烟团交融 · Smoke |
|---|---|---|
| ![墨滚碾过 · Paint Roller](previews/58.gif) | ![纸面焦边 · Paper Burn](previews/59.gif) | ![烟团交融 · Smoke](previews/60.gif) |

| 61 · 雪粒积线 · Snow Bank | 62 · 石纹裂隙 · Veins | 63 · 等高墨线 · Contour Ink |
|---|---|---|
| ![雪粒积线 · Snow Bank](previews/61.gif) | ![石纹裂隙 · Veins](previews/62.gif) | ![等高墨线 · Contour Ink](previews/63.gif) |

### 路径与次序

| 64 · 蛇行铺格 · Snake Rows | 65 · 双蛇汇流 · Parallel Snakes | 66 · 瀑列穿梭 · Column Shuttle |
|---|---|---|
| ![蛇行铺格 · Snake Rows](previews/64.gif) | ![双蛇汇流 · Parallel Snakes](previews/65.gif) | ![瀑列穿梭 · Column Shuttle](previews/66.gif) |

| 67 · 对角点阵 · Diagonal Matrix | 68 · 桥面交织 · Waterfall | 69 · 中心广播 · Grid Pulse |
|---|---|---|
| ![对角点阵 · Diagonal Matrix](previews/67.gif) | ![桥面交织 · Waterfall](previews/68.gif) | ![中心广播 · Grid Pulse](previews/69.gif) |

| 70 · 二进制铺面 · Bit Order | 71 · 梳齿穿插 · Comb | 72 · 斜带接力 · Ribbon Relay |
|---|---|---|
| ![二进制铺面 · Bit Order](previews/70.gif) | ![梳齿穿插 · Comb](previews/71.gif) | ![斜带接力 · Ribbon Relay](previews/72.gif) |

### 折射与波动

| 73 · 横向热浪 · Heat Haze | 74 · 隔行错相 · Interlace | 75 · 重力波腹 · Vertical Wave |
|---|---|---|
| ![横向热浪 · Heat Haze](previews/73.gif) | ![隔行错相 · Interlace](previews/74.gif) | ![重力波腹 · Vertical Wave](previews/75.gif) |

| 76 · 水面涟漪 · Ripple | 77 · 梦中浮游 · Dream Drift | 78 · 万花筒 · Kaleidoscope |
|---|---|---|
| ![水面涟漪 · Ripple](previews/76.gif) | ![梦中浮游 · Dream Drift](previews/77.gif) | ![万花筒 · Kaleidoscope](previews/78.gif) |

| 79 · 镜头鼓起 · Lens Bulge | 80 · 横带抖帧 · Band Glitch | 81 · 波纹斜织 · Cross Waves |
|---|---|---|
| ![镜头鼓起 · Lens Bulge](previews/79.gif) | ![横带抖帧 · Band Glitch](previews/80.gif) | ![波纹斜织 · Cross Waves](previews/81.gif) |

### 镜头与空间

| 82 · 折面转角 · World Pivot | 83 · 胶片升降 · Film Lift | 84 · 横向夹扁 · Squeeze H |
|---|---|---|
| ![折面转角 · World Pivot](previews/82.gif) | ![胶片升降 · Film Lift](previews/83.gif) | ![横向夹扁 · Squeeze H](previews/84.gif) |

| 85 · 竖向压合 · Squeeze V | 86 · 方窗退场 · Postcard | 87 · 双层推进 · Cross Zoom |
|---|---|---|
| ![竖向压合 · Squeeze V](previews/85.gif) | ![方窗退场 · Postcard](previews/86.gif) | ![双层推进 · Cross Zoom](previews/87.gif) |

| 88 · 棋格翻牌 · Flip Tiles | 89 · 走廊远点 · Tunnel | 90 · 光束回收 · Beam Return |
|---|---|---|
| ![棋格翻牌 · Flip Tiles](previews/88.gif) | ![走廊远点 · Tunnel](previews/89.gif) | ![光束回收 · Beam Return](previews/90.gif) |

### 色彩与信号

| 91 · 银盐叠印 · Crossfade | 92 · 白场过曝 · Whiteout | 93 · 熄灯换幕 · Blackout |
|---|---|---|
| ![银盐叠印 · Crossfade](previews/91.gif) | ![白场过曝 · Whiteout](previews/92.gif) | ![熄灯换幕 · Blackout](previews/93.gif) |

| 94 · 铅灰过渡 · Silver Gray | 95 · 亮部先行 · Luma Key | 96 · 差色显影 · Color Distance |
|---|---|---|
| ![铅灰过渡 · Silver Gray](previews/94.gif) | ![亮部先行 · Luma Key](previews/95.gif) | ![差色显影 · Color Distance](previews/96.gif) |

| 97 · 色版错位 · RGB Split | 98 · 电视收束 · CRT Shutdown | 99 · 双色晒印 · Duotone Print |
|---|---|---|
| ![色版错位 · RGB Split](previews/97.gif) | ![电视收束 · CRT Shutdown](previews/98.gif) | ![双色晒印 · Duotone Print](previews/99.gif) |

