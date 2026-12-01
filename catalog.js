// Snapshot coordinates and colors are normalized. Each kernel writes only its changed channels.
const ExtraWipes = (() => {
  const { abs, min, max, cos, sin, sqrt, floor, atan2 } = Math;
  const fract = (n) => n - floor(n),
    mod = (a, b) => a - b * floor(a / b);
  const clamp = (n, a, b) => min(b, max(a, n)),
    mix = (a, b, t) => a + (b - a) * t;
  const step = (edge, value) => (value >= edge ? 1 : 0);

  function sat(n) {
    return clamp(n, 0.0, 1.0);
  }
  function tri(n) {
    return 1.0 - abs(2.0 * fract(n) - 1.0);
  }
  function par(n) {
    return 2.0 * fract(0.5 * n);
  }
  function alt(n, v) {
    return par(n) < 0.5 ? v : 1.0 - v;
  }
  function choose(n, a, b) {
    return n < 0.5 ? a : b;
  }
  function dist(x, y, u, v) {
    return sqrt((x - u) * (x - u) + (y - v) * (y - v));
  }
  function turn(x, y) {
    return fract(atan2(x, -y) / 6.2831853 + 1.0);
  }
  function hash(x, y) {
    let n = mod(x * 37.0 + y * 59.0 + 13.0, 251.0);
    return mod(n * n * 17.0 + n * 31.0, 251.0) / 251.0;
  }
  function noise(x, y) {
    let i = floor(x),
      j = floor(y),
      u = fract(x),
      v = fract(y);
    u = u * u * (3.0 - 2.0 * u);
    v = v * v * (3.0 - 2.0 * v);
    return mix(
      mix(hash(i, j), hash(i + 1.0, j), u),
      mix(hash(i, j + 1.0), hash(i + 1.0, j + 1.0), u),
      v,
    );
  }
  function tileRadius(x, y) {
    return dist(fract(x), fract(y), 0.5, 0.5) * 1.41421356;
  }
  function hexDistance(x, y) {
    let best = 1.0;
    for (let row = -1; row <= 1; row++) {
      let j = floor(y) + row;
      let dx = abs(fract(x - 0.5 * par(j)) - 0.5);
      let dy = abs(y - j - 0.5);
      best = min(best, max(dx * 2.0, dy * 1.5 + dx));
    }
    return best;
  }
  function bitOrder(i) {
    return (
      par(i) * 8.0 +
      par(floor(i / 2.0)) * 4.0 +
      par(floor(i / 4.0)) * 2.0 +
      par(floor(i / 8.0))
    );
  }

  const entries = [
    {
      name: "星门",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let a = atan2(2.0 * y - 1.0, 2.0 * x - 1.0);
        let threshold = sat(r * (0.65 + 0.35 * cos(5.0 * a)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "桃心",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let a = atan2(2.0 * y - 1.0, 2.0 * x - 1.0);
        let threshold = sat(
          dist(x, y + 0.3 * sqrt(abs(2.0 * x - 1.0)), 0.5, 0.56) * 1.05,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "匙孔",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let threshold = sat(
          min(
            dist(x, y, 0.5, 0.38) * 1.5,
            max(abs(X) * 2.3, abs(y - 0.68) * 2.0),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "枫叶",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let a = atan2(2.0 * y - 1.0, 2.0 * x - 1.0);
        let threshold = sat(
          r * (0.69 + 0.21 * cos(7.0 * a) + 0.1 * cos(14.0 * a)),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "扁六角",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(max(abs(Y), 0.74 * abs(X) + 0.26 * abs(Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "沙漏",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(sat(0.5 + 0.55 * abs(X) - 0.5 * abs(Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "四角会合",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(max(1.0 - abs(X), 1.0 - abs(Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "十字花窗",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(
          0.72 * min(abs(X), abs(Y)) + 0.28 * max(abs(X), abs(Y)),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "猫耳窗",
      group: "轮廓开场",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          min(
            1.35 * dist(x, y, 0.5, 0.57),
            min(
              abs(x - 0.32) * 2.4 + abs(y - 0.3),
              abs(x - 0.68) * 2.4 + abs(y - 0.3),
            ),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "钟面",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(turn(X, Y));
        out.k = step(threshold, p);
      },
    },
    {
      name: "双风扇",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(fract(2.0 * turn(X, Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "四叶风车",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(fract(4.0 * turn(X, Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "罗盘折扇",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(sat(1.28 * abs(atan2(X, 1.02 - Y))));
        out.k = step(threshold, p);
      },
    },
    {
      name: "双雨刷",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          sat(min(atan2(x, 1.01 - y), atan2(1.0 - x, 1.01 - y)) * 0.88),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "钟摆对开",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let threshold = sat(sat(abs(atan2(X, 0.03 + y)) * 0.65));
        out.k = step(threshold, p);
      },
    },
    {
      name: "螺纹唱片",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let threshold = sat(fract(turn(X, Y) + r * 1.7));
        out.k = step(threshold, p);
      },
    },
    {
      name: "内外逆转",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let threshold = sat(alt(floor(r * 6.0), turn(X, Y)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "花瓣虹膜",
      group: "旋转与扇叶",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let threshold = sat(
          0.58 * r + 0.42 * fract(6.0 * turn(X, Y) - r * 0.7),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "水位线",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(sat((1.0 - y) * 0.9 + 0.05 + 0.05 * sin(x * 19.0)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "锯齿拉链",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(0.8 * x + 0.2 * tri(y * 7.0));
        out.k = step(threshold, p);
      },
    },
    {
      name: "双齿咬合",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let threshold = sat(0.76 * (1.0 - abs(X)) + 0.24 * tri(y * 6.0));
        out.k = step(threshold, p);
      },
    },
    {
      name: "箭头推进",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let Y = 2.0 * y - 1.0;
        let threshold = sat(0.7 * x + 0.3 * abs(Y));
        out.k = step(threshold, p);
      },
    },
    {
      name: "折线山谷",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let threshold = sat(0.66 * abs(X) + 0.34 * abs(Y));
        out.k = step(threshold, p);
      },
    },
    {
      name: "瀑布帘",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          sat(
            0.76 * y + 0.15 * hash(floor(x * 18.0), 2.0) + 0.09 * tri(x * 18.0),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "横百叶",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(fract(y * 10.0));
        out.k = step(threshold, p);
      },
    },
    {
      name: "阶梯切面",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat((x + floor(y * 8.0) / 8.0) / 1.875);
        out.k = step(threshold, p);
      },
    },
    {
      name: "软边晨雾",
      group: "扫线与分割",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(0.1 + 0.8 * x);
        out.k = sat((1.2 * p - 0.1 - threshold) / 0.18 + 0.5);
      },
    },
    {
      name: "波点布",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.34 * x +
            0.66 * tileRadius(x * 13.0 + 0.5 * floor(y * 8.0), y * 8.0),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "棋盘双拍",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.5 * par(floor(x * 12.0) + floor(y * 8.0)) + 0.5 * fract(x * 12.0),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "砖墙砌合",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.69 * (1.0 - y) + 0.31 * fract(x * 9.0 + 0.5 * floor(y * 9.0)),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "蜂巢开孔",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(hexDistance(x * 12.0, y * 7.0));
        out.k = step(threshold, p);
      },
    },
    {
      name: "十字网格",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(min(tri(x * 12.0), tri(y * 7.0)));
        out.k = step(threshold, p);
      },
    },
    {
      name: "盐晶角生",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.5 * alt(floor(y * 8.0), fract(x * 12.0)) + 0.5 * fract(y * 8.0),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "碎屏三角",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.7 *
            hash(
              floor(x * 10.0) +
                step(1.0, fract(x * 10.0) + fract(y * 7.0)) * 0.5,
              floor(y * 7.0),
            ) +
            0.3 * y,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "格栅透光",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          choose(
            par(floor(x * 9.0) + floor(y * 6.0)),
            tri(x * 9.0),
            tri(y * 6.0),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "印刷网点",
      group: "格片与排布",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.5 * tileRadius(x * 32.0, y * 18.0) + 0.5 * (1.0 - L),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "横扫飞白",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          sat(
            0.78 * x +
              0.16 * hash(floor(y * 76.0), 1.0) +
              0.06 * noise(x * 7.0, y * 55.0),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "墨滴晕开",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let threshold = sat(0.66 * r + 0.34 * noise(x * 9.0, y * 9.0));
        out.k = sat((1.2 * p - 0.1 - threshold) / 0.18 + 0.5);
      },
    },
    {
      name: "三点泼墨",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          sat(
            1.52 *
              min(
                dist(x, y, 0.19, 0.3),
                min(dist(x, y, 0.63, 0.7), dist(x, y, 0.85, 0.21)),
              ) +
              0.16 * noise(x * 18.0, y * 18.0),
          ),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "墨滚碾过",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          sat(0.8 * y + 0.12 * noise(x * 43.0, y * 2.0) + 0.08 * tri(x * 37.0)),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "纸面焦边",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        let threshold = sat(0.55 * noise(x * 7.0, y * 7.0) + 0.45 * r);
        out.k = step(threshold, p);
        out.tint = sat(1.0 - abs(p - threshold) / 0.035);
        out.tr = 1.0;
        out.tg = 0.38;
        out.tb = 0.06;
      },
    },
    {
      name: "烟团交融",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.66 * noise(x * 4.0, y * 4.0) + 0.34 * noise(x * 13.0, y * 13.0),
        );
        out.k = sat((1.2 * p - 0.1 - threshold) / 0.18 + 0.5);
      },
    },
    {
      name: "雪粒积线",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          0.74 * (1.0 - y) + 0.26 * hash(floor(x * 100.0), floor(y * 60.0)),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "石纹裂隙",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(abs(2.0 * noise(x * 7.0, y * 5.0) - 1.0));
        out.k = step(threshold, p);
      },
    },
    {
      name: "等高墨线",
      group: "笔墨与材质",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(fract(2.8 * noise(x * 4.0, y * 4.0) + 0.65 * y));
        out.k = step(threshold, p);
      },
    },
    {
      name: "蛇行铺格",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat((floor(y * 8.0) + alt(floor(y * 8.0), x)) / 8.0);
        out.k = step(threshold, p);
      },
    },
    {
      name: "双蛇汇流",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let Y = 2.0 * y - 1.0;
        let threshold = sat(
          (floor((1.0 - abs(Y)) * 5.0) + alt(floor((1.0 - abs(Y)) * 5.0), x)) /
            5.0,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "瀑列穿梭",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let threshold = sat(
          (floor(abs(X) * 8.0) + alt(floor(abs(X) * 8.0), y)) / 8.0,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "对角点阵",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          (floor(x * 12.0) + floor(y * 8.0) + 0.8 * x) / 19.0,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "桥面交织",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let threshold = sat(
          (floor(abs(X) * 7.0) + floor(y * 9.0) + fract(y * 9.0)) / 16.0,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "中心广播",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          (abs(floor(x * 13.0) - 6.0) +
            abs(floor(y * 9.0) - 4.0) +
            0.4 * fract(x * 13.0)) /
            10.4,
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "二进制铺面",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat((bitOrder(floor(x * 16.0)) + y) / 16.0);
        out.k = step(threshold, p);
      },
    },
    {
      name: "梳齿穿插",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(alt(floor(y * 22.0), x));
        out.k = step(threshold, p);
      },
    },
    {
      name: "斜带接力",
      group: "路径与次序",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(
          (0.68 * floor((x * 0.7 + y * 0.3) * 8.0)) / 7.0 + 0.32 * (1.0 - y),
        );
        out.k = step(threshold, p);
      },
    },
    {
      name: "横向热浪",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx = x + pulse * (0.1 * sin(y * 19.0 + p * 8.0));
        out.sy = y + pulse * 0.0;
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "隔行错相",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx =
          x +
          pulse * (0.13 * (2.0 * par(floor(y * 90.0)) - 1.0) * cos(y * 5.0));
        out.sy = y + pulse * 0.0;
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "重力波腹",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx = x + pulse * 0.0;
        out.sy = y + pulse * (0.12 * sin(y * 12.0 + p * 5.0));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "水面涟漪",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        out.sx = x + pulse * (0.1 * X * sin(26.0 * r - p * 9.0));
        out.sy = y + pulse * (0.1 * Y * sin(26.0 * r - p * 9.0));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "梦中浮游",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx = x + pulse * (0.015 * sin(y * 5.0));
        out.sy = y + pulse * (0.13 * cos(x * 7.0 + p * 5.0));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "万花筒",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        out.sx =
          x +
          pulse *
            (0.65 * (r * cos(abs(fract(turn(X, Y) * 6.0) - 0.5) * 2.1) - X));
        out.sy =
          y +
          pulse *
            (0.55 * (r * sin(abs(fract(turn(X, Y) * 6.0) - 0.5) * 2.1) - Y));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "镜头鼓起",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let r = dist(x, y, 0.5, 0.5) * 1.41421356;
        out.sx = x + pulse * (-0.39 * X * (1.0 - r));
        out.sy = y + pulse * (-0.39 * Y * (1.0 - r));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "横带抖帧",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx =
          x + pulse * ((hash(floor(y * 13.0), floor(p * 9.0)) - 0.5) * 0.38);
        out.sy = y + pulse * 0.0;
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "波纹斜织",
      group: "折射与波动",
      draw(x, y, p, pulse, L, D, out) {
        out.sx = x + pulse * (0.08 * sin(13.0 * y + 5.0 * p));
        out.sy = y + pulse * (0.07 * sin(16.0 * x - 6.0 * p));
        out.nx = out.sx;
        out.ny = out.sy;
        out.k = sat(3.0 * p - 1.0);
      },
    },
    {
      name: "折面转角",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let join = 1.0 - p;
        if (x < join) {
          out.sx = x / max(join, 0.001);
          out.sy = 0.5 + (y - 0.5) * (1.0 + 0.32 * p * out.sx);
          out.gain = 1.0 - 0.32 * p;
        } else {
          out.k = 1.0;
          out.nx = (x - join) / max(p, 0.001);
          out.ny = 0.5 + (y - 0.5) * (1.0 + 0.32 * (1.0 - p) * (1.0 - out.nx));
          out.gain = 0.72 + 0.28 * p;
        }
      },
    },
    {
      name: "胶片升降",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        if (y + p < 1.0) {
          out.sy = y + p;
        } else {
          out.k = 1.0;
          out.ny = y + p - 1.0;
        }
      },
    },
    {
      name: "横向夹扁",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let span = max(0.007, abs(2.0 * p - 1.0));
        out.k = step(0.5, p);
        if (abs(X) < span) {
          out.sx = 0.5 + (0.5 * X) / span;
          out.nx = out.sx;
        } else {
          out.gain = 0.08;
        }
      },
    },
    {
      name: "竖向压合",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let Y = 2.0 * y - 1.0;
        let span = max(0.007, abs(2.0 * p - 1.0));
        out.k = step(0.5, p);
        if (abs(Y) < span) {
          out.sy = 0.5 + (0.5 * Y) / span;
          out.ny = out.sy;
        } else {
          out.gain = 0.08;
        }
      },
    },
    {
      name: "方窗退场",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let extent = max(0.001, 1.0 - p);
        if (max(abs(X), abs(Y)) < extent) {
          out.sx = 0.5 + (0.5 * X) / extent;
          out.sy = 0.5 + (0.5 * Y) / extent;
        } else {
          out.k = 1.0;
        }
      },
    },
    {
      name: "双层推进",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        out.sx = 0.5 + (x - 0.5) / (1.0 + 1.6 * p);
        out.sy = 0.5 + (y - 0.5) / (1.0 + 1.6 * p);
        out.nx = 0.5 + (x - 0.5) * (1.75 - 0.75 * p);
        out.ny = 0.5 + (y - 0.5) * (1.75 - 0.75 * p);
        out.k = p;
      },
    },
    {
      name: "棋格翻牌",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let phase = sat(
          (p - (0.3 * (floor(x * 8.0) + floor(y * 5.0))) / 11.0) / 0.7,
        );
        let span = max(0.001, abs(cos(3.141593 * phase)));
        let local = 2.0 * fract(x * 8.0) - 1.0;
        if (abs(local) > span) {
          out.gain = 0.12;
          out.k = p;
        } else {
          out.sx = (floor(x * 8.0) + 0.5 + (0.5 * local) / span) / 8.0;
          out.nx = out.sx;
          out.k = step(0.5, phase);
          out.gain = 0.35 + 0.65 * span;
        }
      },
    },
    {
      name: "走廊远点",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let radius = max(abs(X), abs(Y));
        let opening = p * p;
        if (radius < opening) {
          out.k = 1.0;
          out.nx = 0.5 + (0.5 * X) / max(opening, 0.001);
          out.ny = 0.5 + (0.5 * Y) / max(opening, 0.001);
        } else {
          let depth = max(0.01, 1.0 - opening / max(radius, 0.001));
          out.sx = 0.5 + 0.5 * X * depth;
          out.sy = 0.5 + 0.5 * Y * depth;
          out.gain = 0.55 + 0.45 * depth;
        }
      },
    },
    {
      name: "光束回收",
      group: "镜头与空间",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let span = max(0.007, abs(2.0 * p - 1.0));
        out.k = step(0.5, p);
        if (abs(X) < span) {
          out.sx = 0.5 + (0.5 * X) / span;
          out.nx = out.sx;
        } else {
          out.gain = 0.08;
        }
        let glow = sat(1.0 - abs(X) / max(0.012, 0.2 * pulse));
        out.tint = pulse * glow;
        out.tr = 0.58;
        out.tg = 0.92;
        out.tb = 1.0;
      },
    },
    {
      name: "银盐叠印",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = p;
      },
    },
    {
      name: "白场过曝",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = step(0.5, p);
        out.tint = pulse * pulse;
        out.tr = 1.0;
        out.tg = 1.0;
        out.tb = 1.0;
      },
    },
    {
      name: "熄灯换幕",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = step(0.5, p);
        out.gain = abs(2.0 * p - 1.0);
      },
    },
    {
      name: "铅灰过渡",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = p;
        out.gray = pulse;
      },
    },
    {
      name: "亮部先行",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(0.1 + 0.8 * (1.0 - L));
        out.k = sat((1.2 * p - 0.1 - threshold) / 0.18 + 0.5);
      },
    },
    {
      name: "差色显影",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        let threshold = sat(0.1 + 0.8 * D);
        out.k = sat((1.2 * p - 0.1 - threshold) / 0.18 + 0.5);
      },
    },
    {
      name: "色版错位",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = p;
        out.shift = 0.045 * pulse * (0.55 + 0.45 * sin(9.0 * y + 5.0 * p));
      },
    },
    {
      name: "电视收束",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        let X = 2.0 * x - 1.0;
        let Y = 2.0 * y - 1.0;
        let u = abs(2.0 * p - 1.0);
        let h = max(0.008, u * u);
        let w = min(1.0, 0.025 + 5.0 * u);
        out.k = step(0.5, p);
        if (abs(X) > w || abs(Y) > h) {
          out.gain = 0.02;
        } else {
          out.sy = 0.5 + (0.5 * Y) / h;
          out.ny = out.sy;
          out.tint = (1.0 - u) * (1.0 - u);
          out.tr = 0.78;
          out.tg = 1.0;
          out.tb = 0.9;
        }
      },
    },
    {
      name: "双色晒印",
      group: "色彩与信号",
      draw(x, y, p, pulse, L, D, out) {
        out.k = sat(
          p * 1.5 -
            0.25 +
            0.28 * (hash(floor(x * 90.0), floor(y * 60.0)) - 0.5),
        );
        out.duo = pulse;
      },
    },
  ];
  function render(id, p, direction, frames, image, w, h) {
    const op = entries[id - 19].draw,
      out = {},
      pulse = sin(Math.PI * p);
    const [old, next] = frames,
      dst = image.data,
      mirror = direction < 0;
    function index(u, v) {
      const x = clamp(floor((mirror ? 1 - u : u) * w), 0, w - 1),
        y = clamp(floor(v * h), 0, h - 1);
      return 4 * (y * w + x);
    }
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const offset = 4 * (j * w + i),
          u = (i + 0.5) / w,
          x = mirror ? 1 - u : u,
          y = (j + 0.5) / h;
        out.sx = out.nx = x;
        out.sy = out.ny = y;
        out.k = out.tint = out.gray = out.duo = out.shift = 0;
        out.tr = out.tg = out.tb = 0;
        out.gain = 1;
        const L =
          (0.3 * old[offset] +
            0.59 * old[offset + 1] +
            0.11 * old[offset + 2]) /
          255;
        const D =
          (abs(old[offset] - next[offset]) +
            abs(old[offset + 1] - next[offset + 1]) +
            abs(old[offset + 2] - next[offset + 2])) /
          765;
        op(x, y, p, pulse, L, D, out);
        const a = index(out.sx, out.sy),
          b = index(out.nx, out.ny);
        for (let c = 0; c < 3; c++) {
          const shift = (1 - c) * out.shift;
          const ai = shift ? index(out.sx + shift, out.sy) : a,
            bi = shift ? index(out.nx + shift, out.ny) : b;
          dst[offset + c] = mix(old[ai + c], next[bi + c], out.k) * out.gain;
        }
        const lum =
          0.3 * dst[offset] + 0.59 * dst[offset + 1] + 0.11 * dst[offset + 2];
        for (let c = 0; c < 3; c++) {
          let channel = mix(dst[offset + c], lum, out.gray);
          const print =
            c === 0
              ? 26 + 0.85 * lum
              : c === 1
                ? 32 + 0.64 * lum
                : 70 + 0.19 * lum;
          channel = mix(channel, print, out.duo);
          dst[offset + c] = mix(
            channel,
            255 * (c === 0 ? out.tr : c === 1 ? out.tg : out.tb),
            out.tint,
          );
        }
        dst[offset + 3] = 255;
      }
  }
  return { entries, render };
})();
