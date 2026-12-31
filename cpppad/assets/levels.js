window.TYPING_BANK = [
  {
    "id": "s01",
    "lesson": 1,
    "level": 1,
    "title": "摄氏转华氏",
    "desc": "读入一个摄氏温度 c（整数），按公式 f = c × 9 / 5 + 32 转成华氏温度，保留 1 位小数输出。",
    "samples": [
      {
        "in": "10\n",
        "out": "50.0\n"
      }
    ],
    "tests": [
      {
        "in": "-37\n",
        "out": "-34.6\n"
      },
      {
        "in": "0\n",
        "out": "32.0\n"
      },
      {
        "in": "100\n",
        "out": "212.0\n"
      }
    ]
  },
  {
    "id": "s02",
    "lesson": 1,
    "level": 1,
    "title": "字符的 ASCII 值",
    "desc": "读入一个字符，输出这个字符本身和它的 ASCII 值，中间用一个空格隔开。",
    "samples": [
      {
        "in": "a\n",
        "out": "a 97\n"
      }
    ],
    "tests": [
      {
        "in": "Z\n",
        "out": "Z 90\n"
      },
      {
        "in": "0\n",
        "out": "0 48\n"
      }
    ]
  },
  {
    "id": "s03",
    "lesson": 1,
    "level": 1,
    "title": "字母前驱后继",
    "desc": "读入一个小写字母，输出它的前驱字母和后继字母，中间用一个空格隔开。a 的前驱是 z，z 的后继是 a。",
    "samples": [
      {
        "in": "c\n",
        "out": "b d\n"
      }
    ],
    "tests": [
      {
        "in": "a\n",
        "out": "z b\n"
      },
      {
        "in": "z\n",
        "out": "y a\n"
      }
    ]
  },
  {
    "id": "s04",
    "lesson": 2,
    "level": 1,
    "title": "9 和 11 的公倍数",
    "desc": "输出 1000 以内所有能同时被 9 和 11 整除的整数。每行输出 5 个数，数之间用一个空格隔开，行末不要多余空格。",
    "samples": [
      {
        "in": "",
        "out": "99 198 297 396 495\n594 693 792 891 990\n"
      }
    ],
    "tests": []
  },
  {
    "id": "s05",
    "lesson": 2,
    "level": 1,
    "title": "猴子吃桃",
    "desc": "猴子第 1 天吃掉现有桃子的一半多一个，以后每天都吃前一天剩下的一半多一个，到第 10 天吃之前只剩 1 个桃子。输出猴子一共摘了多少个桃子。",
    "samples": [
      {
        "in": "",
        "out": "1534\n"
      }
    ],
    "tests": []
  },
  {
    "lesson": 2,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z01",
    "level": 1,
    "title": "金字塔图形",
    "desc": "课件《ZT02 图形打印——循环语句的应用》\n\n输入一个整数 n（1 ≤ n ≤ 20），输出 n 行由星号组成的正三角形（金字塔）：\n第 1 行前面有 n-1 个空格、1 个星；第 2 行 n-2 个空格、3 个星；……第 i 行 n-i 个空格、2i-1 个星。\n\n【输入】一行一个整数 n\n【输出】n 行金字塔，行末不要多余空格\n【提示】外层循环管行数，内层先打空格再打星，每行最后换行。",
    "samples": [
      {
        "in": "3\n",
        "out": "  *\n ***\n*****\n"
      },
      {
        "in": "4\n",
        "out": "   *\n  ***\n *****\n*******\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "*\n"
      },
      {
        "in": "5\n",
        "out": "    *\n   ***\n  *****\n *******\n*********\n"
      },
      {
        "in": "7\n",
        "out": "      *\n     ***\n    *****\n   *******\n  *********\n ***********\n*************\n"
      },
      {
        "in": "10\n",
        "out": "         *\n        ***\n       *****\n      *******\n     *********\n    ***********\n   *************\n  ***************\n *****************\n*******************\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z19",
    "lesson": 2,
    "level": 1,
    "title": "数字三角形",
    "desc": "课件《ZT02 图形打印——循环语句的应用》\n\n输入 n（1 ≤ n ≤ 9），输出 n 行数字三角形：\n第 1 行输出 1；第 2 行输出 12；第 3 行输出 123；……第 i 行输出 1 到 i 的连续数字。\n\n【输入】一行一个整数 n\n【输出】n 行，每行是从 1 开始连续递增的数字，行内不加空格\n\n【提示】外层 i 从 1 到 n，内层 j 从 1 到 i 输出 j，内层结束后换行。",
    "samples": [
      {
        "in": "3\n",
        "out": "1\n12\n123\n"
      },
      {
        "in": "5\n",
        "out": "1\n12\n123\n1234\n12345\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "2\n",
        "out": "1\n12\n"
      },
      {
        "in": "7\n",
        "out": "1\n12\n123\n1234\n12345\n123456\n1234567\n"
      },
      {
        "in": "9\n",
        "out": "1\n12\n123\n1234\n12345\n123456\n1234567\n12345678\n123456789\n"
      }
    ]
  },
  {
    "id": "s06",
    "lesson": 2,
    "level": 2,
    "title": "非 0 数列统计",
    "desc": "从键盘输入一组非 0 整数，以 0 作为结束标志（0 不参与统计）。输出平均值（保留 2 位小数）、正数个数、负数个数，用空格隔开。",
    "samples": [
      {
        "in": "1 -2 3 45 78 9 -32 0\n",
        "out": "14.57 5 2\n"
      }
    ],
    "tests": [
      {
        "in": "1 2 3 0\n",
        "out": "2.00 3 0\n"
      },
      {
        "in": "1 -2 3 0\n",
        "out": "0.67 2 1\n"
      },
      {
        "in": "-5 0\n",
        "out": "-5.00 0 1\n"
      }
    ]
  },
  {
    "id": "s07",
    "lesson": 2,
    "level": 2,
    "title": "星形菱形",
    "desc": "读入整数 n（1 ≤ n ≤ 9），用 * 输出一个菱形：共 2n−1 行，上半部分第 i 行先输出 n−i 个空格，再输出 2i−1 个星号，行末不要多余空格。",
    "samples": [
      {
        "in": "2\n",
        "out": " *\n***\n *\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "*\n"
      },
      {
        "in": "4\n",
        "out": "   *\n  ***\n *****\n*******\n *****\n  ***\n   *\n"
      }
    ]
  },
  {
    "lesson": 2,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z02",
    "level": 2,
    "title": "N 鸡 N 钱",
    "desc": "课件《005 阶段性测验专题》2022 年第一题（百鸡百钱扩展）\n\n公鸡 5 文钱 1 只，母鸡 3 文钱 1 只，小鸡 1 文钱 3 只。现在有 N 文钱要正好买 N 只鸡，问公鸡、母鸡、小鸡各多少只？\n\n【输入】一行一个整数 N（1 ≤ N ≤ 300）\n【输出】按公鸡只数从小到大的顺序，每行输出一组解：\n  cock=公鸡数 hen=母鸡数 chick=小鸡数\n最后一行输出解的组数：count=组数（无解时输出 count=0）\n【注意】小鸡数量必须是 3 的倍数，且公鸡+母鸡+小鸡 = N。",
    "samples": [
      {
        "in": "100\n",
        "out": "cock=0 hen=25 chick=75\ncock=4 hen=18 chick=78\ncock=8 hen=11 chick=81\ncock=12 hen=4 chick=84\ncount=4\n"
      },
      {
        "in": "50\n",
        "out": "cock=2 hen=9 chick=39\ncock=6 hen=2 chick=42\ncount=2\n"
      }
    ],
    "tests": [
      {
        "in": "30\n",
        "out": "cock=2 hen=4 chick=24\ncount=1\n"
      },
      {
        "in": "21\n",
        "out": "cock=3 hen=0 chick=18\ncount=1\n"
      },
      {
        "in": "12\n",
        "out": "cock=0 hen=3 chick=9\ncount=1\n"
      },
      {
        "in": "8\n",
        "out": "cock=0 hen=2 chick=6\ncount=1\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z18",
    "lesson": 2,
    "level": 2,
    "title": "空心三角形",
    "desc": "课件《ZT02 图形打印——循环语句的应用》\n\n输入 n（2 ≤ n ≤ 15），输出 n 行空心正三角形：只有每行的第一个和最后一个星号，以及最后一行整行都是星号。\n\n【输入】一行一个整数 n\n【输出】n 行图形，行末不要多余空格\n\n【提示】外层管行，内层先打 n-i 个空格；再打 2i-1 个位置，其中第 1 个、第 2i-1 个以及最后一行（i == n）打星，其余打空格。",
    "samples": [
      {
        "in": "3\n",
        "out": "  *\n * *\n*****\n"
      },
      {
        "in": "5\n",
        "out": "    *\n   * *\n  *   *\n *     *\n*********\n"
      }
    ],
    "tests": [
      {
        "in": "2\n",
        "out": " *\n***\n"
      },
      {
        "in": "4\n",
        "out": "   *\n  * *\n *   *\n*******\n"
      },
      {
        "in": "6\n",
        "out": "     *\n    * *\n   *   *\n  *     *\n *       *\n***********\n"
      },
      {
        "in": "8\n",
        "out": "       *\n      * *\n     *   *\n    *     *\n   *       *\n  *         *\n *           *\n***************\n"
      }
    ]
  },
  {
    "id": "s08",
    "lesson": 3,
    "level": 2,
    "title": "四个数排序",
    "desc": "读入任意 4 个整数，按从小到大的次序输出，用空格隔开。",
    "samples": [
      {
        "in": "4 3 2 1\n",
        "out": "1 2 3 4\n"
      }
    ],
    "tests": [
      {
        "in": "1 2 3 4\n",
        "out": "1 2 3 4\n"
      },
      {
        "in": "5 5 1 9\n",
        "out": "1 5 5 9\n"
      }
    ]
  },
  {
    "id": "s09",
    "lesson": 3,
    "level": 2,
    "title": "完数判断",
    "desc": "读入一个正整数 n（n ≥ 2）。如果一个数恰好等于它所有真因子（除自身以外的因子）之和，就叫完数。是完数输出 yes，否则输出 no。",
    "samples": [
      {
        "in": "6\n",
        "out": "yes\n"
      }
    ],
    "tests": [
      {
        "in": "28\n",
        "out": "yes\n"
      },
      {
        "in": "496\n",
        "out": "yes\n"
      },
      {
        "in": "12\n",
        "out": "no\n"
      }
    ]
  },
  {
    "id": "s10",
    "lesson": 3,
    "level": 2,
    "title": "分数序列前 n 项和",
    "desc": "数列为 2/1, 3/2, 5/3, 8/5, 13/8, …：每一项的分子是前一项分子与分母之和，分母是前一项的分子。读入整数 n，输出前 n 项之和，保留 4 位小数。注意整数除法要先转成实数。",
    "samples": [
      {
        "in": "20\n",
        "out": "32.6603\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "2.0000\n"
      },
      {
        "in": "5\n",
        "out": "8.3917\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z11",
    "lesson": 3,
    "level": 2,
    "title": "素数个数与最大素数",
    "desc": "课件《003 第二章 基本控制结构》循环+分支综合\n\n素数（质数）是大于 1 且只能被 1 和自身整除的整数。\n\n【输入】一行一个整数 n（2 ≤ n ≤ 200）\n【输出】两行：\n  count=2 到 n 之间素数的个数\n  max=2 到 n 之间最大的素数\n\n【提示】判断一个数 i 是否为素数，只需用 2 到 √i 之间的数去试除，能整除就不是素数。",
    "samples": [
      {
        "in": "10\n",
        "out": "count=4\nmax=7\n"
      },
      {
        "in": "30\n",
        "out": "count=10\nmax=29\n"
      }
    ],
    "tests": [
      {
        "in": "2\n",
        "out": "count=1\nmax=2\n"
      },
      {
        "in": "100\n",
        "out": "count=25\nmax=97\n"
      },
      {
        "in": "200\n",
        "out": "count=46\nmax=199\n"
      },
      {
        "in": "97\n",
        "out": "count=25\nmax=97\n"
      }
    ]
  },
  {
    "lesson": 3,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z03",
    "level": 3,
    "title": "卡普雷卡常数 495",
    "desc": "课件《005 阶段性测验专题》2025-26 第 2 题\n\n任取一个三位数（各位数字不全相同），把它三个数字重排成最大数和最小数，相减得到一个新数；对这个新数重复同样的操作，最后一定会停在 495。\n例如 137：731-137=594，954-459=495。\n（99 这类不足三位的数当作 099 处理：990-099=891）\n\n【输入】一行一个三位数 n（各位数字不全相同）\n【输出】每轮输出一行：最大数-最小数=差，最后输出总步数 steps=步数\n\n【已给框架】main 已经写好（负责输入、循环、打印），你只需要补 rearrange 函数：\n把 n 的百、十、个位取出，从大到小拼成 maxN，从小到大拼成 minN。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 把一个三位数 n 的各位数字重新排列：\n// maxN = 数字从大到小排列组成的数，minN = 从小到大排列组成的数\n// 注意 n 一律按三位处理，例如 99 当作 099，此时 minN = 099 即 99\nvoid rearrange(int n, int &maxN, int &minN)\n{\n    // >>> 在这里写：取出百位、十位、个位，排好序后拼成 maxN 和 minN\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    int steps = 0;\n    while (true)\n    {\n        int maxN = 0, minN = 0;\n        rearrange(n, maxN, minN);\n        int diff = maxN - minN;\n        cout << maxN << \"-\" << minN << \"=\" << diff << endl;\n        steps++;\n        n = diff;\n        if (diff == 495 || steps >= 20) break;\n    }\n    cout << \"steps=\" << steps << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "137\n",
        "out": "731-137=594\n954-459=495\nsteps=2\n"
      },
      {
        "in": "898\n",
        "out": "988-889=99\n990-99=891\n981-189=792\n972-279=693\n963-369=594\n954-459=495\nsteps=6\n"
      }
    ],
    "tests": [
      {
        "in": "123\n",
        "out": "321-123=198\n981-189=792\n972-279=693\n963-369=594\n954-459=495\nsteps=5\n"
      },
      {
        "in": "352\n",
        "out": "532-235=297\n972-279=693\n963-369=594\n954-459=495\nsteps=4\n"
      },
      {
        "in": "100\n",
        "out": "100-1=99\n990-99=891\n981-189=792\n972-279=693\n963-369=594\n954-459=495\nsteps=6\n"
      },
      {
        "in": "495\n",
        "out": "954-459=495\nsteps=1\n"
      }
    ]
  },
  {
    "id": "s11",
    "lesson": 4,
    "level": 2,
    "title": "最大公约数与最小公倍数",
    "desc": "读入两个正整数 a 和 b，用辗转相除法求最大公约数，输出最大公约数和最小公倍数，用空格隔开。",
    "samples": [
      {
        "in": "12 18\n",
        "out": "6 36\n"
      }
    ],
    "tests": [
      {
        "in": "7 13\n",
        "out": "1 91\n"
      },
      {
        "in": "100 75\n",
        "out": "25 300\n"
      }
    ]
  },
  {
    "id": "s12",
    "lesson": 4,
    "level": 2,
    "title": "互质数对统计",
    "desc": "每行两个正整数 a 和 b，读到一行两个 0（0 0）表示输入结束。统计其中互质（最大公约数为 1）的数对个数并输出。",
    "samples": [
      {
        "in": "7 13\n6 8\n0 0\n",
        "out": "1\n"
      }
    ],
    "tests": [
      {
        "in": "3 5\n10 24\n13 15\n36 9\n0 0\n",
        "out": "2\n"
      },
      {
        "in": "2 4\n0 0\n",
        "out": "0\n"
      }
    ]
  },
  {
    "lesson": 4,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z05",
    "level": 3,
    "title": "矩形法求定积分",
    "desc": "课件《005 阶段性测验专题》定积分（矩形法）\n\n用矩形法求函数 f(x) = x² 在区间 [a, b] 上的定积分：\n把区间均分成 n 份，每份宽 dx=(b-a)/n，用每份左端点的函数值当作矩形高，累加 n 个矩形面积。\n\n【输入】一行三个数：a、b（实数，可含负数）和 n（正整数）\n【输出】积分近似值，保留 6 位小数（用 fixed 和 setprecision(6)）\n\n【提示】dx 必须是 double，写成整数会让 dx 变成 0。",
    "samples": [
      {
        "in": "0 1 100\n",
        "out": "0.328350\n"
      },
      {
        "in": "0 2 10\n",
        "out": "2.280000\n"
      }
    ],
    "tests": [
      {
        "in": "1 2 1000\n",
        "out": "2.331834\n"
      },
      {
        "in": "-1 1 10\n",
        "out": "0.680000\n"
      },
      {
        "in": "0 3 100\n",
        "out": "8.865450\n"
      },
      {
        "in": "2 5 50\n",
        "out": "38.371800\n"
      }
    ]
  },
  {
    "lesson": 4,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z04",
    "level": 4,
    "title": "牛顿迭代开 n 次方",
    "desc": "课件《005 阶段性测验专题》2021 年第一题\n\n求 a 的 n 次方根，等价于解方程 x^n - a = 0。牛顿迭代公式：x = x - f(x)/f'(x)，迭代到 |f(x)| < 1e-8 为止，初值取 1。\n其中 f(x) = x^n - a，f'(x) = n·x^(n-1)。\n\n【输入】一行两个数：a（正实数）和 n（≥2 的整数）\n【输出】a 的 n 次方根，保留 6 位小数\n\n【已给框架】main 已经写好（负责输入输出和 fixed+setprecision(6)），你只需要补三个函数：F、F_、Extract。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\n// f(x) = x^n - a\ndouble F(double x, double a, int n)\n{\n    // >>> 返回 x 的 n 次方 减去 a\n\n}\n\n// f'(x) = n * x^(n-1)\ndouble F_(double x, int n)\n{\n    // >>> 返回 f(x) 的导数\n\n}\n\n// 用牛顿迭代求 a 的 n 次方根\ndouble Extract(double a, int n)\n{\n    double x = 1;\n    // >>> 反复用 x = x - f(x)/f'(x) 迭代，直到 |f(x)| < 1e-8\n\n    return x;\n}\n\nint main()\n{\n    double a;\n    int n;\n    cin >> a >> n;\n    cout << fixed << setprecision(6) << Extract(a, n) << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "2 2\n",
        "out": "1.414214\n"
      },
      {
        "in": "27 3\n",
        "out": "3.000000\n"
      }
    ],
    "tests": [
      {
        "in": "10 2\n",
        "out": "3.162278\n"
      },
      {
        "in": "10000 4\n",
        "out": "10.000000\n"
      },
      {
        "in": "0.5 2\n",
        "out": "0.707107\n"
      },
      {
        "in": "1000000 6\n",
        "out": "10.000000\n"
      }
    ]
  },
  {
    "id": "z07",
    "lesson": 4,
    "group": "zt",
    "lessonText": "期中真题",
    "level": 4,
    "title": "ln(y) 级数展开",
    "desc": "2025-26 秋季《计算思维与程序实践 I》期中测试第 1 题\n\n用级数展开求 ln(y)：\n  ln(1+x) = x - x²/2 + x³/3 - x⁴/4 + …（-1 < x ≤ 1 时收敛）\n令 y = 1 + x 即可算 ln(y)，但级数只有在 y 落在 (0, 2] 时才收敛；而且 x = 1（即 y = 2）时收敛非常慢，实际算不动。\n常用处理：\n  1. y > 2 时用 ln(y) = ln(y/e) + 1 反复缩小，记录次数 k，最后把 k 加回结果；\n  2. y > 1 时用 ln(y) = -ln(1/y)，让 x 落在 [-0.5, 0)，几项就收敛。\n\n【输入】一行一个实数 y\n【输出】ln(y) 的近似值，保留 6 位小数；若 y ≤ 0 输出 invalid\n【要求】\n1. 精度控制：当前项绝对值小于 1e-6 时停止；\n2. 不得使用 cmath 的 pow 和 log 函数；\n3. 常量 e 可取 2.7182818285。\n\n【已给框架】main 已写好（输入、invalid 判断、fixed+setprecision(6)），你只需要补 lnSeries 和 myLn 两个函数。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\n// 用级数 ln(1+x) = x - x^2/2 + x^3/3 - x^4/4 + ... 计算 ln(1+x)\n// 只处理 |x| <= 1 的情况；精度要求：当前项绝对值小于 1e-6 时停止\ndouble lnSeries(double x)\n{\n    // >>> 在这里写级数求和（不得使用 pow 和 log）\n\n}\n\n// 计算 ln(y)，y > 0\ndouble myLn(double y)\n{\n    // >>> y > 2 时反复用 y = y / e 缩小，并记录缩了几次；\n    //     y > 1 时可利用 ln(y) = -ln(1/y) 让 x 落在 [-0.5, 0)，收敛更快；\n    //     最后把缩小的次数 k 加回去\n\n}\n\nint main()\n{\n    double y;\n    cin >> y;\n    if (y <= 0)\n    {\n        cout << \"invalid\" << endl;\n        return 0;\n    }\n    cout << fixed << setprecision(6) << myLn(y) << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "2\n",
        "out": "0.693145\n"
      },
      {
        "in": "10\n",
        "out": "2.302584\n"
      }
    ],
    "tests": [
      {
        "in": "0.5\n",
        "out": "-0.693145\n"
      },
      {
        "in": "2.71828\n",
        "out": "1.000000\n"
      },
      {
        "in": "100\n",
        "out": "4.605169\n"
      },
      {
        "in": "0\n",
        "out": "invalid\n"
      },
      {
        "in": "-1.5\n",
        "out": "invalid\n"
      }
    ]
  },
  {
    "id": "s13",
    "lesson": 5,
    "level": 3,
    "title": "五角星数判断",
    "desc": "五位数的各位数字的五次方之和如果等于它本身，就称为五角星数（如 54748）。读入一个五位数，是五角星数输出 yes，否则输出 no。",
    "samples": [
      {
        "in": "54748\n",
        "out": "yes\n"
      }
    ],
    "tests": [
      {
        "in": "92727\n",
        "out": "yes\n"
      },
      {
        "in": "93084\n",
        "out": "yes\n"
      },
      {
        "in": "12345\n",
        "out": "no\n"
      }
    ]
  },
  {
    "id": "s14",
    "lesson": 5,
    "level": 3,
    "title": "亲和数",
    "desc": "读入两个正整数 a 和 b。如果 a 的所有真因子之和等于 b，且 b 的所有真因子之和等于 a，输出 yes，否则输出 no。",
    "samples": [
      {
        "in": "220 284\n",
        "out": "yes\n"
      }
    ],
    "tests": [
      {
        "in": "1000 2000\n",
        "out": "no\n"
      },
      {
        "in": "17296 18416\n",
        "out": "yes\n"
      }
    ]
  },
  {
    "id": "s15",
    "lesson": 5,
    "level": 3,
    "title": "各位数字都是偶数的倍数",
    "desc": "读入一个正整数 n，找一个小于 1000 的倍数 m，要求 m 的每一位数字都是偶数。输出 m、m 是 n 的多少倍、m 的位数，用空格隔开；找不到就输出 none。",
    "samples": [
      {
        "in": "41\n",
        "out": "82 2 2\n"
      }
    ],
    "tests": [
      {
        "in": "67\n",
        "out": "268 4 3\n"
      },
      {
        "in": "5\n",
        "out": "20 4 2\n"
      },
      {
        "in": "199\n",
        "out": "none\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z22",
    "lesson": 5,
    "level": 4,
    "title": "1000 以内孪生素数",
    "desc": "2024-25 秋季《计算机科学基础 I》期末上机模拟卷（生医/化学类）\n\n孪生素数指相差 2 的一对素数，例如 (3,5)、(71,73)。\n\n【输入】一行一个整数 n（2 ≤ n ≤ 1000）\n【输出】\n第一行 primes=2 到 n 之间素数的个数\n然后每行 10 个素数（用空格隔开）\n再输出 twins=孪生素数对数\n然后每行 4 对，格式 (3,5) (5,7) …\n\n【提示】先存素数到一维数组，再用相邻两个素数判断差是否为 2，存进二维数组 b[][2]。",
    "samples": [
      {
        "in": "50\n",
        "out": "primes=15\n2 3 5 7 11 13 17 19 23 29\n31 37 41 43 47\ntwins=6\n(3,5) (5,7) (11,13) (17,19)\n(29,31) (41,43)\n"
      },
      {
        "in": "20\n",
        "out": "primes=8\n2 3 5 7 11 13 17 19\ntwins=4\n(3,5) (5,7) (11,13) (17,19)\n"
      }
    ],
    "tests": [
      {
        "in": "100\n",
        "out": "primes=25\n2 3 5 7 11 13 17 19 23 29\n31 37 41 43 47 53 59 61 67 71\n73 79 83 89 97\ntwins=8\n(3,5) (5,7) (11,13) (17,19)\n(29,31) (41,43) (59,61) (71,73)\n"
      },
      {
        "in": "10\n",
        "out": "primes=4\n2 3 5 7\ntwins=2\n(3,5) (5,7)\n"
      },
      {
        "in": "200\n",
        "out": "primes=46\n2 3 5 7 11 13 17 19 23 29\n31 37 41 43 47 53 59 61 67 71\n73 79 83 89 97 101 103 107 109 113\n127 131 137 139 149 151 157 163 167 173\n179 181 191 193 197 199\ntwins=15\n(3,5) (5,7) (11,13) (17,19)\n(29,31) (41,43) (59,61) (71,73)\n(101,103) (107,109) (137,139) (149,151)\n(179,181) (191,193) (197,199)\n"
      },
      {
        "in": "1000\n",
        "out": "primes=168\n2 3 5 7 11 13 17 19 23 29\n31 37 41 43 47 53 59 61 67 71\n73 79 83 89 97 101 103 107 109 113\n127 131 137 139 149 151 157 163 167 173\n179 181 191 193 197 199 211 223 227 229\n233 239 241 251 257 263 269 271 277 281\n283 293 307 311 313 317 331 337 347 349\n353 359 367 373 379 383 389 397 401 409\n419 421 431 433 439 443 449 457 461 463\n467 479 487 491 499 503 509 521 523 541\n547 557 563 569 571 577 587 593 599 601\n607 613 617 619 631 641 643 647 653 659\n661 673 677 683 691 701 709 719 727 733\n739 743 751 757 761 769 773 787 797 809\n811 821 823 827 829 839 853 857 859 863\n877 881 883 887 907 911 919 929 937 941\n947 953 967 971 977 983 991 997\ntwins=35\n(3,5) (5,7) (11,13) (17,19)\n(29,31) (41,43) (59,61) (71,73)\n(101,103) (107,109) (137,139) (149,151)\n(179,181) (191,193) (197,199) (227,229)\n(239,241) (269,271) (281,283) (311,313)\n(347,349) (419,421) (431,433) (461,463)\n(521,523) (569,571) (599,601) (617,619)\n(641,643) (659,661) (809,811) (821,823)\n(827,829) (857,859) (881,883)\n"
      }
    ]
  },
  {
    "lesson": 6,
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z06",
    "level": 2,
    "title": "三种方法交换两个数",
    "desc": "课件《ZT07 几种交换两个数的方法》\n\n同一个\"交换两个数\"的任务，用三种传参方式各做一次，观察结果差别：\n- 值传递：形参是副本，函数里换的是副本，外面不变；\n- 指针传参：函数里用 *a、*b 改原变量，能交换；\n- 引用传参：形参是别名，能交换。\n\n【输入】一行两个整数 x y\n【输出】程序已经写好（main 负责打印），你只需补两个函数：pointerSwap 和 refSwap。\n输出形如：\n  value: 原样\n  pointer: 交换后\n  reference: 再交换一次（回到原顺序）\n  final: 最终结果",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 方法一：值传递（已写好，注意它改不了外面的变量）\nvoid valueSwap(int a, int b)\n{\n    int t = a; a = b; b = t;\n}\n\n// 方法二：指针传参\nvoid pointerSwap(int *a, int *b)\n{\n    // >>> 用指针完成交换（注意要改 *a、*b，不是 a、b）\n\n}\n\n// 方法三：引用传参\nvoid refSwap(int &a, int &b)\n{\n    // >>> 用引用完成交换\n\n}\n\nint main()\n{\n    int x, y;\n    cin >> x >> y;\n    valueSwap(x, y);\n    cout << \"value: \" << x << \" \" << y << endl;\n    pointerSwap(&x, &y);\n    cout << \"pointer: \" << x << \" \" << y << endl;\n    refSwap(x, y);\n    cout << \"reference: \" << x << \" \" << y << endl;\n    cout << \"final: \" << x << \" \" << y << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "5 3\n",
        "out": "value: 5 3\npointer: 3 5\nreference: 5 3\nfinal: 5 3\n"
      },
      {
        "in": "-2 7\n",
        "out": "value: -2 7\npointer: 7 -2\nreference: -2 7\nfinal: -2 7\n"
      }
    ],
    "tests": [
      {
        "in": "0 0\n",
        "out": "value: 0 0\npointer: 0 0\nreference: 0 0\nfinal: 0 0\n"
      },
      {
        "in": "100 -8\n",
        "out": "value: 100 -8\npointer: -8 100\nreference: 100 -8\nfinal: 100 -8\n"
      },
      {
        "in": "9 9\n",
        "out": "value: 9 9\npointer: 9 9\nreference: 9 9\nfinal: 9 9\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z08",
    "lesson": 6,
    "level": 2,
    "title": "递归求阶乘",
    "desc": "课件《004 第三章 函数》递归示例\n\n用递归求 n 的阶乘：n! = n × (n−1)!, 0! = 1。\n\n【输入】一行一个整数 n（0 ≤ n ≤ 12）\n【输出】n! 的值\n\n【已给框架】main 已写好，你只需要补 factorial 函数（要用递归，不要用循环）。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 用递归求 n 的阶乘（n <= 12）\nint factorial(int n)\n{\n    // >>> n <= 1 时返回 1，否则返回 n * factorial(n - 1)\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    cout << factorial(n) << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "5\n",
        "out": "120\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      }
    ],
    "tests": [
      {
        "in": "0\n",
        "out": "1\n"
      },
      {
        "in": "3\n",
        "out": "6\n"
      },
      {
        "in": "10\n",
        "out": "3628800\n"
      },
      {
        "in": "12\n",
        "out": "479001600\n"
      }
    ]
  },
  {
    "id": "s16",
    "lesson": 6,
    "level": 3,
    "title": "十进制转二进制（递归）",
    "desc": "读入一个正整数 n（1 ≤ n ≤ 100000），用递归的方法输出它的二进制形式，不要前导 0。",
    "samples": [
      {
        "in": "100\n",
        "out": "1100100\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "10\n",
        "out": "1010\n"
      },
      {
        "in": "255\n",
        "out": "11111111\n"
      }
    ]
  },
  {
    "id": "s17",
    "lesson": 6,
    "level": 3,
    "title": "从大到小排序",
    "desc": "第一行是整数 n（1 ≤ n ≤ 100），第二行是 n 个整数。用冒泡排序或选择排序把它们从大到小排列后输出，用空格隔开。",
    "samples": [
      {
        "in": "5\n5 2 9 1 3\n",
        "out": "9 5 3 2 1\n"
      }
    ],
    "tests": [
      {
        "in": "3\n-1 0 -5\n",
        "out": "0 -1 -5\n"
      },
      {
        "in": "1\n7\n",
        "out": "7\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z09",
    "lesson": 6,
    "level": 3,
    "title": "斐波那契数列前 n 项",
    "desc": "课件《003 第二章 基本控制结构》循环数列\n\n斐波那契数列：1, 1, 2, 3, 5, 8, 13…（第 1、2 项是 1，之后每项等于前两项之和）。\n\n【输入】一行一个整数 n（1 ≤ n ≤ 30）\n【输出】前 n 项，每行最多 5 个，用空格隔开\n\n【提示】用两个变量滚动计算；每输出 5 个换一次行，最后一行不满 5 个也要换行。",
    "samples": [
      {
        "in": "6\n",
        "out": "1 1 2 3 5\n8\n"
      },
      {
        "in": "5\n",
        "out": "1 1 2 3 5\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "12\n",
        "out": "1 1 2 3 5\n8 13 21 34 55\n89 144\n"
      },
      {
        "in": "20\n",
        "out": "1 1 2 3 5\n8 13 21 34 55\n89 144 233 377 610\n987 1597 2584 4181 6765\n"
      },
      {
        "in": "30\n",
        "out": "1 1 2 3 5\n8 13 21 34 55\n89 144 233 377 610\n987 1597 2584 4181 6765\n10946 17711 28657 46368 75025\n121393 196418 317811 514229 832040\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z25",
    "lesson": 6,
    "level": 3,
    "title": "递归打印任意进制",
    "desc": "2022-23 秋季 工科实验班上机 A 卷第 3 题\n\n控制台输出本质上是逐个字符打印，所以打印整数也要\"先打印高位、再打印低位\"，这正是递归的思路。\n\n【输入】一行一个正整数 n（1 ≤ n ≤ 100000）\n【输出】三行：十进制、二进制、八进制表示\n  dec=…\n  bin=…\n  oct=…\n\n【已给框架】main 已写好（负责三次调用和输出格式），你只需要补 PrintAny 函数：\n递归终止条件是 n < base（此时只剩一位数）；否则先递归打印 n / base，再打印 n % base。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 用递归把正整数 n 按 base 进制打印出来（base 取 2 或 8）\n// 思路：先递归打印 n / base，再打印最后一位 n % base\nvoid PrintAny(unsigned int n, unsigned int base)\n{\n    // >>> 递归终止条件：n < base 时直接输出 n；否则先 PrintAny(n / base, base) 再输出 n % base\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    cout << \"dec=\" << n << endl;\n    cout << \"bin=\";\n    PrintAny(n, 2);\n    cout << endl;\n    cout << \"oct=\";\n    PrintAny(n, 8);\n    cout << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "13\n",
        "out": "dec=13\nbin=1101\noct=15\n"
      },
      {
        "in": "100\n",
        "out": "dec=100\nbin=1100100\noct=144\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "dec=1\nbin=1\noct=1\n"
      },
      {
        "in": "255\n",
        "out": "dec=255\nbin=11111111\noct=377\n"
      },
      {
        "in": "1000\n",
        "out": "dec=1000\nbin=1111101000\noct=1750\n"
      },
      {
        "in": "100000\n",
        "out": "dec=100000\nbin=11000011010100000\noct=303240\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z10",
    "lesson": 6,
    "level": 4,
    "title": "汉诺塔移动步骤",
    "desc": "课件《004 第三章 函数》递归经典题\n\n三根柱子 A、B、C，A 上有 n 个盘子（大的在下）。每次只能移动一个盘子，且大盘不能放到小盘上面，要求把全部盘子从 A 移到 C。\n\n【输入】一行一个整数 n（1 ≤ n ≤ 8）\n【输出】每行一步移动，格式如 A->C；最后一行输出总步数 total=步数\n\n【提示】把 n 个盘子从 from 移到 to 借助 via：先把 n-1 个从 from 移到 via，再把最大的从 from 移到 to，最后把 n-1 个从 via 移到 to。",
    "samples": [
      {
        "in": "2\n",
        "out": "A->B\nA->C\nB->C\ntotal=3\n"
      },
      {
        "in": "3\n",
        "out": "A->C\nA->B\nC->B\nA->C\nB->A\nB->C\nA->C\ntotal=7\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "A->C\ntotal=1\n"
      },
      {
        "in": "4\n",
        "out": "A->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\ntotal=15\n"
      },
      {
        "in": "6\n",
        "out": "A->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\ntotal=63\n"
      },
      {
        "in": "8\n",
        "out": "A->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nC->B\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nB->A\nC->A\nC->B\nA->B\nC->A\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\nA->B\nC->A\nC->B\nA->B\nA->C\nB->C\nB->A\nC->A\nB->C\nA->B\nA->C\nB->C\ntotal=255\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z13",
    "lesson": 7,
    "level": 2,
    "title": "用指针反转数组",
    "desc": "课件《007 第五章-2 指针》指针与数组\n\n用指针把数组元素原地反转（不能另开一个数组）。\n\n【输入】第一行 n（1 ≤ n ≤ 100），第二行 n 个整数\n【输出】反转后的 n 个整数，空格隔开\n\n【已给框架】main 已写好，你只需要补 reverseArray：用两个指针分别指向首元素和末元素，相向而行并交换，直到相遇。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 用指针把数组 a 的前 n 个元素原地反转\nvoid reverseArray(int *a, int n)\n{\n    // >>> 用两个指针从两头往中间走，交换它们指向的元素\n\n}\n\nint main()\n{\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    reverseArray(a, n);\n    for (int i = 0; i < n; i++)\n    {\n        if (i) cout << ' ';\n        cout << a[i];\n    }\n    cout << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "5\n1 2 3 4 5\n",
        "out": "5 4 3 2 1\n"
      },
      {
        "in": "4\n10 20 30 40\n",
        "out": "40 30 20 10\n"
      }
    ],
    "tests": [
      {
        "in": "1\n7\n",
        "out": "7\n"
      },
      {
        "in": "3\n-1 0 1\n",
        "out": "1 0 -1\n"
      },
      {
        "in": "6\n5 4 3 2 1 0\n",
        "out": "0 1 2 3 4 5\n"
      },
      {
        "in": "2\n100 -100\n",
        "out": "-100 100\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z16",
    "lesson": 7,
    "level": 2,
    "title": "回文字符串判断",
    "desc": "课件《常用 string 函数在 VS2022 中的运用》字符数组\n\n回文串是正着读和倒着读都一样的字符串，例如 level、abcba。\n\n【输入】一行一个不含空格的字符串（长度不超过 50）\n【输出】是回文输出 yes，否则输出 no\n\n【提示】读入可以用 char s[100] 配 cin >> s，长度用 strlen(s)；用两个下标 i、j 从两头往中间比。",
    "samples": [
      {
        "in": "level\n",
        "out": "yes\n"
      },
      {
        "in": "abc\n",
        "out": "no\n"
      }
    ],
    "tests": [
      {
        "in": "a\n",
        "out": "yes\n"
      },
      {
        "in": "abba\n",
        "out": "yes\n"
      },
      {
        "in": "AbcbA\n",
        "out": "yes\n"
      },
      {
        "in": "hello\n",
        "out": "no\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z17",
    "lesson": 7,
    "level": 2,
    "title": "统计各类字符个数",
    "desc": "课件《常用 string 函数在 VS2022 中的运用》字符处理\n\n统计一个字符串里大写字母、小写字母、数字、其他字符各有几个。\n\n【输入】一行一个不含空格的字符串（长度不超过 50）\n【输出】一行：upper=大写个数 lower=小写个数 digit=数字个数 other=其他个数\n\n【提示】可以用字符比较：c >= 'A' && c <= 'Z' 表示大写字母，以此类推；也可以用 isupper、islower、isdigit（头文件 <cctype>）。",
    "samples": [
      {
        "in": "Abc123!\n",
        "out": "upper=1 lower=2 digit=3 other=1\n"
      },
      {
        "in": "C++2024\n",
        "out": "upper=1 lower=0 digit=4 other=2\n"
      }
    ],
    "tests": [
      {
        "in": "a\n",
        "out": "upper=0 lower=1 digit=0 other=0\n"
      },
      {
        "in": "ZZZ\n",
        "out": "upper=3 lower=0 digit=0 other=0\n"
      },
      {
        "in": "12#ab\n",
        "out": "upper=0 lower=2 digit=2 other=1\n"
      },
      {
        "in": "!@#$%\n",
        "out": "upper=0 lower=0 digit=0 other=5\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z23",
    "lesson": 7,
    "level": 2,
    "title": "连续同类字母最长子串",
    "desc": "2020-21 秋季《计算机科学基础 I》上机 A 卷第 4 问\n\n统计一个字符串里，连续小写字母最多的长度、连续大写字母最多的长度。\n\n【输入】一行字符串（只有字母和数字，不含空格，长度 1~60）\n【输出】lower=连续小写最长 upper=连续大写最长\n\n示例：abcDEFgh 里 abc 是 3 个连续小写，DEF 是 3 个连续大写。\n\n【提示】遍历一遍，遇到小写就让小写计数 +1、大写计数清零，反之亦然；遇到数字两个都清零。",
    "samples": [
      {
        "in": "abcDEFgh\n",
        "out": "lower=3 upper=3\n"
      },
      {
        "in": "aAABBBc\n",
        "out": "lower=1 upper=5\n"
      }
    ],
    "tests": [
      {
        "in": "ABC\n",
        "out": "lower=0 upper=3\n"
      },
      {
        "in": "abc123ABC\n",
        "out": "lower=3 upper=3\n"
      },
      {
        "in": "aabbCCDDee\n",
        "out": "lower=4 upper=4\n"
      },
      {
        "in": "x\n",
        "out": "lower=1 upper=0\n"
      }
    ]
  },
  {
    "id": "s18",
    "lesson": 7,
    "level": 3,
    "title": "约瑟夫环",
    "desc": "n 个人围成一圈，编号 1 到 n。从编号 k 的人开始报数，数到 m 的人出列，他的下一个人重新从 1 开始报数，如此重复，直到只剩一个人。读入 n、k、m（1 ≤ k ≤ n），输出最后剩下的人的编号。",
    "samples": [
      {
        "in": "5 1 2\n",
        "out": "3\n"
      }
    ],
    "tests": [
      {
        "in": "10 1 3\n",
        "out": "4\n"
      },
      {
        "in": "7 3 4\n",
        "out": "4\n"
      }
    ]
  },
  {
    "id": "s19",
    "lesson": 7,
    "level": 3,
    "title": "矩阵对角线之和与转置",
    "desc": "读入 4×4 矩阵的 16 个整数（按行）。先输出主对角线元素之和，再把矩阵转置后按 4 行输出，同一行数之间用一个空格隔开。",
    "samples": [
      {
        "in": "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16\n",
        "out": "34\n1 5 9 13\n2 6 10 14\n3 7 11 15\n4 8 12 16\n"
      }
    ],
    "tests": [
      {
        "in": "1 0 0 0 0 2 0 0 0 0 3 0 0 0 0 4\n",
        "out": "10\n1 0 0 0\n0 2 0 0\n0 0 3 0\n0 0 0 4\n"
      }
    ]
  },
  {
    "id": "s20",
    "lesson": 7,
    "level": 3,
    "title": "合并两个升序数组",
    "desc": "第一行是两个整数 n1 和 n2；第二行是 n1 个按升序排好的整数；第三行是 n2 个按升序排好的整数。把它们归并成一个升序序列输出，用空格隔开。",
    "samples": [
      {
        "in": "6 8\n3 7 9 12 23 45\n2 8 11 14 33 44 61 77\n",
        "out": "2 3 7 8 9 11 12 14 23 33 44 45 61 77\n"
      }
    ],
    "tests": [
      {
        "in": "1 1\n1\n2\n",
        "out": "1 2\n"
      },
      {
        "in": "2 3\n1 5\n2 3 4\n",
        "out": "1 2 3 4 5\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z14",
    "lesson": 7,
    "level": 3,
    "title": "指针形参带回最值",
    "desc": "课件《007 第五章-2 指针》指针作函数参数\n\n函数只能 return 一个值，要一次带回两个结果，就用指针形参。\n\n【输入】第一行 n（1 ≤ n ≤ 100），第二行 n 个整数\n【输出】max=最大值 min=最小值\n\n【已给框架】main 已写好并把 mx、mn 的地址传进去，你只需要补 minMax 函数，把结果写进 *pMax 和 *pMin。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 用指针形参把最大值和最小值\"带回\"主函数\nvoid minMax(int *a, int n, int *pMax, int *pMin)\n{\n    // >>> 遍历数组，把最大值存到 *pMax，最小值存到 *pMin\n\n}\n\nint main()\n{\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int mx = a[0], mn = a[0];\n    minMax(a, n, &mx, &mn);\n    cout << \"max=\" << mx << \" min=\" << mn << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "5\n3 9 2 7 5\n",
        "out": "max=9 min=2\n"
      },
      {
        "in": "3\n-5 -1 -9\n",
        "out": "max=-1 min=-9\n"
      }
    ],
    "tests": [
      {
        "in": "1\n42\n",
        "out": "max=42 min=42\n"
      },
      {
        "in": "4\n7 7 7 7\n",
        "out": "max=7 min=7\n"
      },
      {
        "in": "6\n0 -3 15 8 -20 4\n",
        "out": "max=15 min=-20\n"
      },
      {
        "in": "2\n100 200\n",
        "out": "max=200 min=100\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z15",
    "lesson": 7,
    "level": 3,
    "title": "3×3 矩阵乘法",
    "desc": "课件《006 第五章-1 数组》二维数组综合\n\n两个 3×3 矩阵相乘：C[i][j] = A 的第 i 行 与 B 的第 j 列 对应元素相乘再求和。\n\n【输入】共 18 个整数：前 9 个是矩阵 A（按行），后 9 个是矩阵 B（按行）\n【输出】乘积矩阵 C，3 行，每行 3 个整数，空格隔开\n\n【提示】三重循环：i 管行、j 管列、k 管累加。",
    "samples": [
      {
        "in": "1 0 0 0 1 0 0 0 1\n1 2 3 4 5 6 7 8 9\n",
        "out": "1 2 3\n4 5 6\n7 8 9\n"
      },
      {
        "in": "1 2 3 4 5 6 7 8 9\n1 0 0 0 1 0 0 0 1\n",
        "out": "1 2 3\n4 5 6\n7 8 9\n"
      }
    ],
    "tests": [
      {
        "in": "1 1 1 1 1 1 1 1 1\n1 1 1 1 1 1 1 1 1\n",
        "out": "3 3 3\n3 3 3\n3 3 3\n"
      },
      {
        "in": "2 0 0 0 3 0 0 0 4\n1 2 3 4 5 6 7 8 9\n",
        "out": "2 4 6\n12 15 18\n28 32 36\n"
      },
      {
        "in": "0 1 0 1 0 0 0 0 1\n9 8 7 6 5 4 3 2 1\n",
        "out": "6 5 4\n9 8 7\n3 2 1\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z20",
    "lesson": 7,
    "level": 3,
    "title": "通信协议解析",
    "desc": "2022-23 秋季 工科实验班《计算机程序设计（上）》上机 A 卷第 4 题\n\n设备间传输的字符串以 \"ZB\" 开头、\"TB\" 结尾，中间是有效信息。要求去头去尾，提取有效信息；如果开头不是 ZB 或结尾不是 TB，就认为无效，输出 ERROR。\n\n【输入】一行字符串（不含空格，长度 1~100）\n【输出】有效信息；不合法时输出 ERROR\n\n示例：ZBhelloZB 不合法；ZBabcTB 输出 abc。\n\n【已给框架】main 已写好，你只需要补 GetValidInfo 函数。",
    "starter": "#include <iostream>\n#include <cstring>\nusing namespace std;\n\n// 信息以 \"ZB\" 开头、\"TB\" 结尾，中间是有效信息。\n// 合法就返回中间部分；不合法返回 \"ERROR\"（用 char 指针返回字符串常量）\nconst char* GetValidInfo(const char *s)\n{\n    // >>> 先用 strlen 求长度，再判断前两个字符是不是 ZB、后两个是不是 TB\n\n}\n\nint main()\n{\n    char buf[200];\n    cin >> buf;\n    cout << GetValidInfo(buf) << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "ZBdataTB\n",
        "out": "data\n"
      },
      {
        "in": "ZB123TB\n",
        "out": "123\n"
      }
    ],
    "tests": [
      {
        "in": "ZBabcdTB\n",
        "out": "abcd\n"
      },
      {
        "in": "abcTB\n",
        "out": "ERROR\n"
      },
      {
        "in": "ZBabc\n",
        "out": "ERROR\n"
      },
      {
        "in": "ZBTB\n",
        "out": "\n"
      },
      {
        "in": "ZBTBextraTB\n",
        "out": "TBextra\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z21",
    "lesson": 7,
    "level": 3,
    "title": "信号上升沿检测",
    "desc": "2022-23 秋季 工科实验班上机 A 卷第 5 题\n\n模式数组固定为 {-1,-1,-1,-1,1,1,1,1}。把每个长度为 8 的子序列与模式数组做\"乘加运算\"：\n  chk = a[0]*p[0] + a[1]*p[1] + … + a[7]*p[7]\nchk 最大的那个子序列就是信号的上升沿。\n\n【输入】3 行，每行 8 个整数，分别是一个子序列（共 24 个整数）\n【输出】先输出 3 个 chk 值（chk1、chk2、chk3），再输出 edge=上升沿子序列的编号（1/2/3；并列时取前面的）\n\n题目自带的例子：子序列1 {1,0,2,3,4,7,5,2} 得 12，子序列2 {1,0,1,1,9,7,8,9} 得 30。",
    "samples": [
      {
        "in": "1 0 2 3 4 7 5 2\n1 0 1 1 9 7 8 9\n0 0 0 0 0 0 0 1\n",
        "out": "chk1=12\nchk2=30\nchk3=1\nedge=2\n"
      },
      {
        "in": "1 1 1 1 1 1 1 1\n2 2 2 2 2 2 2 2\n3 3 3 3 3 3 3 3\n",
        "out": "chk1=0\nchk2=0\nchk3=0\nedge=1\n"
      }
    ],
    "tests": [
      {
        "in": "0 0 0 0 0 0 0 0\n0 0 0 0 0 0 0 0\n0 0 0 0 0 0 0 0\n",
        "out": "chk1=0\nchk2=0\nchk3=0\nedge=1\n"
      },
      {
        "in": "9 9 9 9 0 0 0 0\n1 1 1 1 1 1 1 1\n5 5 5 5 5 5 5 5\n",
        "out": "chk1=-36\nchk2=0\nchk3=0\nedge=2\n"
      },
      {
        "in": "-1 -1 -1 -1 1 1 1 1\n-2 -2 -2 -2 2 2 2 2\n0 0 0 0 1 0 0 0\n",
        "out": "chk1=8\nchk2=16\nchk3=1\nedge=2\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "期末上机真题",
    "id": "z24",
    "lesson": 7,
    "level": 3,
    "title": "字母频次统计与删除",
    "desc": "2020-21 秋季《计算机科学基础 I》上机 B 卷第 2~4 问\n\n统计字符串里每个字母出现的次数（不区分大小写，A 和 a 算同一个字母），找出出现次数最多的字母；如果有多个并列，取字母表里靠前的。然后把这个字母（大写和小写）全部删掉。\n\n【输入】一行字符串（只有字母，不含空格，长度 1~60）\n【输出】\n第一行 max=出现最多的字母 count=出现次数\n第二行 after=删除该字母后的字符串\n\n示例：aabbCCd → max=C count=2，after=d（a、A、c、C 都被删掉了）。",
    "samples": [
      {
        "in": "aabbCCd\n",
        "out": "max=A count=2\nafter=bbCCd\n"
      },
      {
        "in": "aAbBc\n",
        "out": "max=A count=2\nafter=bBc\n"
      }
    ],
    "tests": [
      {
        "in": "abc\n",
        "out": "max=A count=1\nafter=bc\n"
      },
      {
        "in": "zzz\n",
        "out": "max=Z count=3\nafter=\n"
      },
      {
        "in": "aabbcc\n",
        "out": "max=A count=2\nafter=bbcc\n"
      },
      {
        "in": "XyXyXy\n",
        "out": "max=X count=3\nafter=yyy\n"
      }
    ]
  },
  {
    "id": "s21",
    "lesson": 8,
    "level": 3,
    "title": "最大奇数与最大偶数",
    "desc": "读入 10 个整数，输出其中最大的奇数和最大的偶数，用空格隔开。如果数列里没有奇数，奇数位置输出 none；没有偶数同样输出 none。",
    "samples": [
      {
        "in": "12 13 21 34 32 41 24 12 11 7\n",
        "out": "41 34\n"
      }
    ],
    "tests": [
      {
        "in": "2 4 6 8 10 12 14 16 18 20\n",
        "out": "none 20\n"
      },
      {
        "in": "1 3 5 7 9 11 13 15 17 19\n",
        "out": "19 none\n"
      }
    ]
  },
  {
    "id": "s22",
    "lesson": 8,
    "level": 3,
    "title": "峰值个数",
    "desc": "读入 n 和 n 个整数。若 a[i-1] < a[i] 且 a[i] > a[i+1]（正峰值），或 a[i-1] > a[i] 且 a[i] < a[i+1]（负峰值），a[i] 就是一个峰值，1 ≤ i ≤ n−1，首尾两个数不算。输出峰值的个数。",
    "samples": [
      {
        "in": "9\n12 13 21 34 32 41 24 12 11\n",
        "out": "3\n"
      }
    ],
    "tests": [
      {
        "in": "9\n11 12 13 14 15 16 17 18 19\n",
        "out": "0\n"
      },
      {
        "in": "7\n5 1 9 2 8 0 4\n",
        "out": "5\n"
      }
    ]
  },
  {
    "id": "s23",
    "lesson": 8,
    "level": 3,
    "title": "尊老排序",
    "desc": "第一行读入 10 个病患的年龄，第二行读入一个年龄界限 age。达到或超过 age 的人排在前面，按年龄从大到小；小于 age 的人按原来的挂号顺序排在后面。输出排序后的 10 个年龄，用空格隔开。",
    "samples": [
      {
        "in": "74 99 25 72 19 46 49 57 23 31\n50\n",
        "out": "99 74 72 57 25 19 46 49 23 31\n"
      }
    ],
    "tests": [
      {
        "in": "10 20 30 40 50 60 70 80 90 100\n100\n",
        "out": "100 10 20 30 40 50 60 70 80 90\n"
      },
      {
        "in": "5 5 5 5 5 5 5 5 5 5\n50\n",
        "out": "5 5 5 5 5 5 5 5 5 5\n"
      }
    ]
  },
  {
    "group": "zt",
    "lessonText": "课件例题",
    "id": "z12",
    "lesson": 8,
    "level": 3,
    "title": "二分查找",
    "desc": "课件《006 第五章-1 数组》查找算法\n\n在一列已经按升序排好的整数中查找 x 的位置，用二分查找（折半查找）。\n\n【输入】\n第一行一个整数 n（1 ≤ n ≤ 100）\n第二行 n 个升序排列的整数\n第三行要查找的整数 x\n【输出】如果找到，输出它从左数第几个（从 1 开始）；找不到输出 not found\n\n【提示】用 low、high、mid 三个变量，每次比较中间元素，把范围折半。",
    "samples": [
      {
        "in": "5\n1 3 5 7 9\n5\n",
        "out": "3\n"
      },
      {
        "in": "5\n1 3 5 7 9\n4\n",
        "out": "not found\n"
      }
    ],
    "tests": [
      {
        "in": "1\n8\n8\n",
        "out": "1\n"
      },
      {
        "in": "6\n2 4 6 8 10 12\n12\n",
        "out": "6\n"
      },
      {
        "in": "6\n2 4 6 8 10 12\n2\n",
        "out": "1\n"
      },
      {
        "in": "7\n10 20 30 40 50 60 70\n35\n",
        "out": "not found\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f01",
    "level": 2,
    "title": "硬币支付方案",
    "desc": "2022-23 秋季 工科实验班 上机 A 卷第 1 题\n\n用 1 元、2 元、5 元三种硬币支付 n 元，币值顺序不计（1+2 和 2+1 算同一种方案）。\n\n【输入】一行一个整数 n（1 ≤ n ≤ 100）\n【输出】一行：ways=方案总数 min=最少需要的硬币枚数\n\n【提示】三重穷举会慢，可以两重循环枚举 5 元和 2 元的个数，1 元的个数就唯一确定了；最少硬币数就是尽量先用 5 元、再用 2 元、最后 1 元。",
    "samples": [
      {
        "in": "10\n",
        "out": "ways=10 min=2\n"
      },
      {
        "in": "23\n",
        "out": "ways=36 min=6\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "ways=1 min=1\n"
      },
      {
        "in": "5\n",
        "out": "ways=4 min=1\n"
      },
      {
        "in": "50\n",
        "out": "ways=146 min=10\n"
      },
      {
        "in": "100\n",
        "out": "ways=541 min=20\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f03",
    "level": 3,
    "title": "数字拆分与重组最大数",
    "desc": "2023-24 秋季《计算思维与程序实践 I》上机 A 卷第 2 题\n\n输入一个正整数，统计其中 0~9 每个数字出现的次数，再把出现过的数字从大到小拼成一个\"没有重复数字的最大数\"。\n\n【输入】一行一个正整数 n（1 ≤ n ≤ 2147483647）\n【输出】\n第一行 freq=0~9 各数字出现次数（10 个数，空格隔开）\n第二行 max=重组后的最大数\n\n原卷例子：63328302 → 频度 {1,0,2,3,0,0,1,0,1,0}，最大数 86320。\n\n【提示】用 num % 10 取末位、num / 10 去掉末位，循环到 num 为 0；频度数组长度 10。",
    "samples": [
      {
        "in": "63328302\n",
        "out": "freq=1 0 2 3 0 0 1 0 1 0\nmax=86320\n"
      },
      {
        "in": "12345\n",
        "out": "freq=0 1 1 1 1 1 0 0 0 0\nmax=54321\n"
      }
    ],
    "tests": [
      {
        "in": "7\n",
        "out": "freq=0 0 0 0 0 0 0 1 0 0\nmax=7\n"
      },
      {
        "in": "100000\n",
        "out": "freq=5 1 0 0 0 0 0 0 0 0\nmax=10\n"
      },
      {
        "in": "987654321\n",
        "out": "freq=0 1 1 1 1 1 1 1 1 1\nmax=987654321\n"
      },
      {
        "in": "111\n",
        "out": "freq=0 3 0 0 0 0 0 0 0 0\nmax=1\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f04",
    "level": 3,
    "title": "两个有序数组合并（归并）",
    "desc": "2023-24 秋季《计算思维与程序实践 I》上机 A 卷第 3 题（25 分）\n\n归并排序的核心步骤：把两个已经按升序排好的数组，合并成一个仍然升序的数组。\n\n【输入】\n第一行两个整数 n、m（1 ≤ n,m ≤ 100）\n第二行 n 个升序整数\n第三行 m 个升序整数\n【输出】一行，合并后的 n+m 个升序整数\n\n【已给框架】main 已写好（负责读入、调用、输出），你只需要补 mergeArray：用 i、j、k 三个下标边走边比，一个数组走完后把另一个剩下的全部搬到末尾。\n\n原卷要求用 new 动态申请返回数组，手机离线运行器不支持动态内存，这里改成传入结果数组 c，算法完全一样。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 把两个升序数组 a（长 n）、b（长 m）合并到 c（长 n+m），结果仍升序\nvoid mergeArray(int a[], int n, int b[], int m, int c[])\n{\n    // >>> 用 i、j、k 三个下标：比较 a[i] 与 b[j]，小的放进 c；一个数组放完后把另一个剩下的全部搬过去\n\n}\n\nint main()\n{\n    int n, m, a[100], b[100], c[200];\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < m; i++) cin >> b[i];\n    mergeArray(a, n, b, m, c);\n    for (int i = 0; i < n + m; i++)\n    {\n        if (i) cout << ' ';\n        cout << c[i];\n    }\n    cout << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "3 3\n1 3 5\n2 4 6\n",
        "out": "1 2 3 4 5 6\n"
      },
      {
        "in": "4 2\n-3 -1 2 7\n0 5\n",
        "out": "-3 -1 0 2 5 7\n"
      }
    ],
    "tests": [
      {
        "in": "1 1\n1\n2\n",
        "out": "1 2\n"
      },
      {
        "in": "5 0\n1 2 3 4 5\n\n",
        "out": "1 2 3 4 5\n"
      },
      {
        "in": "3 4\n10 20 30\n5 15 25 35\n",
        "out": "5 10 15 20 25 30 35\n"
      },
      {
        "in": "2 2\n7 9\n1 7\n",
        "out": "1 7 7 9\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f02",
    "level": 4,
    "title": "分数数列累加（最简分数）",
    "desc": "2023-24 秋季《计算思维与程序实践 I》上机 A 卷第 1 题（22 分）\n\n数列：f(1) = f(2) = 1；当 n ≥ 3 时 f(n) = 1 / ((n−2)(n−1)n)。\n求 S(n) = f(1) + f(2) + … + f(n)，结果写成最简分数。\n\n【输入】一行一个整数 n（1 ≤ n ≤ 20）\n【输出】一行，格式 分子/分母（已约分）\n\n【已给框架】结构体 Fraction、gcd、add 已写好，你只需要补 reduce（约分）函数：分子分母同时除以它们的最大公约数。\n\n【原卷问答题】每加一次就约分，还是全部加完再约分？——每加一次就约分更好：分母不会迅速膨胀到溢出（long long 也扛不住），而且后面的运算数字更小、更快。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 分数结构体\nstruct Fraction\n{\n    long long num;   // 分子\n    long long den;   // 分母\n};\n\nlong long gcd(long long a, long long b)\n{\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\n// 把分数约分（分子分母同除以最大公约数）\nFraction reduce(Fraction f)\n{\n\n}\n\n// 两个分数相加\nFraction add(Fraction x, Fraction y)\n{\n    Fraction r;\n    r.num = x.num * y.den + y.num * x.den;\n    r.den = x.den * y.den;\n    return reduce(r);\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    Fraction sum;\n    sum.num = 0;\n    sum.den = 1;\n    for (int i = 1; i <= n; i++)\n    {\n        Fraction t;\n        if (i <= 2) { t.num = 1; t.den = 1; }\n        else { t.num = 1; t.den = (long long)(i - 2) * (i - 1) * i; }\n        sum = add(sum, t);\n    }\n    cout << sum.num << \"/\" << sum.den << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "5\n",
        "out": "89/40\n"
      },
      {
        "in": "10\n",
        "out": "101/45\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "13/6\n"
      },
      {
        "in": "20\n",
        "out": "1709/760\n"
      },
      {
        "in": "6\n",
        "out": "67/30\n"
      },
      {
        "in": "15\n",
        "out": "236/105\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f05",
    "level": 4,
    "title": "最大池化（二维数组）",
    "desc": "2023-24 秋季《计算思维与程序实践 I》上机 A 卷第 4 题（25 分）\n\n深度神经网络池化层：在特征矩阵上用 3×3 窗口滑动，步长也是 3，每个窗口取最大值作为输出。原始矩阵 M×9，池化后 (M/3)×3。\n\n【输入】\n第一行 M（M 是 3 的倍数，3 ≤ M ≤ 18）\n后面 M 行，每行 9 个整数\n【输出】池化后的 (M/3) 行，每行 3 个整数\n\n【已给框架】main 已写好，你只需要补 maxpooling：外层两重循环走池化结果的行列，内层两重循环在对应 3×3 窗口里找最大值（不许调用系统查找函数）。\n\n原卷要求用 rand 随机生成矩阵，随机结果无法判题，这里改为从输入读入矩阵，算法完全一样。",
    "starter": "#include <iostream>\nusing namespace std;\n\nconst int N = 9;   // 特征矩阵固定 9 列\n\n// 3×3 窗口、步长 3 的最大池化：poolmat 的第 i 行第 j 列 = 对应 3×3 区域的最大值\nvoid maxpooling(int mat[][N], int poolmat[][N])\n{\n    // >>> 外层两重循环走池化后的行列，内层两重循环在 3×3 窗口里找最大值（不要用系统查找函数）\n\n}\n\nint main()\n{\n    int M;\n    cin >> M;\n    int feature[20][N], plfeature[20][N];\n    for (int i = 0; i < M; i++)\n        for (int j = 0; j < N; j++)\n            cin >> feature[i][j];\n    maxpooling(feature, plfeature);\n    int rows = M / 3, cols = N / 3;\n    for (int i = 0; i < rows; i++)\n    {\n        for (int j = 0; j < cols; j++)\n        {\n            if (j) cout << ' ';\n            cout << plfeature[i][j];\n        }\n        cout << '\\n';\n    }\n    return 0;\n}",
    "samples": [
      {
        "in": "6\n1 7 4 7 14 2 9 4 9\n3 5 8 9 2 10 0 2 1\n7 8 2 1 6 8 5 7 3\n5 7 1 4 7 6 4 7 6\n1 2 5 2 5 3 6 2 1\n3 11 4 15 1 5 2 3 7\n",
        "out": "8 14 9\n11 15 7\n"
      },
      {
        "in": "6\n5 5 5 1 1 1 9 9 9\n2 2 2 3 3 3 4 4 4\n8 1 6 7 2 4 0 3 5\n9 9 9 8 8 8 7 7 7\n1 0 0 0 1 0 0 0 1\n2 3 4 5 6 7 8 9 1\n",
        "out": "8 7 9\n9 8 9\n"
      }
    ],
    "tests": [
      {
        "in": "1\n1 2 3 4 5 6 7 8 9\n",
        "out": ""
      },
      {
        "in": "3\n9 8 7 6 5 4 3 2 1\n1 1 1 1 1 1 1 1 1\n-5 -4 -3 -2 -1 0 1 2 3\n",
        "out": "9 6 3\n"
      },
      {
        "in": "3\n0 0 0 0 0 0 0 0 0\n0 0 0 0 0 0 0 0 0\n0 0 0 0 0 0 0 0 0\n",
        "out": "0 0 0\n"
      }
    ]
  },
  {
    "group": "exam",
    "lesson": 9,
    "lessonText": "机试真题",
    "id": "f06",
    "level": 4,
    "title": "梯形法求定积分",
    "desc": "2022-23 秋季 工科实验班 上机 A 卷第 2 题\n\n计算 f(x) = (1+x)² / (1+x²) 在 [-π/2, π/2] 上的定积分：\n  (1) 解析法：先化简，∫ 2x/(1+x²) dx = ln(1+x²)，两端相减正好抵消，结果是 π；\n  (2) 数值法：梯形公式，把区间等分 n 份，每份用一个梯形近似，n 不断加倍直到两次结果相差小于 1e-7。\n\n【输入】无（直接运行）\n【输出】两行：exact=解析值 trap=梯形法值，都保留 6 位小数\n\n【提示】π 用 3.14159265358979323846；梯形公式：h × [ (f(a)+f(b))/2 + f(a+h) + … + f(b-h) ]。",
    "samples": [
      {
        "in": "",
        "out": "exact=3.141593\ntrap=3.141593\n"
      },
      {
        "in": "\n",
        "out": "exact=3.141593\ntrap=3.141593\n"
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "exact=3.141593\ntrap=3.141593\n"
      },
      {
        "in": "\n",
        "out": "exact=3.141593\ntrap=3.141593\n"
      },
      {
        "in": "",
        "out": "exact=3.141593\ntrap=3.141593\n"
      },
      {
        "in": "\n",
        "out": "exact=3.141593\ntrap=3.141593\n"
      }
    ]
  },
  {
    "id": "e01",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": "提高",
    "title": "极角探秘（四象限反正切）",
    "desc": "试卷 25-26-1 期末 A 卷 题1（10分）。框架已给好 EPSILON 和函数外壳，你补 arctanInner（泰勒级数求反正切）和 fullArctan（四象限判断，y=0,x<0 返回 PI，(0,0) 返回 0.0）。\n【运行方式】本题通过测试主程序判题：输入第一行为测试组数 n，之后 n 行每行 \"t a b\"（t=0 测 arctanInner(a)，a 在 [0,1]；t=1 测 fullArctan(a,b)，a 是 y、b 是 x）。每组计算值与标准 atan2 误差不超过 EPSILON 时主程序输出一行 OK，否则输出 NG。所有测试组输出全为 OK 即过关。\n【要求】fullArctan 内部不准直接调用 atan 或 atan2，要用 arctanInner 手算。\n\n【学院官方框架】本题的原始代码是 `61A01.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 精度阈值（本机离线版取 1e-4，保证 x 接近 1 时级数也能快速算完）\nconst double EPSILON = 1e-4;\n\n// 泰勒公式：arctan(x) = x - x^3/3 + x^5/5 - x^7/7 + ...\n// 累加规则：当前计算项（通项）的绝对值 <= fabs(x)*EPSILON 时停止（不含这一项）。\ndouble arctanInner(double x)\n{\n    if (x < 0 || x > 1) return 0.0;\n    double ans = 0.0;\n    // >>> 在这里写 arctanInner：计算 [0,1] 上的泰勒级数，结果存进 ans\n/*@FILL:inner*/\n    return ans;\n}\n\ndouble fullArctan(double y, double x)\n{\n    // >>> 在这里写 fullArctan：返回四象限反正切，角度范围 (-PI, PI]，不准直接调 atan/atan2\n    // 提示：|y|>|x| 时用 PI/2 - arctanInner(|x|/|y|)，x<0 时用 PI - ... 对称翻折；y 和 x 都为 0 返回 0.0\n/*@FILL:full*/\n    return 0.0;\n}\n\n// ---------- 以下是测试主程序（不用改） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        int mode;\n        double a, b;\n        cin >> mode >> a >> b;\n        double got, want;\n        if (mode == 0) {\n            got = arctanInner(a);\n            want = atan2(a, 1.0);\n        } else {\n            got = fullArctan(a, b);\n            want = atan2(a, b);\n        }\n        if (fabs(got - want) <= EPSILON + 1e-9) cout << \"OK\" << endl;\n        else cout << \"NG\" << endl;\n    }\n    return 0;\n}\n",
    "samples": [
      {
        "in": "4\n0 1 0\n1 1 1\n1 3 4\n1 0 5\n",
        "out": "OK\nOK\nOK\nOK"
      },
      {
        "in": "5\n0 0.5 0\n1 -2 3\n1 -3 -4\n1 0 -2\n1 0 0\n",
        "out": "OK\nOK\nOK\nOK\nOK"
      }
    ],
    "tests": [
      {
        "in": "10\n0 1 0\n0 0.25 0\n0 0 0\n1 10 10\n1 10 -3\n1 -7 4\n1 -8 -2\n1 0 0\n1 0 7\n1 0 -7\n",
        "out": "OK\nOK\nOK\nOK\nOK\nOK\nOK\nOK\nOK\nOK"
      },
      {
        "in": "8\n0 0.9 0\n1 0.001 1\n1 -0.001 1\n1 100 -0.5\n1 -100 -0.5\n1 5 -5\n1 -5 -5\n0 0.75 0\n",
        "out": "OK\nOK\nOK\nOK\nOK\nOK\nOK\nOK"
      }
    ]
  },
  {
    "id": "e02",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": "中等",
    "title": "调度能手（打印任务排序）",
    "desc": "第9次上机第4项 / 期末真题第2题（10分）。框架已定义好 struct PrintTask（name[8]、priority、duration）以及测试和 4 台机器调度模拟 main，你补 void sortTasks(PrintTask arr[], int n)。\n【排序规则】第一关键字 priority 降序（优先级高的在前）；本关第二关键字统一规定为 duration 升序（时间短的在前，便于判分）。\n【输出】前 n 行打印排好序的每个任务 \"name priority duration\"，最后一行输出 4 台机器模拟结果 \"T <全部完工时刻> <各任务完成时刻之和>\"（模拟规则已在框架里实现）。\n\n【学院官方框架】本题的原始代码是 `61A02.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\nusing namespace std;\n\nstruct PrintTask {\n    char name[8];\n    int priority;\n    int duration;\n};\n\nvoid copyStr(char dst[], const char src[])\n{\n    int i = 0;\n    while (src[i] != 0 && i < 7) { dst[i] = src[i]; i++; }\n    dst[i] = 0;\n}\n\n// 按优先级降序排序；同优先级本关约定按 duration 升序（打印时间短的在前）\nvoid sortTasks(PrintTask arr[], int n)\n{\n    // >>> 在这里写排序（可用冒泡/选择排序，借助 PrintTask 临时变量交换）\n/*@FILL:sort*/\n}\n\n// ---------- 以下是测试与 4 台机器调度模拟（不用改） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    PrintTask tasks[64];\n    for (int i = 0; i < n; i++) {\n        char tmp[8];\n        cin >> tmp >> tasks[i].priority >> tasks[i].duration;\n        copyStr(tasks[i].name, tmp);\n    }\n    sortTasks(tasks, n);\n    for (int i = 0; i < n; i++) {\n        cout << tasks[i].name << \" \" << tasks[i].priority << \" \" << tasks[i].duration << endl;\n    }\n    int finish[4] = {0, 0, 0, 0};\n    int sumC = 0;\n    for (int i = 0; i < n; i++) {\n        int k = 0;\n        for (int j = 1; j < 4; j++) if (finish[j] < finish[k]) k = j;\n        finish[k] += tasks[i].duration;\n        sumC += finish[k];\n    }\n    int mx = finish[0];\n    for (int j = 1; j < 4; j++) if (finish[j] > mx) mx = finish[j];\n    cout << \"T \" << mx << \" \" << sumC << endl;\n    return 0;\n}\n",
    "samples": [
      {
        "in": "5\npA 3 100\npB 5 200\npC 5 50\npD 3 20\npE 1 40\n",
        "out": "pC 5 50\npB 5 200\npD 3 20\npA 3 100\npE 1 40\nT 200 430"
      },
      {
        "in": "8\njob1 2 90\njob2 9 30\njob3 9 10\njob4 4 60\njob5 4 50\njob6 4 70\njob7 1 10\njob8 2 80\n",
        "out": "job3 9 10\njob2 9 30\njob5 4 50\njob4 4 60\njob6 4 70\njob8 2 80\njob1 2 90\njob7 1 10\nT 140 550"
      }
    ],
    "tests": [
      {
        "in": "10\nt01 5 300\nt02 5 100\nt03 2 150\nt04 8 60\nt05 8 40\nt06 1 90\nt07 5 200\nt08 2 30\nt09 8 120\nt10 3 70\n",
        "out": "t05 8 40\nt04 8 60\nt09 8 120\nt02 5 100\nt07 5 200\nt01 5 300\nt10 3 70\nt08 2 30\nt03 2 150\nt06 1 90\nT 360 1800"
      },
      {
        "in": "12\na 1 60\nb 3 120\nc 3 40\nd 7 200\ne 7 50\nf 7 100\ng 9 80\nh 2 90\ni 2 10\nj 4 30\nk 4 20\nl 6 55\n",
        "out": "g 9 80\ne 7 50\nf 7 100\nd 7 200\nl 6 55\nk 4 20\nj 4 30\nc 3 40\nb 3 120\ni 2 10\nh 2 90\na 1 60\nT 230 1700"
      }
    ]
  },
  {
    "id": "e03",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": "中等",
    "title": "工业数据协议解析",
    "desc": "第9次上机第5项 / 期末真题第3题（20分）。框架已定义 struct MachineData（rpm、temp、err[4]、time10、state）和测试 main，你补 bool tryParseData(const char *raw, MachineData &data)。\n【判题输入】第一行 n，之后每行一个数据包文本（测试程序自动在末尾补 \\n 传给你的函数）。合法时输出 \"rpm(2位小数) temp(1位小数) err time10 state\"，非法输出 ERR。\n【合法标准（必须全部满足）】\n1. 含末尾 \\n 共 25 个字符，下标 6、11、15、22 必须是逗号。\n2. 转速下标 0~5 共 6 位全数字：前 4 位整数、后 2 位小数（\"185031\"->1850.31）。\n3. 温度下标 7~10 共 4 位全数字：前 3 位整数、后 1 位小数（\"0655\"->65.5）。\n4. 错误码下标 12~14：只能是 \"---\" 或 3 个大写字母（如 VOT、TMP）。\n5. 时间戳下标 16~21：6 位十六进制（0-9、A-F、a-f 均可），转十进制存入 time10。\n6. 状态下标 23：只能是 'R' 或 'S'。全部通过才写 data 并返回 true。\n\n【学院官方框架】本题的原始代码是 `61A03.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nstruct MachineData {\n    double rpm;      // 转速（转/分钟）\n    double temp;     // 温度\n    char err[4];     // 错误码（3 个字符 + 结束符）\n    int time10;      // 时间戳对应的 0.1 秒数值（如 15065 表示 1506.5 秒）\n    char state;      // 'R' 运行 / 'S' 停机\n};\n\n// raw 是以 '\\n' 结尾的字符串。合法返回 true 并写入 data；非法返回 false（不要提前写 data）\nbool tryParseData(const char *raw, MachineData &data)\n{\n    // >>> 在这里写报文解析与校验\n/*@FILL:parse*/\n    return false;\n}\n\n// ---------- 以下是测试主程序（不用改；自动给每行输入补上 '\\n'） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        char buf[128], raw[132];\n        cin >> buf;\n        int k = 0;\n        while (buf[k] != 0 && k < 120) { raw[k] = buf[k]; k++; }\n        raw[k] = '\\n';\n        raw[k + 1] = 0;\n        MachineData d;\n        bool ok = tryParseData(raw, d);\n        if (!ok) {\n            cout << \"ERR\" << endl;\n        } else {\n            cout << fixed << setprecision(2) << d.rpm << \" \" << setprecision(1) << d.temp << \" \"\n                 << d.err << \" \" << d.time10 << \" \" << d.state << endl;\n        }\n    }\n    return 0;\n}\n",
    "samples": [
      {
        "in": "5\n185031,0655,---,003AD9,R\n185020,0655,---,003AD9,R\n\n123031,0655,TMP,0000FF,S\n003000,0000,---,000000,R\n",
        "out": "1850.31 65.5 --- 15065 R\n1850.20 65.5 --- 15065 R\n1230.31 65.5 TMP 255 S\n30.00 0.0 --- 0 R\nERR"
      },
      {
        "in": "5\n000001,0001,VOT,000001,S\n999999,9999,ABC,FFFFFF,R\n000000,0000,---,000000,R\n185031,0655,---,0000ff,s\n185031,0655,vot,000001,R\n",
        "out": "0.01 0.1 VOT 1 S\n9999.99 999.9 ABC 16777215 R\n0.00 0.0 --- 0 R\nERR\nERR"
      }
    ],
    "tests": [
      {
        "in": "10\n185031,0655,---,003AD9,R\n185031,0655,-A-,003AD9,R\n185031,0655,---,003AD9,\n185031,0655,---,003AD9,Rextra\n185031,065A,---,003AD9,R\n185031,655,---,003AD9,R\n185031,0655,---,003AZ9,R\n185031,0655,12,003AD9,R\n185031;0655,---,003AD9,R\n185031,0655,---,003AD9,R\n",
        "out": "1850.31 65.5 --- 15065 R\nERR\nERR\nERR\nERR\nERR\nERR\nERR\nERR\n1850.31 65.5 --- 15065 R"
      },
      {
        "in": "10\n185031,0655,---,003AD9,S\n185032,0655,XYZ,0000A1,r\n185033,0655,xyz,0000A1,R\n185034,0655,---,00000g,R\n185035,0655,---,0000FF,R\n185036,0655,A-1,0000FF,R\n185037,0655,---,1234567,R\n185038,0655,---,12345,R\n185039,0655,QWE,0000C8,R\n185040,0655,---,0000FF,RS\n",
        "out": "1850.31 65.5 --- 15065 S\nERR\nERR\nERR\n1850.35 65.5 --- 255 R\nERR\nERR\nERR\n1850.39 65.5 QWE 200 R\nERR"
      }
    ]
  },
  {
    "id": "e04",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": 5,
    "title": "物流专家（通配符匹配）",
    "desc": "第9次上机第6项 / 期末真题第4题（20分）。框架已给好 bool equal(...) 和 bool match(...) 原型与测试 main，两个函数都要你自己补。\n【规则】'*' 表示匹配 0 个或多个任意字符（测试只考 * 在首尾的模式，但通用写法都能过）；equal(str1, str2, compareLength) 比较两串开头最多 compareLength 个字符是否全等。\n【判题输入】第一行 n，之后 n 行：\n\"M 字符串 模式\" -> 调 match，输出 YES 或 NO；\n\"E 串1 串2 长度\" -> 调 equal，输出 YES 或 NO。\n字符串本身不含空格；输入里的 # 表示空字符串 \"\"（测试程序会转换成空串再传给你）。\n【离线运行器注意】测试不会传 NULL 空指针，所以请勿写 NULL 或 !指针 判空（离线解释器不支持这种写法）；考场在电脑上交卷时再补上 if (str==NULL || pattern==NULL) return false;。\n\n【学院官方框架】本题的原始代码是 `61A04.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 比较 str1、str2 开始处最多 compareLength 个字符是否全等\nbool equal(const char *str1, const char *str2, int compareLength)\n{\n    // >>> 在这里写 equal（遇到 '\\0' 要及时返回，别越界）\n/*@FILL:equal*/\n    return false;\n}\n\n// 通配符匹配：'*' 匹配 0 个或多个任意字符（本关输入不含 NULL 指针，请勿写 NULL 判空）\nbool match(const char *str, const char *pattern)\n{\n    // >>> 在这里写 match（可用递归，调用上面的 equal）\n/*@FILL:match*/\n    return false;\n}\n\n// ---------- 以下是测试主程序（不用改；'#' 代表空字符串） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        char kind, a[128], b[128];\n        int len = 0;\n        cin >> kind >> a;\n        if (kind == 'E') cin >> b >> len;\n        else cin >> b;\n        char *sa = a;\n        char *sb = b;\n        char emptyA[8];\n        char emptyB[8];\n        emptyA[0] = 0;\n        emptyB[0] = 0;\n        if (a[0] == '#' && a[1] == 0) { emptyA[0] = 0; sa = emptyA; }\n        if (b[0] == '#' && b[1] == 0) { emptyB[0] = 0; sb = emptyB; }\n        bool ok = false;\n        if (kind == 'E') ok = equal(sa, sb, len);\n        else ok = match(sa, sb);\n        if (ok) cout << \"YES\" << endl;\n        else cout << \"NO\" << endl;\n    }\n    return 0;\n}\n",
    "samples": [
      {
        "in": "8\nM apple apple\nM apple_pie apple*\nM pineapple! *apple*\nM banana *apple*\nE abcdef abc 3\nE abcdef abc 4\nM # *\nM # #\n",
        "out": "YES\nYES\nYES\nNO\nYES\nNO\nYES\nYES"
      },
      {
        "in": "10\nM abc *\nM abc #\nM # abc\nE abc abc 10\nE abc abd 2\nE abc abd 3\nM *apple* *apple*\nM **apple** *apple*\nE # # 5\nE # a 1\n",
        "out": "YES\nNO\nNO\nYES\nYES\nNO\nYES\nYES\nYES\nNO"
      }
    ],
    "tests": [
      {
        "in": "12\nM apple_pie pie\nM apple_pie *pie\nM apple_pie *apple_pie*\nM applesauce *apple*\nM pineapple *pin*\nM pin *pin*\nM pine *apple*\nM a *a*a*\nE hello hello 5\nE hello help 4\nE hello hello 0\nE a b 1\n",
        "out": "NO\nYES\nYES\nYES\nYES\nYES\nNO\nNO\nYES\nNO\nYES\nNO"
      },
      {
        "in": "10\nM * ***\nM *** *\nE abcd abcde 4\nE abcde abcd 5\nE abcd abcd 4\nM xy *x*y*\nM xyz *x*y*z*\nM xzy *x*y*z*\nM # #\nM a**b a*b\n",
        "out": "YES\nYES\nYES\nNO\nYES\nYES\nYES\nNO\nYES\nYES"
      }
    ]
  },
  {
    "id": "e05",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": 5,
    "title": "硬币分类器（两类聚类）",
    "desc": "期末真题第5题（20分）。框架给了边界常量（MASS_MIN=2.0、MASS_MAX=8.0、DIAM_MIN=1.8、DIAM_MAX=3.0）和 100 个模拟硬币检验程序，你补 void coinClustering(double masses[], double diams[], int labels[], int n, double centers[])。\n【重要更正】试卷中心更新公式把「当前硬币直径」误印成了「当前中心直径」（照抄中心永远不动）。本关按正确公式：新中心 = (旧中心×类别已有数量 + 当前硬币数值)/(类别已有数量+1)，质量同理；更新后数量+1。\n【本关统一约定】距离平方=(质量差)^2+(直径差)^2（相等归类别 1）；超界硬币 labels[i]=-1 且不计数；初始中心：类别 1 取合理硬币中质量最小者、类别 2 取质量最大者（本关 5 角比 1 元轻，所以类别 1 对应 5 角、类别 2 对应 1 元）；每轮沿用上一轮中心迭代，labels 不变时停止。\n【输出要求】labels：5角标 1、1元标 2、杂物标 -1；centers[0..1] 写类别 1 最终(质量,直径)，centers[2..3] 写类别 2 的。\n【判题】输入一行种子整数，程序生成打乱并混有杂物的 100 个硬币后调你的函数，全部检查通过输出 PASS。\n\n【学院官方框架】本题的原始代码是 `61A05.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 安全性检查边界（对应试卷中“代码中已经对边界进行了定义”）：超出闭区间即判为不合理杂物\nconst double MASS_MIN = 2.0;\nconst double MASS_MAX = 8.0;\nconst double DIAM_MIN = 1.8;\nconst double DIAM_MAX = 3.0;\n\n// 参数：masses/diams 为质量(克)和直径(厘米)，labels 为输出标签，centers 为输出中心：\n//   centers[0],centers[1] = 类别1最终中心的(质量,直径)；centers[2],centers[3] = 类别2的\n// 规则（本关约定，便于统一判分）：\n// 1. 初始中心：类别 1 取合理硬币中质量最小者，类别 2 取合理硬币中质量最大者（初始数量记 0）。\n// 2. 每一轮顺序遍历所有硬币：不合理 -> labels[i] = -1 并直接处理下一个；\n//    合理 -> 距离平方=(质量差)^2+(直径差)^2，距离小者归入该类（相等归类别 1）；\n//    归入后实时更新中心并令该类数量+1。\n// 3. 下一轮沿用本轮算出的新中心继续迭代；若一轮结束后 labels 与上一轮完全一样（或满 50 轮），停止，\n//    最后把最终中心写进 centers。\n// 正确更新公式：新中心 = (旧中心 * 类别已有数量 + 当前硬币对应数值) / (类别已有数量 + 1)\nvoid coinClustering(double masses[], double diams[], int labels[], int n, double centers[])\n{\n    // >>> 在这里写聚类主体\n/*@FILL:coin*/\n}\n\n// ---------- 以下是模拟数据生成与检验（不用改） ----------\nint main()\n{\n    int seed;\n    cin >> seed;\n    unsigned long state = (unsigned long)seed * 1103515245UL + 12345UL;\n    const int N = 100;\n    double masses[N], diams[N], realKind[N];\n    int labels[N];\n    double centers[4];\n    for (int i = 0; i < N; i++) labels[i] = 0;\n    // 前 40 个模拟 5 角（约 3.80g / 2.05cm），41~90 为 1 元（约 6.10g / 2.50cm），91~100 为杂物\n    for (int i = 0; i < N; i++) {\n        state = state * 1664525UL + 1013904223UL;\n        double r1 = ((state >> 16) % 1000) / 1000.0 - 0.5; // -0.5~0.5\n        state = state * 1664525UL + 1013904223UL;\n        double r2 = ((state >> 16) % 1000) / 1000.0 - 0.5;\n        if (i < 40) { masses[i] = 3.80 + r1 * 0.14; diams[i] = 2.05 + r2 * 0.04; realKind[i] = 1; }\n        else if (i < 90) { masses[i] = 6.10 + r1 * 0.16; diams[i] = 2.50 + r2 * 0.05; realKind[i] = 2; }\n        else {\n            masses[i] = (i % 2 == 0) ? 0.4 + i * 0.02 : 11.5 + r1; // 明显超出质量边界\n            diams[i] = (i % 2 == 0) ? 1.0 : 3.6;                 // 直径也超界\n            realKind[i] = 0;\n        }\n    }\n    // 确定性打乱顺序\n    for (int i = N - 1; i > 0; i--) {\n        state = state * 1664525UL + 1013904223UL;\n        int j = (int)((state >> 16) % (i + 1));\n        double tm = masses[i]; masses[i] = masses[j]; masses[j] = tm;\n        double td = diams[i]; diams[i] = diams[j]; diams[j] = td;\n        double tr = realKind[i]; realKind[i] = realKind[j]; realKind[j] = tr;\n    }\n\n    coinClustering(masses, diams, labels, N, centers);\n\n    // 理想中心（5角 / 1元 的真实均值）\n    double m5sum = 0, d5sum = 0, m1sum = 0, d1sum = 0;\n    for (int i = 0; i < N; i++) {\n        if (realKind[i] == 1) { m5sum += masses[i]; d5sum += diams[i]; }\n        else if (realKind[i] == 2) { m1sum += masses[i]; d1sum += diams[i]; }\n    }\n    m5sum /= 40; d5sum /= 40; m1sum /= 50; d1sum /= 50;\n\n    for (int i = 0; i < N; i++) {\n        if (realKind[i] == 0 && labels[i] != -1) { cout << \"FAIL junk\" << endl; return 0; }\n        if (realKind[i] == 1 && labels[i] != 1) { cout << \"FAIL label5\" << endl; return 0; }\n        if (realKind[i] == 2 && labels[i] != 2) { cout << \"FAIL label1\" << endl; return 0; }\n    }\n    if (fabs(centers[0] - m5sum) > 0.015 || fabs(centers[1] - d5sum) > 0.004) {\n        cout << \"FAIL center1\" << endl; return 0;\n    }\n    if (fabs(centers[2] - m1sum) > 0.015 || fabs(centers[3] - d1sum) > 0.004) {\n        cout << \"FAIL center2\" << endl; return 0;\n    }\n    cout << \"PASS\" << endl;\n    return 0;\n}\n",
    "samples": [
      {
        "in": "11\n",
        "out": "PASS"
      },
      {
        "in": "42\n",
        "out": "PASS"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "PASS"
      },
      {
        "in": "99\n",
        "out": "PASS"
      },
      {
        "in": "2026\n",
        "out": "PASS"
      }
    ]
  },
  {
    "id": "e06",
    "lesson": 10,
    "group": "final",
    "lessonText": "期末真题",
    "level": 5,
    "title": "卫星遥感（图像旋转与亮度增强）",
    "desc": "期末真题第6题（20分）。框架给了 10 级灰度字符 grayScaleChars（\" .:-=+*#%@\"，第 0 个是空格背景）、32×20 原图和输出 20 行图像的 main，你补 rotateImage 和 enhanceBrightness。\n【rotateImage】输入 angle 为弧度（逆时针为正），对 newImage 每个像素 (xNew,yNew) 按试卷公式逆映射求原图坐标 oldX_float、oldY_float（cx=(W-1)/2.0），取整严格用 (int)(oldX_float + 0.5)；落在原图范围内就取原图像素，越界则设为字符 ' '（背景色）。\n【enhanceBrightness】把每个像素在 grayScale 中的下标加 level（可为负），小于 0 截为 0、大于 grayScaleSize-1 截为 grayScaleSize-1，再写回字符。\n【判题】输入一行 \"角度(整数度) 亮度增量\"，输出旋转并增强后的 20 行图像，与标准结果一致即过关。\n\n【学院官方框架】本题的原始代码是 `61A06.cpp`（自带测试程序，会自己打印 √/× 和最终结论），已放在资料库「期末官方框架（61A 原始代码）」分类，可下载到电脑 VS2022 里按考试格式完成。App 这里是适配手机离线运行器的等价版本：函数签名、结构体定义、考点都和原框架一致，只把个别跑不了的写法换成了数组写法（真框架用到的 vector / new / char 数组整体赋值 / 指针判空，手机解释器不支持）。",
    "starter": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 10 级灰度字符（下标 0 的空格代表背景色）\nconst char grayScaleChars[] = \" .:-=+*#%@\";\nconst int grayScaleSize = 10;\nconst int IMG_W = 32;\nconst int IMG_H = 20;\n\nvoid rotateImage(const char* oldImage, int oldW, int oldH, char* newImage, int newW, int newH,\n    const char* grayScale, int grayScaleSize, double angle)\n{\n    // angle 为弧度制，逆时针为正。取整严格用试卷公式 (int)(x + 0.5)，越界设为背景字符 ' '\n    // >>> 在这里写旋转\n/*@FILL:rotate*/\n}\n\nvoid enhanceBrightness(char* image, int width, int height, const char* grayScale, int grayScaleSize, int level)\n{\n    // 每个像素等级 +level（可正可负），截断到 [0, grayScaleSize - 1]\n    // >>> 在这里写亮度调整\n/*@FILL:bright*/\n}\n\n// ---------- 以下是图像生成与输出（不用改） ----------\nint main()\n{\n    const double PI = acos(-1.0);\n    char oldImage[IMG_W * IMG_H];\n    // 生成渐变背景 + 左上方向亮块图案，便于肉眼看出旋转方向与角度是否正确\n    for (int y = 0; y < IMG_H; y++) {\n        for (int x = 0; x < IMG_W; x++) {\n            int lv = (x + y) % grayScaleSize;\n            if (x < 10 && y < 5) lv = 9;          // 左上角高亮块\n            else if (x > 24 && y < 3) lv = 7;     // 右上角次高亮块\n            oldImage[y * IMG_W + x] = grayScaleChars[lv];\n        }\n    }\n\n    int deg, levelAdd;\n    cin >> deg >> levelAdd;\n    double angle = deg * PI / 180.0;\n\n    char newImage[IMG_W * IMG_H];\n    for (int i = 0; i < IMG_W * IMG_H; i++) newImage[i] = ' ';\n\n    rotateImage(oldImage, IMG_W, IMG_H, newImage, IMG_W, IMG_H, grayScaleChars, grayScaleSize, angle);\n    enhanceBrightness(newImage, IMG_W, IMG_H, grayScaleChars, grayScaleSize, levelAdd);\n\n    for (int y = 0; y < IMG_H; y++) {\n        for (int x = 0; x < IMG_W; x++) cout << newImage[y * IMG_W + x];\n        cout << endl;\n    }\n    return 0;\n}\n",
    "samples": [
      {
        "in": "0 0\n",
        "out": "@@@@@@@@@@ .:-=+*#%@ .:-=#######\n@@@@@@@@@@.:-=+*#%@ .:-=+#######\n@@@@@@@@@@:-=+*#%@ .:-=+*#######\n@@@@@@@@@@-=+*#%@ .:-=+*#%@ .:-=\n@@@@@@@@@@=+*#%@ .:-=+*#%@ .:-=+\n+*#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*\n*#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#\n#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%\n%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%@\n@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%@\n .:-=+*#%@ .:-=+*#%@ .:-=+*#%@ .\n.:-=+*#%@ .:-=+*#%@ .:-=+*#%@ .:\n:-=+*#%@ .:-=+*#%@ .:-=+*#%@ .:-\n-=+*#%@ .:-=+*#%@ .:-=+*#%@ .:-=\n=+*#%@ .:-=+*#%@ .:-=+*#%@ .:-=+\n+*#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*\n*#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#\n#%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%\n%@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%@\n@ .:-=+*#%@ .:-=+*#%@ .:-=+*#%@"
      },
      {
        "in": "90 -1\n",
        "out": "     ****#%  .:-=+*#%  .:-\n     --=+*#%  .:-=+*#%  .:\n     ::-=+*#%  .:-=+*#%  .\n     ..:-=+*#%  .:-=+*#%\n       .:-=+*#%  .:-=+*#%\n        .:-=+*#%  .:-=+*#%\n     %%  .:-=+*#%  .:-=+*#\n     ##%  .:-=+*#%  .:-=+*\n     **#%  .:-=+*#%  .:-=+\n     ++*#%  .:-=+*#%  .:-=\n     ==+*#%  .:-=+*#%  .:-\n     --=+*#%  .:-=+*#%  .:\n     ::-=+*#%  .:-=+*#%  .\n     ..:-=+*#%  .:-=+*#%\n       .:-=+*#%  .:-=+*#%\n        .:-=+*#%  .:-=+*#%\n     %%%%%%-=+*#%  .:-=+*#\n     %%%%%%:-=+*#%  .:-=+*\n     %%%%%%.:-=+*#%  .:-=+\n     %%%%%% .:-=+*#%  .:-="
      }
    ],
    "tests": [
      {
        "in": "30 2\n",
        "out": "::::::::::#%@@:-+*#%@@-=**%@@:::\n:::::::::*#%@@@-=*#@@::=+#%@@:::\n:::::::=+**%@@:=+##@@:-+*#%@@-::\n::::::--=*#@@::=+#%@@--+*%@@:-=:\n::::@@:-+*#%@@-=*#%@@:=+##@@:-+:\n::@@@@--+*%@@:-=*#@@:-=+#%@@--+*\n@@@@@@@=*#%@@:=+#%@@:-+*%%@@-=*#\n@@@@@@@@*#@@:-=+#%@@-=+*%@@:==*#\n@@@@@@@@*%%@@-=*#@@@:=+#%@@:-+*%\n@@@@@@@+*%@@:==*#@@:-++#%@@-=+*%\n@@@@@-=*#@@@:=+#%@@:-+*%@@@-=*#@\n@@@@:=+*#@@:-++#%@@-=**%@@:=+*#@\n@@@@:-+*%@@@-=*#@@@:=+#%@@:-+*%@\n#%@@-=**%@@:=+*#@@:-+*#%@@-=**::\n%@@@-=*#@@@:=+#%@@:-+*%@@@-=::::\n@@@:=+##@@:-+*#%@@-=*#%@@:::::::\n@@@:-+*%@@@-=*#@@::=+#%@@:::::::\n:@@-=*#%@@:=+##@@:-+*%%:::::::::\n:::-=*#@@::=+#%@@--+*:::::::::::\n::--+*%%@@-=*#%@@:=+::::::::::::"
      },
      {
        "in": "-45 3\n",
        "out": "-*+++=++==++=+@@@++=+*----------\n##*************@******#---------\n%#%##%##%%##%##%%##%##%@--------\n@@%@@%@@@@@@%@@@@@@%@@@@@-------\n@@@@@@@@@@@@@@@@@@@@@@@@@@------\n@@@@@@@@@@@@@@@@@@@@@@@@@@------\n------------=------=-------=----\n+==++==+==++=++==++=++==+==+*---\n+******+****************+****#--\n-#%##%###%##%##%%##%##%###%##@@-\n--%@@%@@@%@@%@@@@@@%@@%@@@%@@@@@\n---@@@@@@@@@@@@@@@@@@@@@@@@@@@@@\n----@@@@@@@@@@@@@@@@@@@@@@@@@@@@\n-----------------------------@@@\n------=+==++==+==+==++==+==++=@@\n-------+******+**+******+******@\n--------#%##%######%##%###%##%##\n---------%@@%@@%%@@%@@%@@@%@@%@-\n----------@@@@@@@@@@@@@@@@@@@@--\n-----------@@@@@@@@@@@@@@@@@@---"
      },
      {
        "in": "180 -5\n",
        "out": " =-:.      =-:.      =-:.      =\n=-:.      =-:.      =-:.      =-\n-:.      =-:.      =-:.      =-:\n:.      =-:.      =-:.      =-:.\n.      =-:.      =-:.      =-:.\n      =-:.      =-:.      =-:.\n     =-:.      =-:.      =-:.\n    =-:.      =-:.      =-:.\n   =-:.      =-:.      =-:.\n  =-:.      =-:.      =-:.\n =-:.      =-:.      =-:.      =\n=-:.      =-:.      =-:.      =-\n-:.      =-:.      =-:.      =-:\n:.      =-:.      =-:.      =-:.\n.      =-:.      =-:.      =-:.\n      =-:.      =-:.  ==========\n     =-:.      =-:.   ==========\n:::::::.      =-:.    ==========\n:::::::      =-:.     ==========\n:::::::     =-:.      =========="
      },
      {
        "in": "-90 4\n",
        "out": "======@%#*+=@@@@@%#*+@@@@@@=====\n======@@%#*+=@@@@@%#*@@@@@@=====\n======@@@%#*+=@@@@@%#@@@@@@=====\n======@@@@%#*+=@@@@@%@@@@@@=====\n======@@@@@%#*+=@@@@@%#*+=======\n=======@@@@@%#*+=@@@@@%#*++=====\n======+=@@@@@%#*+=@@@@@%#**=====\n======*+=@@@@@%#*+=@@@@@%##=====\n======#*+=@@@@@%#*+=@@@@@%%=====\n======%#*+=@@@@@%#*+=@@@@@@=====\n======@%#*+=@@@@@%#*+=@@@@@=====\n======@@%#*+=@@@@@%#*+=@@@@=====\n======@@@%#*+=@@@@@%#*+=@@@=====\n======@@@@%#*+=@@@@@%#*+=@@=====\n======@@@@@%#*+=@@@@@%#*+=======\n=======@@@@@%#*+=@@@@@%#*++=====\n======+=@@@@@%#*+=@@@@@%#**=====\n======*+=@@@@@%#*+=@@@@@%##=====\n======#*+=@@@@@%#*+=@@@@@%%=====\n======%#*+=@@@@@%#*+=@@@@@@====="
      },
      {
        "in": "60 0\n",
        "out": "          .:=+*#@ :-+*#% .-=**%@\n        @  :-+*%@..-=*#@ .:=+#%\n        %@ :-++#% .-=**%@.:=+*#@\n       ##@@.:=+#%  :-+*%@ .-=*#\n      **#% .-=+*%@.:=+*#@ :-++#\n      ++#%@ :-+*%@ .-=*#@@.:=+\n     -==*#@ :-=+#% .-=+*%@.:==\n     :-=*#%@.:=+#%@ :-+*%% .-\n    .:-=+#% .--+*%@.:==*#@ :\n     .:=+##@ :-+*%% .-=*#%@.\n   @@.:-=*#@ ::=+#% .--+*%@\n  @@@@@-=**%@.:=+##@ :-+*#%\n  @@@@@@=+#% .:-+*%@.:-=*#\n @@@@@@@=+*#@ :-+*#% .-=**\n @@@@@@@-=*#@ .:=+#% .:-+\n@@@@@@@.-=+*%@.:=+*#@ :-\n@@@@@@ .:=+#%  :-+*%@..-\n@@@@@@@.:==*#@ :-++#% .\n@@@@@%@ .-=*#@@.:=+#%\n@@@@@#@ :-=+#% .-=+*%@"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 9,
    "lessonText": "第 9 次上机",
    "id": "l01",
    "level": 3,
    "title": "低于平均值拆分（指针与引用）",
    "desc": "第 9 次上机题 第 1 题\n\n数组 arr[6] 读入 6 个整数，把小于平均值的元素按原顺序放进数组 b，其余（大于等于平均值）放进数组 c。\n用函数 double f(int *p1, int *p2, int *p3, int &blen, int &clen) 完成：返回平均值，b 的个数写进 blen，c 的个数写进 clen。所有数据都通过函数参数和返回值传递，不可用全局变量。\n\n【输入】一行 6 个整数\n【输出】三行：第 1 行平均值（保留 4 位小数），第 2 行 b: 加空格分隔的 b 元素，第 3 行 c: 加空格分隔的 c 元素\n\n【已给框架】main 已写好（已把 blen、clen 初始化为 0），你只需补 f。注意用指针下标 p1[i] 读写数组，blen 是引用参数可以直接 blen++。",
    "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\n#define N 6\n\n// 返回 arr 的平均值；小于平均值的数放进 p2（个数记入 blen），其余放进 p3（个数记入 clen）\n// 不允许使用全局变量，所有数据都通过参数和返回值传递\ndouble f(int *p1, int *p2, int *p3, int &blen, int &clen)\n{\n    // >>> 在这里补充代码\n\n}\n\nint main()\n{\n    int arr[N], b[N], c[N];\n    int blen = 0, clen = 0;\n    for (int i = 0; i < N; i++) cin >> arr[i];\n    double avg = f(arr, b, c, blen, clen);\n    cout << fixed << setprecision(4) << avg << endl;\n    cout << \"b:\";\n    for (int i = 0; i < blen; i++) cout << ' ' << b[i];\n    cout << endl;\n    cout << \"c:\";\n    for (int i = 0; i < clen; i++) cout << ' ' << c[i];\n    cout << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "17 5 6 18 8 28\n",
        "out": "13.6667\nb: 5 6 8\nc: 17 18 28\n"
      },
      {
        "in": "5 5 5 5 5 5\n",
        "out": "5.0000\nb:\nc: 5 5 5 5 5 5\n"
      }
    ],
    "tests": [
      {
        "in": "-10 2 -3 4 0 7\n",
        "out": "0.0000\nb: -10 -3\nc: 2 4 0 7\n"
      },
      {
        "in": "1 2 3 4 5 6\n",
        "out": "3.5000\nb: 1 2 3\nc: 4 5 6\n"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 9,
    "lessonText": "第 9 次上机",
    "id": "l02",
    "level": 3,
    "title": "二维数组奇数对称置零",
    "desc": "第 9 次上机题 第 2 题（去掉随机生成部分，改为键盘读入矩阵）\n\n矩阵 a 是 5 行 7 列（#define M 5、#define N 7）。规则：对 i < M/2（即第 0 行和第 1 行）的元素，若 p[i][j] 是奇数，则执行 p[M-1-i][j] = p[i][j]; p[i][j] = 0;。\n\n【注意】原题文字前面写过「互换」，但最后明确要求「把值放到对称位置，原位置的值变为 0」，所以本程序**不是交换**：对称行（第 4、3 行）原来的数会被直接覆盖，第 2 行不动，第 3、4 行自己的奇数也不会被搬走。\n\n【输入】5 行，每行 7 个整数\n【输出】处理后 5 行 7 列矩阵，每行元素用一个空格隔开\n\n【已给框架】main 和输入输出已写好，你只需补 movedata。二维数组形参写法 int p[M][N] 已给出，直接用双重循环加 p[i][j] 判断即可。",
    "starter": "#include <iostream>\nusing namespace std;\n\n#define M 5\n#define N 7\n\n// 对前 M/2 行（第 0、1 行）中值为奇数的元素：把它的值写到对称行 M-1-i 的同一列，再把原位置置为 0\nvoid movedata(int p[M][N])\n{\n    // >>> 在这里补充代码\n\n}\n\nint main()\n{\n    int a[M][N];\n    for (int i = 0; i < M; i++)\n        for (int j = 0; j < N; j++)\n            cin >> a[i][j];\n    movedata(a);\n    for (int i = 0; i < M; i++)\n    {\n        for (int j = 0; j < N; j++)\n        {\n            if (j) cout << ' ';\n            cout << a[i][j];\n        }\n        cout << endl;\n    }\n    return 0;\n}",
    "samples": [
      {
        "in": "1 2 3 4 5 6 7\n9 10 11 12 13 14 15\n2 4 6 8 10 12 14\n16 18 20 22 24 26 28\n20 21 22 23 24 25 26\n",
        "out": "0 2 0 4 0 6 0\n0 10 0 12 0 14 0\n2 4 6 8 10 12 14\n9 18 11 22 13 26 15\n1 21 3 23 5 25 7\n"
      },
      {
        "in": "2 4 6 8 10 12 14\n22 24 26 28 30 32 34\n1 3 5 7 9 11 13\n40 42 44 46 48 50 52\n60 62 64 66 68 70 72\n",
        "out": "2 4 6 8 10 12 14\n22 24 26 28 30 32 34\n1 3 5 7 9 11 13\n40 42 44 46 48 50 52\n60 62 64 66 68 70 72\n"
      }
    ],
    "tests": [
      {
        "in": "-3 0 4 7 8 11 12\n-5 6 9 10 1 2 3\n0 0 0 0 0 0 0\n99 98 97 96 95 94 93\n1 1 1 1 1 1 1\n",
        "out": "0 0 4 0 8 0 12\n0 6 0 10 0 2 0\n0 0 0 0 0 0 0\n-5 98 9 96 1 94 3\n-3 1 1 7 1 11 1\n"
      },
      {
        "in": "5 5 5 5 5 5 5\n7 7 7 7 7 7 7\n1 2 3 4 5 6 7\n8 9 10 11 12 13 14\n15 16 17 18 19 20 21\n",
        "out": "0 0 0 0 0 0 0\n0 0 0 0 0 0 0\n1 2 3 4 5 6 7\n7 7 7 7 7 7 7\n5 5 5 5 5 5 5\n"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 9,
    "lessonText": "第 9 次上机",
    "id": "l03",
    "level": 4,
    "title": "流量计测量帧解析",
    "desc": "第 9 次上机题 第 3 题（也是《007 第五章-2 指针》课件第 47-51 页综合练习）\n\n与流量计通信，收到的一串字节里混有无关字节和不完整的帧。每帧固定 12 字节：\n1. 帧头：第 1、2 字节（帧内下标 0、1）依次为 0x06（十进制 6）、0x00（十进制 0）。\n2. 校验码：第 3～11 字节（帧内下标 2～10，共 9 个）累加和的低 8 位（用 % 256 求），等于第 12 字节（下标 11）才有效。\n3. 测量值：第 9、10 字节（下标 8、9）组成双字节无符号整数，下标 8 是低字节、下标 9 是高字节，值 = 高字节 * 256 + 低字节。\n\n【查找规则】从下标 i = 0 开始扫描，要求剩余至少 12 字节（i + 12 <= n）。若 a[i] 是帧头且 IsValidTel 通过：输出该测量值，i 前进 12；否则 i 只前进 1，继续找。\n\n【适配说明】为兼容手机离线运行器，字节统一用 int（0~255）存储，两个函数形参改为 (int a[], int start)，start 就是帧头下标。\n【输入】第一行字节总数 n，第二行 n 个 0~255 的整数\n【输出】按课件原格式：每找到一个有效帧输出一行「测量值k: 值」（k 从 1 开始，冒号后一个空格）；一个都没找到输出「没有返回有效测量值」",
    "starter": "#include <iostream>\nusing namespace std;\n\n// a[start] 是一帧的开头；帧头为 a[start]==6 且 a[start+1]==0\n// 校验：a[start+2] 到 a[start+10] 共 9 个字节累加和的低 8 位（用 % 256）等于 a[start+11]，返回 1，否则返回 0\nint IsValidTel(int a[], int start)\n{\n    // >>> 在这里补充代码\n\n}\n\n// 测量值：低字节是 a[start+8]，高字节是 a[start+9]，值 = 高字节 * 256 + 低字节\nint TelToWord(int a[], int start)\n{\n    // >>> 在这里补充代码\n\n}\n\nint main()\n{\n    int n, a[1000];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int k = 0;\n    for (int i = 0; i + 12 <= n; )\n    {\n        if (a[i] == 0x06 && a[i + 1] == 0x00 && IsValidTel(a, i))\n        {\n            k++;\n            cout << \"测量值\" << k << \": \" << TelToWord(a, i) << endl;\n            i += 12;\n        }\n        else i++;\n    }\n    if (k == 0) cout << \"没有返回有效测量值\" << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "29\n0 70 6 0 2 128 5 104 1 185 61 79 0 53 6 0 2 128 5 104 1 185 45 79 0 52 6 0 2\n",
        "out": "测量值1: 20285\n"
      }
    ],
    "tests": [
      {
        "in": "45\n6 6 0 2 128 5 104 1 185 0 1 0 170 99 6 0 12 34 6 0 2 128 5 104 1 185 250 1 0 164 6 0 1 6 0 2 128 5 104 1 185 10 2 0 181\n",
        "out": "测量值1: 256\n测量值2: 506\n测量值3: 522\n"
      },
      {
        "in": "10\n0 6 0 1 2 3 4 5 6 0\n",
        "out": "没有返回有效测量值\n"
      },
      {
        "in": "24\n6 0 2 128 5 104 1 185 255 255 0 167 6 0 2 128 5 104 1 185 251 0 0 164\n",
        "out": "测量值1: 65535\n测量值2: 251\n"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 9,
    "lessonText": "第 10 次上机",
    "id": "l04",
    "level": 2,
    "title": "矩阵第三列求最大公约数",
    "desc": "第 10 次上机题 第 1 题（50 分）\n\n数组 a[4][3] 前两列数据由键盘输入，第三列存前两列数的最大公约数，用 output 函数输出整个 4×3 矩阵。\n1）int gys(int a, int b)：返回 a、b 的最大公约数；\n2）void output(int p[][3])：按 4 行 3 列输出数组，每行三个整数用一个空格隔开。\n\n【修正说明】原卷框架写的是 void output(int a[][])，这在 C++ 里不合法——二维数组作形参必须写明第二维长度，所以这里写成 int p[][3]（电脑 VS2022 上也要补这个 3）。\n\n【输入】4 行，每行 2 个非负整数（表示该行前两列，不全是 0）\n【输出】4 行 3 列，第三列是对应最大公约数\n\n【已给框架】main 已写好（读前两列、调 gys 算第三列、调 output 输出），你只需补 gys 和 output 两个函数体。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 返回 a 和 b 的最大公约数\nint gys(int a, int b)\n{\n    // >>> 在这里补充代码\n\n}\n\n// 输出 4 行 3 列数组（二维数组形参必须写明列数 3；每个元素之间用一个空格隔开）\nvoid output(int p[][3])\n{\n    // >>> 在这里补充代码\n\n}\n\nint main()\n{\n    int a[4][3];\n    for (int i = 0; i < 4; i++)\n    {\n        cin >> a[i][0] >> a[i][1];\n        a[i][2] = gys(a[i][0], a[i][1]);\n    }\n    output(a);\n    return 0;\n}",
    "samples": [
      {
        "in": "6 3\n20 84\n81 77\n75 125\n",
        "out": "6 3 3\n20 84 4\n81 77 1\n75 125 25\n"
      },
      {
        "in": "7 13\n9 9\n0 5\n100 75\n",
        "out": "7 13 1\n9 9 9\n0 5 5\n100 75 25\n"
      }
    ],
    "tests": [
      {
        "in": "12 18\n48 18\n17 19\n36 60\n",
        "out": "12 18 6\n48 18 6\n17 19 1\n36 60 12\n"
      },
      {
        "in": "1 1\n2 4\n3 9\n1024 768\n",
        "out": "1 1 1\n2 4 2\n3 9 3\n1024 768 256\n"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 9,
    "lessonText": "第 10 次上机",
    "id": "l05",
    "level": 3,
    "title": "英文文章凯撒移位编码与解码",
    "desc": "第 10 次上机题 第 2 题（25 分）\n\n把输入的一行英文按凯撒移位规则编码和解码：遇到字母就向后移动 n 位，且大小写不变；超过 Z 或 z 就循环回 A 或 a（例如 n=2 时 Y→A、z→b）；空格和标点保持不变。Decode 做反向移动把文字复原。n 在运行时输入，不要写死。n 不小于 0。\n\n【与原题的差异】原题要求 void Encode(char *str, int n) 直接改 str 内容再输出；但 App 离线判题器不支持给 char 数组元素赋表达式，所以这里改成 const char *str 参数、在函数里直接 cout 逐个输出处理后的字符（电脑 VS2022 上可改回 char *str 用 str[i] = ... 原地改）。main 分别用明文调 Encode、用密文调 Decode，两个函数各自独立判分。\n\n【输入】第一行整数 n，第二行明文一行，第三行密文一行（后两行均可含空格、标点）\n【输出】第一行 Encode 的结果，第二行 Decode 的结果",
    "starter": "#include <iostream>\nusing namespace std;\n\n// 注意：App 离线判题器不支持给 char 数组元素赋表达式，所以本函数直接逐个 cout 输出编码结果（不要改 str）\n// 规则：字母向后移 n 位，超过 Z/z 循环回 A/a；大小写分开处理；空格和标点不变\nvoid Encode(const char *str, int n)\n{\n    // >>> 在这里补充代码\n\n}\n\n// 解码：字母向前移 n 位（小于 A/a 时循环到 Z/z），大小写分开，非字母不变；同样逐个 cout 输出\nvoid Decode(const char *str, int n)\n{\n    // >>> 在这里补充代码\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    char s[1000], t[1000];\n    cin.getline(s, 1000);\n    cin.getline(s, 1000);\n    cin.getline(t, 1000);\n    Encode(s, n);\n    cout << endl;\n    Decode(t, n);\n    cout << endl;\n    return 0;\n}",
    "samples": [
      {
        "in": "2\nYz abc XYZ!\nAb cde ZAB!\n",
        "out": "Ab cde ZAB!\nYz abc XYZ!\n"
      },
      {
        "in": "5\nWe need to make, therefore, a hard-and-fast distinction between work and play.\nBj sjji yt rfpj, ymjwjktwj, f mfwi-fsi-kfxy inxynshynts gjybjjs btwp fsi uqfd.\n",
        "out": "Bj sjji yt rfpj, ymjwjktwj, f mfwi-fsi-kfxy inxynshynts gjybjjs btwp fsi uqfd.\nWe need to make, therefore, a hard-and-fast distinction between work and play.\n"
      }
    ],
    "tests": [
      {
        "in": "5\nWe need to make, therefore, a hard-and-fast distinction not only between work and play but equally between active play and passive entertainment. It is, I suppose, the decline of active play of amateur sport and the enormous growth of purely receptive entertainment which has given rise to a sociological interest in the problem.\nBj sjji yt rfpj, ymjwjktwj, f mfwi-fsi-kfxy inxynshynts sty tsqd gjybjjs btwp fsi uqfd gzy jvzfqqd gjybjjs fhynaj uqfd fsi ufxxnaj jsyjwyfnsrjsy. Ny nx, N xzuutxj, ymj ijhqnsj tk fhynaj uqfd tk frfyjzw xutwy fsi ymj jstwrtzx lwtbym tk uzwjqd wjhjuynaj jsyjwyfnsrjsy bmnhm mfx lnajs wnxj yt f xthntqtlnhfq nsyjwjxy ns ymj uwtgqjr.\n",
        "out": "Bj sjji yt rfpj, ymjwjktwj, f mfwi-fsi-kfxy inxynshynts sty tsqd gjybjjs btwp fsi uqfd gzy jvzfqqd gjybjjs fhynaj uqfd fsi ufxxnaj jsyjwyfnsrjsy. Ny nx, N xzuutxj, ymj ijhqnsj tk fhynaj uqfd tk frfyjzw xutwy fsi ymj jstwrtzx lwtbym tk uzwjqd wjhjuynaj jsyjwyfnsrjsy bmnhm mfx lnajs wnxj yt f xthntqtlnhfq nsyjwjxy ns ymj uwtgqjr.\nWe need to make, therefore, a hard-and-fast distinction not only between work and play but equally between active play and passive entertainment. It is, I suppose, the decline of active play of amateur sport and the enormous growth of purely receptive entertainment which has given rise to a sociological interest in the problem.\n"
      },
      {
        "in": "0\nHello, World! 123\nHello, World! 123\n",
        "out": "Hello, World! 123\nHello, World! 123\n"
      },
      {
        "in": "27\nZebra & Apple-Tree: zyX\nAfcsb & Bqqmf-Usff: azY\n",
        "out": "Afcsb & Bqqmf-Usff: azY\nZebra & Apple-Tree: zyX\n"
      }
    ]
  },
  {
    "group": "zt",
    "lesson": 7,
    "lessonText": "课件例题",
    "id": "l06",
    "level": 3,
    "title": "合并两个升序数组并去重",
    "desc": "《007 第五章-2 指针》课件第 42-46 页上机题（combine 数组版）\n\n将两个已按升序排列的数组归并为一个升序数组，相同的数只保留一个（包括两个数组共有的值，以及同一个数组里自己重复的值都只留一个）。\n函数 int combine(int x[], int nx, int y[], int ny, int z[]) 把结果写进 z 并返回实际写入的个数。原课件声明省略了长度参数，这里补上 nx、ny 方便通用。\n\n【输入】第一行 nx，第二行 nx 个升序整数；第三行 ny（可为 0），若有则下一行 ny 个升序整数\n【输出】第一行去重后的个数 nz，第二行 nz 个升序整数（空格分隔）\n\n【已给框架】main 和每行输出的 Output 函数已写好，你只需补 combine。课件拓展里的 combine2 用 new 动态申请数组，可在电脑 VS2022 练习（见资料 18）。",
    "starter": "#include <iostream>\nusing namespace std;\n\n// x 有 nx 个元素、y 有 ny 个元素（都已按升序排好）\n// 把两数合并到 z，相同的数只保留一个，返回去重后的元素个数（原题 combine 没写长度参数，这里补上 nx、ny）\nint combine(int x[], int nx, int y[], int ny, int z[])\n{\n    // >>> 在这里补充代码\n\n}\n\nvoid Output(const int *p, int n)\n{\n    for (int i = 0; i < n; ++i)\n    {\n        if (i) cout << ' ';\n        cout << p[i];\n    }\n    cout << endl;\n}\n\nint main()\n{\n    int nx, ny, x[200], y[200], z[400];\n    cin >> nx;\n    for (int i = 0; i < nx; i++) cin >> x[i];\n    cin >> ny;\n    for (int i = 0; i < ny; i++) cin >> y[i];\n    int nz = combine(x, nx, y, ny, z);\n    cout << nz << endl;\n    Output(z, nz);\n    return 0;\n}",
    "samples": [
      {
        "in": "6\n3 7 9 12 23 45\n8\n2 8 11 14 33 44 61 77\n",
        "out": "14\n2 3 7 8 9 11 12 14 23 33 44 45 61 77\n"
      },
      {
        "in": "6\n3 4 8 14 23 81\n8\n2 8 11 14 33 44 61 77\n",
        "out": "12\n2 3 4 8 11 14 23 33 44 61 77 81\n"
      }
    ],
    "tests": [
      {
        "in": "7\n1 2 2 3 3 3 5\n9\n2 3 3 4 5 5 6 6 7\n",
        "out": "7\n1 2 3 4 5 6 7\n"
      },
      {
        "in": "1\n5\n0\n",
        "out": "1\n5\n"
      },
      {
        "in": "4\n-5 -5 0 10\n5\n-5 -2 0 0 11\n",
        "out": "5\n-5 -2 0 10 11\n"
      }
    ]
  }
];
