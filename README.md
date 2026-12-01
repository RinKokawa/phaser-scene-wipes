# 幕间 · Phaser Scene Wipes

下载仓库后打开 `index.html` 即可离线体验。点击效果名称选择斜切、聚焦、山脊、风雪、菱格、合幕、螺旋棋盘、熔落或颗粒溶解。空格重播，方向键行走，慢放按钮切换至四分之一速。

`index.html` 中的 `paintWipe` 根据归一化进度绘制遮挡层。进度到达 `0.5` 时替换房间，整个转场耗时约 400 毫秒。

内置 Phaser 3.90.0，其许可证见 `vendor/LICENSE-phaser.md`。

## 游戏参考

| 效果 | 运动方式与参考 |
|---|---|
| 7 · 螺旋棋盘 | 方块沿矩形边缘逐圈闭合，换景后从中心向外揭开。参考 [《宝可梦 红／蓝》的战斗转场](https://github.com/pret/pokered/blob/master/engine/battle/battle_transitions.asm)。 |
| 8 · 熔落 | 遮罩分成窄列，相邻列错时加速下落。借鉴 [《DOOM》的 screen melt](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/f_wipe.c) 的下落节奏，本演示绘制黑幕轮廓。 |
| 9 · 颗粒溶解 | 固定种子决定每一块的显隐顺序，慢放时颗粒位置稳定。参考 [《Wolfenstein 3D》的 FizzleFade](https://fabiensanglard.net/fizzlefade/)，颗粒放大为 4 × 4 像素。 |

## 双场景转场

同时绘制离开和抵达的房间（含角色）。相邻卷屏让两间房沿行进方向首尾相接，参考[初代塞尔达的区域卷屏](https://www.zeldadungeon.net/wiki/Screen_Scroll)。画面熔落把旧画面切成窄列，向下滑出并露出新房间，参考 [DOOM screen melt](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/f_wipe.c)。交错抽页则把旧画面分成横条，相邻横条向相反方向移出。
