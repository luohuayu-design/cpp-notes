window.LV_HINTS = {
 "s01": {
  "tips": [
   "公式 f = c×9/5 + 32。c 是整数，直接写 c*9/5 会先算整数除法丢小数，改成 c*9.0/5 或 c/5.0*9。",
   "保留 1 位小数：cout << fixed << setprecision(1) << f（头文件 <iomanip>，fixed 不能漏，否则 50 会显示成 5e+1）。"
  ]
 },
 "s02": {
  "tips": [
   "用 char c; cin >> c; 读一个字符（会跳过空格）。输出 c 和它的整数形式 (int)c，中间一个空格。",
   "注意顺序：先输出字符本身，再输出 ASCII 值，如 a 97，别反过来。"
  ]
 },
 "s03": {
  "tips": [
   "字符可以直接加减整数：(char)(c - 1) 是前一个字母，(char)(c + 1) 是后一个字母。",
   "边界要特判：c=='a' 时前驱是 'z'，c=='z' 时后继是 'a'，其余用加减。"
  ]
 },
 "s04": {
  "tips": [
   "能同时被 9 和 11 整除的数就是 99 的倍数，直接从 99 起每次加 99，加到不超过 1000。",
   "每行 5 个：用计数 k 累加，只有 k%5 != 0 时输出数后面跟空格，否则换行，这样行尾不会有空格。"
  ]
 },
 "s05": {
  "tips": [
   "倒推最省事：第 10 天吃之前有 1 个，前一天剩下的 = (后一天的数量 + 1) × 2。从第 9 天往前推到第 1 天共推 9 次。",
   "注意是「第 1 天吃之前」的数量（样例 1534），不要少乘一次或多乘一次：写个变量 p=1，循环 9 次 p=(p+1)*2。"
  ]
 },
 "z01": {
  "tips": [
   "第 i 行（i 从 1 到 n）的规律：前面 n-i 个空格，接着 2*i-1 个星号。",
   "用两重循环：外层 i 从 1 到 n，第一个内层循环输出空格，第二个内层循环输出星号，行末换行（行末别多打空格）。"
  ]
 },
 "z19": {
  "tips": [
   "第 i 行（1..n）输出从 1 到 i 的连续数字（连起来不加分隔空格，如 12、123），内层循环 j=1 到 i 直接 cout << j。",
   "注意行与行之间换行，行末不要多输出空格。"
  ]
 },
 "s06": {
  "tips": [
   "边读边统计：while (cin >> x && x != 0) 循环里累加 sum、count，x>0 记正数、否则记负数（0 直接不进循环）。",
   "平均值写 sum*1.0/count（避免整数除法），cout << fixed << setprecision(2) 输出三位信息用空格分隔。"
  ]
 },
 "s07": {
  "tips": [
   "上半部分 n 行：第 i 行（i 从 1 到 n）输出 n-i 个空格，再输出 2*i-1 个星号。",
   "下半部分 n-1 行：让 i 从 n-1 递减到 1，用同样的「n-i 个空格 + 2*i-1 个星号」，不要多印一行中间的。"
  ]
 },
 "z02": {
  "tips": [
   "用 N 文钱买 N 只鸡：枚举公鸡 i（0 到 N/5）、母鸡 j（0 到剩余钱/3），小鸡数 k 直接用 N-i-j 算出来。",
   "小鸡必须 3 只 1 文钱才合法：判断 k>=0 && k%3==0 && 5*i+3*j+k/3==N（或 5*i+3*j+k/3.0==N 且 k%3==0），满足就按题面格式输出。"
  ]
 },
 "z18": {
  "tips": [
   "第 i 行（1..n）先输出 n-i 个空格，再输出第一个星；只有最后一行后面直接接满 2n-2 个星，其他行是 (2i-3) 个空格（i>=2）加最后一个星。",
   "特殊情况 i==1（首行）不要多输出尾部空格和星：单独处理第 1 行和最后一行最稳妥，中间行按规律写。"
  ]
 },
 "s08": {
  "tips": [
   "可以把 4 个数放进数组做几轮两两交换（若 a[j] > a[k] 就交换），或者简单写 if 语句把最小的换到最前。",
   "排序后按顺序输出 a[0] 空格 a[1] 空格 a[2] 空格 a[3]，中间用空格分隔，末尾换行。"
  ]
 },
 "s09": {
  "tips": [
   "真因子是除了自身以外的所有正因数（1 要算）。枚举 i 从 1 到 n-1（或到 n/2），n%i==0 就把 i 加进 sum。",
   "比较 sum 是否恰好等于 n，相等输出 yes，否则 no。别把 n 本身加进去。"
  ]
 },
 "s10": {
  "tips": [
   "用两个变量表示分子分母（初始 a=2, b=1），下一项的分子 = a+b、分母 = a，先把旧 a 存到临时变量再更新。",
   "累加时用 (double)a/b 或 a*1.0/b 加到 double sum，最后 fixed << setprecision(4) 输出。"
  ]
 },
 "z11": {
  "tips": [
   "先写判断素数函数 isPrime(x)：x<2 返回 false，从 2 试除到 i*i<=x，有整除就 false，否则 true。",
   "枚举 2 到 n：遇到素数 count++ 并记录 last（最后一个素数就是最大素数），按题面两行格式输出 count= 和 max=。"
  ]
 },
 "z03": {
  "tips": [
   "框架里只需要补 rearrange 等核心函数。拆三位数用 %10、/10%10、/100 取三个数字。",
   "把三个数字比大小排好，拼成最大数和最小数，相减；在外面循环里重复直到等于 495，统计步数。注意 495 本身的步数是 0。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n#include <iostream>\n\n// 把一个三位数 n 的各位数字重新排列：\n// maxN = 数字从大到小排列组成的数，minN = 从小到大排列组成的数\n// 注意 n 一律按三位处理，例如 99 当作 099，此时 minN = 099 即 99\nvoid rearrange(int n, int &maxN, int &minN)\n{\n    int d[3];\n    d[0] = n / 100 % 10;\n    d[1] = n / 10 % 10;\n    d[2] = n % 10;\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2 - i; j++)\n            if (d[j] < d[j + 1]) { int t = d[j]; d[j] = d[j + 1]; d[j + 1] = t; }\n    maxN = d[0] * 100 + d[1] * 10 + d[2];\n    minN = d[2] * 100 + d[1] * 10 + d[0];\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    int steps = 0;\n    while (true)\n    {\n        int maxN = 0, minN = 0;\n        rearrange(n, maxN, minN);\n        int diff = maxN - minN;\n        cout << maxN << \"-\" << minN << \"=\" << diff << endl;\n        steps++;\n        n = diff;\n        if (diff == 495 || steps >= 20) break;\n    }\n    cout << \"steps=\" << steps << endl;\n    return 0;\n}"
 },
 "s11": {
  "tips": [
   "辗转相除：先把原 a、b 存成 x、y 备用，while (y != 0) { int t = x % y; x = y; y = t; }，循环结束 x 就是最大公约数。",
   "最小公倍数 = 原a / 最大公约数 * 原b（先除再乘不容易溢出，所以前面要保留原始的两个数）。"
  ]
 },
 "s12": {
  "tips": [
   "外层循环每次读一对 a、b，读到 a==0 && b==0 就 break，这对不算。",
   "求最大公约数用辗转相除（可写个小函数 gcd(a,b)），gcd(a,b)==1 就计数加 1。"
  ]
 },
 "z05": {
  "tips": [
   "按顺序读 a、b、n，区间宽 dx=(b-a)/n（b-a 或 n 先转成 double，别整数除法）。",
   "左端点矩形法：x 从 a 起累加 n 次，每次 s += (x*x)*dx（或题面写的函数表达式），x += dx；按题面要求保留小数位输出。"
  ]
 },
 "z04": {
  "tips": [
   "牛顿迭代要两个函数：F(x)=x^n - a 是方程本身，F_(x)=n*x^(n-1) 是它的导数（别忘了 n-1 次方）。",
   "Extract 里迭代 x = x - F(x)/F_(x)，每轮检查 |F(x)| 是否小于精度（题面 1e-6 量级），小于就结束返回 x；初始值取题面给的（或 a）。"
  ],
  "ref": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\n// f(x) = x^n - a\ndouble F(double x, double a, int n)\n{\n    return pow(x, n) - a;\n\n}\n\n// f'(x) = n * x^(n-1)\ndouble F_(double x, int n)\n{\n    return n * pow(x, n - 1);\n\n}\n\n// 用牛顿迭代求 a 的 n 次方根\ndouble Extract(double a, int n)\n{\n    double x = 1;\n    double f, fp;\n    do {\n        f = F(x, a, n);\n        fp = F_(x, n);\n        x = x - f / fp;\n    } while (fabs(f) > 1e-8);\n\n    return x;\n}\n\nint main()\n{\n    double a;\n    int n;\n    cin >> a >> n;\n    cout << fixed << setprecision(6) << Extract(a, n) << endl;\n    return 0;\n}"
 },
 "z07": {
  "tips": [
   "y<=0 直接输出 invalid；y>2 时循环 y/=e 直到 y<=2 并累计次数 k（e 用 2.718281828459045 或题面值）。",
   "若 1<y<=2 改用 ln(y) = -ln(1/y)（x=1/y-1 较小收敛快）；级数第 i 项为 (-1)^(i+1)*x^i/i，用 term*=-x 递推，累加 term/i 直到 |term/i|<1e-6，最后加上 k，禁用 pow/log。"
  ]
 },
 "s13": {
  "tips": [
   "把五位数拆成 5 个数字：n%10 是个位，n/10%10 是十位……或者用字符串读入逐个转数字。",
   "每一位算 5 次方：用循环乘 5 次或 x*x*x*x*x（不要用 pow 再转，可能有精度误差），五个数之和与 n 比较。"
  ]
 },
 "s14": {
  "tips": [
   "写一个函数 sumDiv(x) 返回真因子之和（i 从 1 到 x/2，x%i==0 累加）。",
   "分别算 s1=sumDiv(a)、s2=sumDiv(b)，判断 s1==b && s2==a 两个条件同时成立才输出 yes。"
  ]
 },
 "s15": {
  "tips": [
   "倍数从 m=n 开始每次加 n（保持是 n 的倍数），只要 m < 1000 就继续检查。",
   "检查每位是否偶数：t=m 循环取 t%10 判断 %2==0，再 t/=10，同时数位数；找到就输出 m、倍数（m/n）、位数；循环结束还没找到输出 none。"
  ]
 },
 "z22": {
  "tips": [
   "写 isPrime 函数（试除 2 到 √x，x<2 返回 false）。从 2 到 n-2 枚举 i，若 isPrime(i) 且 isPrime(i+2) 就是一对孪生素数。",
   "输出格式严格按样例（每对一行还是一行一对、括号逗号格式），并检查是否要求每行 10 对之类的排版。"
  ]
 },
 "z06": {
  "tips": [
   "pointerSwap(int *a, int *b) 里要交换指针「指向的值」：int t=*a; *a=*b; *b=t; 写错成交换指针本身外面不会变。",
   "refSwap(int &a, int &b) 直接像普通变量一样换：int t=a; a=b; b=t;。值传递那版形参是副本，函数返回后外面不变是正常的。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 方法一：值传递（已写好，注意它改不了外面的变量）\nvoid valueSwap(int a, int b)\n{\n    int t = a; a = b; b = t;\n}\n\n// 方法二：指针传参\nvoid pointerSwap(int *a, int *b)\n{\n    int t = *a; *a = *b; *b = t;\n\n}\n\n// 方法三：引用传参\nvoid refSwap(int &a, int &b)\n{\n    int t = a; a = b; b = t;\n\n}\n\nint main()\n{\n    int x, y;\n    cin >> x >> y;\n    valueSwap(x, y);\n    cout << \"value: \" << x << \" \" << y << endl;\n    pointerSwap(&x, &y);\n    cout << \"pointer: \" << x << \" \" << y << endl;\n    refSwap(x, y);\n    cout << \"reference: \" << x << \" \" << y << endl;\n    cout << \"final: \" << x << \" \" << y << endl;\n    return 0;\n}"
 },
 "z08": {
  "tips": [
   "递归终止条件：n<=1 时返回 1（0!=1，1!=1）。",
   "其余情况返回 n * factorial(n - 1)，不要写成 n * factorial(n)（会无限递归栈溢出）。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 用递归求 n 的阶乘（n <= 12）\nint factorial(int n)\n{\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    cout << factorial(n) << endl;\n    return 0;\n}"
 },
 "s16": {
  "tips": [
   "递归函数 printBin(n)：先 if (n > 1) printBin(n / 2); 再 cout << n % 2; 这样高位先输出。",
   "边界 n<=1 不递归（或 n==0 时不输出，因为题面 n≥1 且不要前导 0），主函数里调用后补换行。"
  ]
 },
 "s17": {
  "tips": [
   "先读 n，再用循环读 n 个数放进数组 a[100]。",
   "冒泡/选择排序把大的往后排：比较 if (a[j] < a[j+1]) swap(a[j], a[j+1])（从大到小），最后依次输出用空格分隔。"
  ]
 },
 "z09": {
  "tips": [
   "用循环迭代别用递归：维护两个变量 a=1、b=1 表示前两项。",
   "第 3 项起每一项 next=a+b，然后 a=b、b=next；按题面格式（每行一个或空格分隔）输出，注意 n=1 的情况。"
  ]
 },
 "z25": {
  "tips": [
   "递归打印进制：先递归处理 n / base（高位部分），递归返回后再打印本位 n % base 对应的字符，这样高位先出来。",
   "数位转字符：余数 r < 10 时输出 String.fromCharCode(48+r)，r>=10 时输出字母（例如 65+(r-10) 即 A、B…），进制基数和字母大小写以题面为准。"
  ]
 },
 "z10": {
  "tips": [
   "递归三步：hanoi(n-1, from, tmp, to) → 移动第 n 个盘子 from 到 to → hanoi(n-1, tmp, to, from)。",
   "递归出口 n==0 直接 return（或者 n==1 时只打印一次移动）。打印格式严格按题面箭头符号。"
  ]
 },
 "z13": {
  "tips": [
   "两个指针从两端往中间夹：int *p = a; 写一句，int *q = a + n - 1; 再写一句（App 里一行声明两个指针容易解析出错，分开写）。",
   "循环条件用 p < q（指针比较若异常就改成下标 i、j 或判断 p != q 且距离递减），循环体交换 *p 与 *q，再 p++、q--。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 用指针把数组 a 的前 n 个元素原地反转\nvoid reverseArray(int *a, int n)\n{\n    int *p = a;\n    int *q = a + n - 1;\n    for (int i = 0; i < n / 2; i++)\n    {\n        int t = *(p + i);\n        *(p + i) = *(q - i);\n        *(q - i) = t;\n    }\n\n}\n\nint main()\n{\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    reverseArray(a, n);\n    for (int i = 0; i < n; i++)\n    {\n        if (i) cout << ' ';\n        cout << a[i];\n    }\n    cout << endl;\n    return 0;\n}"
 },
 "z16": {
  "tips": [
   "用下标 i 从头、j 从 len-1 从尾同时往中间走，只要 i<j 就比较 s[i] 和 s[j]。",
   "遇到一对不相等就立刻判 false；循环正常结束（所有对应位置都相等）判 true。判断「回文」用 <string> 或 <cstring> 的 length/strlen 均可。"
  ]
 },
 "z17": {
  "tips": [
   "遍历每个字符按顺序判断：大写 (c>='A' && c<='Z')、小写 (c>='a' && c<='z')、数字 (c>='0' && c<='9')。",
   "都不满足的就是其他字符。四个计数器初始都为 0，最后按题目顺序输出四个数（用空格分隔）。"
  ]
 },
 "z23": {
  "tips": [
   "遍历字符串维护「当前连续小写长度」和「当前连续大写长度」：是小写字母就把它加 1、否则清 0（大写同理）。",
   "用两个变量 bestL、bestU 记录历史最大值，每次更新当前长度后顺手比较取大。数字等非字母会把两种连续计数都打断。"
  ]
 },
 "s18": {
  "tips": [
   "用数组 alive[101] 标记是否还在圈里（初始全 true，剩余人计数 left=n），循环直到 left==1。",
   "从编号 k 开始数：每数一个人数加 1（跳过已出列的），数到 m 就把这个人标记出列、left--、计数清零；指针往后走要取模回绕（超出 n 回到 1）。"
  ]
 },
 "s19": {
  "tips": [
   "读 16 个整数放进 a[4][4]，用两重循环按行读。主对角线是 a[i][i]（i=0..3），累加求和先输出。",
   "转置就是把行列下标互换：输出第 i 行时依次输出 a[0][i]、a[1][i]、a[2][i]、a[3][i]，即输出 a[j][i]。"
  ]
 },
 "s20": {
  "tips": [
   "读两组数分别放数组 a、b。设两个指针 i=0、j=0，只要 i<n1 且 j<n2 循环。",
   "每次比较 a[i]<=b[j]：小的一方输出并下标加一；循环结束后，把剩下没读完的那个数组里剩余元素依次输出完。"
  ]
 },
 "z14": {
  "tips": [
   "指针形参要往「外面变量」里写值必须加 *：*maxV = ...、*minV = ...，不加 * 改的只是形参指针本身。",
   "把最大值初始为 a[0]、最小值也初始为 a[0]，遍历后面元素，更大就写 *maxV、更小就写 *minV。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 用指针形参把最大值和最小值\"带回\"主函数\nvoid minMax(int *a, int n, int *pMax, int *pMin)\n{\n    *pMax = a[0];\n    *pMin = a[0];\n    for (int i = 1; i < n; i++)\n    {\n        if (a[i] > *pMax) *pMax = a[i];\n        if (a[i] < *pMin) *pMin = a[i];\n    }\n\n}\n\nint main()\n{\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int mx = a[0], mn = a[0];\n    minMax(a, n, &mx, &mn);\n    cout << \"max=\" << mx << \" min=\" << mn << endl;\n    return 0;\n}"
 },
 "z15": {
  "tips": [
   "三重循环：外层 i（行）0..2、中 j（列）0..2、内 k 0..2，累加 c[i][j] += a[i][k]*b[k][j]。",
   "c 数组先清零（int c[3][3] = {0};），输出按 3 行、每行 3 个数空格分隔。"
  ]
 },
 "z20": {
  "tips": [
   "先判断长度是否至少 4，且开头两个字符是 'Z'、'B'，结尾两个字符是 'T'、'B'（用下标比较字符串）。",
   "符合就用 substr(2, 长度-4) 取中间有效信息输出；不符合按题面要求输出提示（看样例的具体字样，别自己编）。"
  ],
  "ref": "#include <iostream>\n#include <cstring>\nusing namespace std;\n\n// 信息以 \"ZB\" 开头、\"TB\" 结尾，中间是有效信息。\n// 合法就返回中间部分；不合法返回 \"ERROR\"（用 char 指针返回字符串常量）\nconst char* GetValidInfo(const char *s)\n{\n    int n = strlen(s);\n    if (n < 4) return \"ERROR\";\n    if (s[0] != 'Z' || s[1] != 'B') return \"ERROR\";\n    if (s[n - 2] != 'T' || s[n - 1] != 'B') return \"ERROR\";\n    static char out[200];\n    for (int i = 2; i < n - 2; i++) out[i - 2] = s[i];\n    out[n - 4] = '\\0';\n    return out;\n\n}\n\nint main()\n{\n    char buf[200];\n    cin >> buf;\n    cout << GetValidInfo(buf) << endl;\n    return 0;\n}"
 },
 "z21": {
  "tips": [
   "模式数组固定 8 个数 {-1,-1,-1,-1,1,1,1,1}，对每个能放下 8 个的起始位置 i（0 到 长度-8）做乘加。",
   "chk = 0；k 从 0 到 7 累加 a[i+k]*pattern[k]。找到最大 chk（若并列取先出现的，看题面），输出最大值和起始位置格式按题面。"
  ]
 },
 "z24": {
  "tips": [
   "开 int cnt[26]={0}，遍历字符串，遇到字母统一转小写（大写加 32 或 c+32）再 cnt[c-'a']++。",
   "找最大值：并列时取字母序最小的那个（遍历从 a 到 z，只有 cnt 严格更大才替换结果字母）。最后再遍历原串输出删掉该字母（大小写都算）后的字符串。"
  ]
 },
 "s21": {
  "tips": [
   "两个变量 maxOdd、maxEven 初始设为 -1（表示还没找到），遍历 10 个数。",
   "奇数 x%2!=0 且 x>maxOdd 就更新 maxOdd；偶数 x%2==0 且 x>maxEven 就更新 maxEven（负数也成立）。最后分别判断还是 -1 则输出 none。"
  ]
 },
 "s22": {
  "tips": [
   "峰值只在中间元素里找：i 从 1 循环到 n-2（下标从 0 起），首尾两个不用看。",
   "每个位置判断两个条件之一：(a[i-1]<a[i] && a[i]>a[i+1]) 或 (a[i-1]>a[i] && a[i]<a[i+1])，满足就 count++。"
  ]
 },
 "s23": {
  "tips": [
   "把 10 个年龄放进数组，先存一份原顺序副本。要求：大于等于 age 的排前面且按年龄从大到小，小于 age 的按原顺序跟在后面。",
   "做法一：新建结果数组，先遍历原数组把 >=age 的挑出来收集，再对这部分选择排序（从大到小）；然后把 <age 的按原顺序接着放进去。不要整体 sort 否则后面的原顺序会丢。"
  ]
 },
 "z12": {
  "tips": [
   "二分法下标区间 [lo, hi] 初始 lo=0、hi=n-1，只要 lo<=hi 就继续，mid=(lo+hi)/2。",
   "a[mid]==x 返回下标；a[mid]>x 时 hi=mid-1，否则 lo=mid+1。下标是从 0 还是 1 起、找不到返回什么，看样例确认（通常从 0 起、找不到 -1）。"
  ]
 },
 "f01": {
  "tips": [
   "用最外层枚举 5 元硬币个数 x（0 到 n/5），内层枚举 2 元个数 y（0 到 (n-5*x)/2），1 元个数 z = n-5*x-2*y 自动非负。",
   "每组合法 (x,y,z) 就是 1 种方案（顺序不同算同一种，你本来就枚举的是个数所以不会重复）。若只要求方案总数就 count++，若要求列出方案则按题面格式打印。"
  ]
 },
 "f03": {
  "tips": [
   "开一个 int cnt[10]={0} 数组，边读边统计每个数字出现几次（取 n%10、n/=10，注意 0 也要统计，循环至少执行一次）。",
   "要拼「不重复的最大数」：从 d=9 递减到 0 检查 cnt[d]>0，是就输出一个 d（每个数字只输出一次），连起来就是最大数。"
  ]
 },
 "f04": {
  "tips": [
   "只用下标 i（在 a 里）和 j（在 b 里），只要 i<n && j<m 循环：a[i]<=b[j] 就把 a[i] 放进结果并 i++，否则放 b[j] 并 j++。",
   "循环结束后剩下的数组还没读完：再用 while(i<n) 补完 a 剩余、while(j<m) 补完 b 剩余，最后按要求格式输出（通常行末不要多余空格）。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 把两个升序数组 a（长 n）、b（长 m）合并到 c（长 n+m），结果仍升序\nvoid mergeArray(int a[], int n, int b[], int m, int c[])\n{\n    int i = 0, j = 0, k = 0;\n    while (i < n && j < m)\n    {\n        if (a[i] <= b[j]) c[k++] = a[i++];\n        else c[k++] = b[j++];\n    }\n    while (i < n) c[k++] = a[i++];\n    while (j < m) c[k++] = b[j++];\n\n}\n\nint main()\n{\n    int n, m, a[100], b[100], c[200];\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < m; i++) cin >> b[i];\n    mergeArray(a, n, b, m, c);\n    for (int i = 0; i < n + m; i++)\n    {\n        if (i) cout << ' ';\n        cout << c[i];\n    }\n    cout << endl;\n    return 0;\n}"
 },
 "f02": {
  "tips": [
   "f(1)=f(2)=1，n≥3 时这一项是分数 1/((n-2)(n-1)n)。分母用 long long 防溢出，分子初始 1、分母初始 1 表示累加和 1/1。",
   "每加一项：sumNum = sumNum*den + num*newDen，sumDen *= newDen（交叉相乘），做完后除以它们的最大公约数 gcd 约分成最简分数，再按样例格式输出。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 分数结构体\nstruct Fraction\n{\n    long long num;   // 分子\n    long long den;   // 分母\n};\n\nlong long gcd(long long a, long long b)\n{\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\n// 把分数约分（分子分母同除以最大公约数）\nFraction reduce(Fraction f)\n{\n    long long a = f.num < 0 ? -f.num : f.num;\n    long long b = f.den < 0 ? -f.den : f.den;\n    long long g = gcd(a, b);\n    if (g > 1) { f.num /= g; f.den /= g; }\n    return f;\n}\n\n// 两个分数相加\nFraction add(Fraction x, Fraction y)\n{\n    Fraction r;\n    r.num = x.num * y.den + y.num * x.den;\n    r.den = x.den * y.den;\n    return reduce(r);\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    Fraction sum;\n    sum.num = 0;\n    sum.den = 1;\n    for (int i = 1; i <= n; i++)\n    {\n        Fraction t;\n        if (i <= 2) { t.num = 1; t.den = 1; }\n        else { t.num = 1; t.den = (long long)(i - 2) * (i - 1) * i; }\n        sum = add(sum, t);\n    }\n    cout << sum.num << \"/\" << sum.den << endl;\n    return 0;\n}"
 },
 "f05": {
  "tips": [
   "滑动窗口 3×3、步长 3：窗口左上角行号 r 取 0,3,6…（保证 r+2 < M），列号 c 取 0,3,6…（保证 c+2 < N），同时按题意算能放下几个输出列。",
   "每个窗口用 9 次比较找最大值（初始化 max=-999999 或窗口第一个元素），存入结果数组；按题面行宽格式输出结果矩阵。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nconst int N = 9;   // 特征矩阵固定 9 列\n\n// 3×3 窗口、步长 3 的最大池化：poolmat 的第 i 行第 j 列 = 对应 3×3 区域的最大值\nvoid maxpooling(int mat[][N], int poolmat[][N])\n{\n    int rows = 20 / 3, cols = N / 3;\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++)\n        {\n            int mx = mat[i * 3][j * 3];\n            for (int r = i * 3; r < i * 3 + 3; r++)\n                for (int c = j * 3; c < j * 3 + 3; c++)\n                    if (mat[r][c] > mx) mx = mat[r][c];\n            poolmat[i][j] = mx;\n        }\n\n}\n\nint main()\n{\n    int M;\n    cin >> M;\n    int feature[20][N], plfeature[20][N];\n    for (int i = 0; i < M; i++)\n        for (int j = 0; j < N; j++)\n            cin >> feature[i][j];\n    maxpooling(feature, plfeature);\n    int rows = M / 3, cols = N / 3;\n    for (int i = 0; i < rows; i++)\n    {\n        for (int j = 0; j < cols; j++)\n        {\n            if (j) cout << ' ';\n            cout << plfeature[i][j];\n        }\n        cout << '\\n';\n    }\n    return 0;\n}"
 },
 "f06": {
  "tips": [
   "区间 [-π/2, π/2]，π 用 acos(-1) 或 3.141592653589793（include <cmath>）。被积函数先写成 f(x)=(1+x)*(1+x)/(1+x*x)。",
   "梯形法：dx=(b-a)/n，结果 = dx*( (f(a)+f(b))/2.0 + 内部 n-1 个分点 f(a+k*dx) 之和 )，累加 n 次循环不要漏首尾端点，输出按题面精度。"
  ]
 },
 "e01": {
  "tips": [
   "arctanInner(x)：泰勒级数 arctan x = x - x³/3 + x⁵/5 - …。设 term=x、sum=0、分母 i=1，每轮 sum+=term/i，然后 term *= -x*x、i+=2，直到 |term/i| < EPSILON。",
   "fullArctan 四象限分情况：x>0 用 arctanInner(y/x)；x<0 时若 y>=0 加 π 否则减 π；x==0 时 y>0 返回 π/2、y<0 返回 -π/2。π 用宏 PI 或 3.141592653589793。"
  ],
  "ref": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 精度阈值（本机离线版取 1e-4，保证 x 接近 1 时级数也能快速算完）\nconst double EPSILON = 1e-4;\n\n// 泰勒公式：arctan(x) = x - x^3/3 + x^5/5 - x^7/7 + ...\n// 累加规则：当前计算项（通项）的绝对值 <= fabs(x)*EPSILON 时停止（不含这一项）。\ndouble arctanInner(double x)\n{\n    if (x < 0 || x > 1) return 0.0;\n    double ans = 0.0;\n    // >>> 在这里写 arctanInner：计算 [0,1] 上的泰勒级数，结果存进 ans\n    double x2 = x * x, p = x;\n    for (int k = 0; k < 200000; k++) {\n        double term = p / (2 * k + 1);\n        if (fabs(term) <= fabs(x) * EPSILON) break;\n        if (k % 2 == 0) ans += term; else ans -= term;\n        p *= x2;\n    }\n    return ans;\n}\n\ndouble fullArctan(double y, double x)\n{\n    // >>> 在这里写 fullArctan：返回四象限反正切，角度范围 (-PI, PI]，不准直接调 atan/atan2\n    // 提示：|y|>|x| 时用 PI/2 - arctanInner(|x|/|y|)，x<0 时用 PI - ... 对称翻折；y 和 x 都为 0 返回 0.0\n    const double PI = acos(-1.0);\n    if (x == 0.0 && y == 0.0) return 0.0;\n    if (x == 0.0) { if (y > 0) return PI / 2; return -PI / 2; }\n    if (y == 0.0) { if (x > 0) return 0.0; return PI; }\n    double ax = fabs(x), ay = fabs(y);\n    double a;\n    if (ay > ax) a = PI / 2 - arctanInner(ax / ay);\n    else a = arctanInner(ay / ax);\n    double mag = a;\n    if (x < 0) mag = PI - a;\n    if (y > 0) return mag;\n    return -mag;\n    return 0.0;\n}\n\n// ---------- 以下是测试主程序（不用改） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        int mode;\n        double a, b;\n        cin >> mode >> a >> b;\n        double got, want;\n        if (mode == 0) {\n            got = arctanInner(a);\n            want = atan2(a, 1.0);\n        } else {\n            got = fullArctan(a, b);\n            want = atan2(a, b);\n        }\n        if (fabs(got - want) <= EPSILON + 1e-9) cout << \"OK\" << endl;\n        else cout << \"NG\" << endl;\n    }\n    return 0;\n}\n"
 },
 "e02": {
  "tips": [
   "框架的 main 已经模拟了 4 台机器调度，你只需写 sortTasks：把任务按 priority 从大到小排（优先级数值大的先排）。",
   "优先级相同时按 duration 从小到大排（短任务先做）。用冒泡或选择排序直接交换整个结构体变量即可（struct 整体赋值 App 支持），不要改 main 的调度逻辑。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nstruct PrintTask {\n    char name[8];\n    int priority;\n    int duration;\n};\n\nvoid copyStr(char dst[], const char src[])\n{\n    int i = 0;\n    while (src[i] != 0 && i < 7) { dst[i] = src[i]; i++; }\n    dst[i] = 0;\n}\n\n// 按优先级降序排序；同优先级本关约定按 duration 升序（打印时间短的在前）\nvoid sortTasks(PrintTask arr[], int n)\n{\n    // >>> 在这里写排序（可用冒泡/选择排序，借助 PrintTask 临时变量交换）\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            bool needSwap = false;\n            if (arr[j].priority < arr[j + 1].priority) needSwap = true;\n            else if (arr[j].priority == arr[j + 1].priority && arr[j].duration > arr[j + 1].duration) needSwap = true;\n            if (needSwap) {\n                PrintTask t = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = t;\n            }\n        }\n    }\n}\n\n// ---------- 以下是测试与 4 台机器调度模拟（不用改） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    PrintTask tasks[64];\n    for (int i = 0; i < n; i++) {\n        char tmp[8];\n        cin >> tmp >> tasks[i].priority >> tasks[i].duration;\n        copyStr(tasks[i].name, tmp);\n    }\n    sortTasks(tasks, n);\n    for (int i = 0; i < n; i++) {\n        cout << tasks[i].name << \" \" << tasks[i].priority << \" \" << tasks[i].duration << endl;\n    }\n    int finish[4] = {0, 0, 0, 0};\n    int sumC = 0;\n    for (int i = 0; i < n; i++) {\n        int k = 0;\n        for (int j = 1; j < 4; j++) if (finish[j] < finish[k]) k = j;\n        finish[k] += tasks[i].duration;\n        sumC += finish[k];\n    }\n    int mx = finish[0];\n    for (int j = 1; j < 4; j++) if (finish[j] > mx) mx = finish[j];\n    cout << \"T \" << mx << \" \" << sumC << endl;\n    return 0;\n}\n"
 },
 "e03": {
  "tips": [
   "parsePacket 先按题面规则验证合法性：帧头帧尾、长度、校验和/字段格式，一项不符返回 false；合法才填结构体字段并返回 true。",
   "多字节十进制数用循环累加 value = value*10 + (s[pos]-'0') 解析；错误码字段不是规定的无错标识时写入 err 字段并设置对应 state；注意 rpm 两位整数、temp 一位小数的显示由框架负责还是你要控制，以样例为准。"
  ],
  "ref": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nstruct MachineData {\n    double rpm;      // 转速（转/分钟）\n    double temp;     // 温度\n    char err[4];     // 错误码（3 个字符 + 结束符）\n    int time10;      // 时间戳对应的 0.1 秒数值（如 15065 表示 1506.5 秒）\n    char state;      // 'R' 运行 / 'S' 停机\n};\n\n// raw 是以 '\\n' 结尾的字符串。合法返回 true 并写入 data；非法返回 false（不要提前写 data）\nbool tryParseData(const char *raw, MachineData &data)\n{\n    // >>> 在这里写报文解析与校验\n    int len = 0;\n    while (raw[len] != 0) len++;\n    if (len != 25 || raw[24] != '\\n') return false;\n    if (raw[6] != ',' || raw[11] != ',' || raw[15] != ',' || raw[22] != ',') return false;\n    for (int i = 0; i < 6; i++) if (raw[i] < '0' || raw[i] > '9') return false;\n    for (int i = 7; i < 11; i++) if (raw[i] < '0' || raw[i] > '9') return false;\n    bool dash = true, alpha = true;\n    for (int i = 12; i < 15; i++) {\n        if (raw[i] != '-') dash = false;\n        if (raw[i] < 'A' || raw[i] > 'Z') alpha = false;\n    }\n    if (!dash && !alpha) return false;\n    int ts = 0;\n    for (int i = 16; i < 22; i++) {\n        char c = raw[i];\n        int d = -1;\n        if (c >= '0' && c <= '9') d = c - '0';\n        else if (c >= 'A' && c <= 'F') d = c - 'A' + 10;\n        else if (c >= 'a' && c <= 'f') d = c - 'a' + 10;\n        if (d < 0) return false;\n        ts = ts * 16 + d;\n    }\n    char st = raw[23];\n    if (st != 'R' && st != 'S') return false;\n\n    int rInt = 0, rDec = 0, tInt = 0;\n    for (int i = 0; i < 4; i++) rInt = rInt * 10 + (raw[i] - '0');\n    for (int i = 4; i < 6; i++) rDec = rDec * 10 + (raw[i] - '0');\n    for (int i = 7; i < 10; i++) tInt = tInt * 10 + (raw[i] - '0');\n    data.rpm = rInt + rDec / 100.0;\n    data.temp = tInt + (raw[10] - '0') / 10.0;\n    data.err[0] = raw[12]; data.err[1] = raw[13]; data.err[2] = raw[14]; data.err[3] = 0;\n    data.time10 = ts;\n    data.state = st;\n    return true;\n    return false;\n}\n\n// ---------- 以下是测试主程序（不用改；自动给每行输入补上 '\\n'） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        char buf[128], raw[132];\n        cin >> buf;\n        int k = 0;\n        while (buf[k] != 0 && k < 120) { raw[k] = buf[k]; k++; }\n        raw[k] = '\\n';\n        raw[k + 1] = 0;\n        MachineData d;\n        bool ok = tryParseData(raw, d);\n        if (!ok) {\n            cout << \"ERR\" << endl;\n        } else {\n            cout << fixed << setprecision(2) << d.rpm << \" \" << setprecision(1) << d.temp << \" \"\n                 << d.err << \" \" << d.time10 << \" \" << d.state << endl;\n        }\n    }\n    return 0;\n}\n"
 },
 "e04": {
  "tips": [
   "用递归写 match(s, p)：遇到普通字符或 '?' 就同时往后走一格递归；遇到 '*' 时尝试两种分支——星号不匹配任何字符（match(s, p+1)）或星号吃掉一个字符（match(s+1, p)），两个结果取或。",
   "递归出口：p 到结尾（'\\0'）时 s 也到结尾才 true；若 s 到结尾了但 p 还剩字符，只有剩下的全是 '*' 才 true。判题不会传空指针，别写 s==NULL 判断（离线不支持）。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n// 比较 str1、str2 开始处最多 compareLength 个字符是否全等\nbool equal(const char *str1, const char *str2, int compareLength)\n{\n    // >>> 在这里写 equal（遇到 '\\0' 要及时返回，别越界）\n    if (compareLength <= 0) return true;\n    for (int i = 0; i < compareLength; i++) {\n        char c1 = str1[i], c2 = str2[i];\n        if (c1 != c2) return false;\n        if (c1 == '\\0') return true;\n    }\n    return true;\n    return false;\n}\n\n// 通配符匹配：'*' 匹配 0 个或多个任意字符（本关输入不含 NULL 指针，请勿写 NULL 判空）\nbool match(const char *str, const char *pattern)\n{\n    // >>> 在这里写 match（可用递归，调用上面的 equal）\n    if (*pattern == '\\0') return *str == '\\0';\n    if (*pattern == '*') {\n        if (match(str, pattern + 1)) return true;\n        if (*str != '\\0') return match(str + 1, pattern);\n        return false;\n    }\n    return (*str == *pattern) && match(str + 1, pattern + 1);\n    return false;\n}\n\n// ---------- 以下是测试主程序（不用改；'#' 代表空字符串） ----------\nint main()\n{\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        char kind, a[128], b[128];\n        int len = 0;\n        cin >> kind >> a;\n        if (kind == 'E') cin >> b >> len;\n        else cin >> b;\n        char *sa = a;\n        char *sb = b;\n        char emptyA[8];\n        char emptyB[8];\n        emptyA[0] = 0;\n        emptyB[0] = 0;\n        if (a[0] == '#' && a[1] == 0) { emptyA[0] = 0; sa = emptyA; }\n        if (b[0] == '#' && b[1] == 0) { emptyB[0] = 0; sb = emptyB; }\n        bool ok = false;\n        if (kind == 'E') ok = equal(sa, sb, len);\n        else ok = match(sa, sb);\n        if (ok) cout << \"YES\" << endl;\n        else cout << \"NO\" << endl;\n    }\n    return 0;\n}\n"
 },
 "e05": {
  "tips": [
   "分类标准按题意：质量或直径超出常量边界的硬币先排除；其余按到两个中心的距离（质量差与直径差加权/分别比较，按题面规则）分到较近的一类。",
   "关键：中心要「跨轮迭代更新」——每轮分完类后用这一轮两类各自硬币的均值更新 c1、d1 和 c2、d2，并保留到下一轮；不要在循环开头把中心重置回最初的 m1,d1,m2,d2，试卷印错的公式会让中心不动。"
  ],
  "ref": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 安全性检查边界（对应试卷中“代码中已经对边界进行了定义”）：超出闭区间即判为不合理杂物\nconst double MASS_MIN = 2.0;\nconst double MASS_MAX = 8.0;\nconst double DIAM_MIN = 1.8;\nconst double DIAM_MAX = 3.0;\n\n// 参数：masses/diams 为质量(克)和直径(厘米)，labels 为输出标签，centers 为输出中心：\n//   centers[0],centers[1] = 类别1最终中心的(质量,直径)；centers[2],centers[3] = 类别2的\n// 规则（本关约定，便于统一判分）：\n// 1. 初始中心：类别 1 取合理硬币中质量最小者，类别 2 取合理硬币中质量最大者（初始数量记 0）。\n// 2. 每一轮顺序遍历所有硬币：不合理 -> labels[i] = -1 并直接处理下一个；\n//    合理 -> 距离平方=(质量差)^2+(直径差)^2，距离小者归入该类（相等归类别 1）；\n//    归入后实时更新中心并令该类数量+1。\n// 3. 下一轮沿用本轮算出的新中心继续迭代；若一轮结束后 labels 与上一轮完全一样（或满 50 轮），停止，\n//    最后把最终中心写进 centers。\n// 正确更新公式：新中心 = (旧中心 * 类别已有数量 + 当前硬币对应数值) / (类别已有数量 + 1)\nvoid coinClustering(double masses[], double diams[], int labels[], int n, double centers[])\n{\n    // >>> 在这里写聚类主体\n    int i1 = -1, i2 = -1;\n    for (int i = 0; i < n; i++) {\n        bool ok = masses[i] >= MASS_MIN && masses[i] <= MASS_MAX &&\n                  diams[i] >= DIAM_MIN && diams[i] <= DIAM_MAX;\n        if (ok) {\n            if (i1 < 0 || masses[i] < masses[i1]) i1 = i;\n            if (i2 < 0 || masses[i] > masses[i2]) i2 = i;\n        }\n    }\n    if (i1 < 0 || i2 < 0) return;\n    double m1 = masses[i1], d1 = diams[i1], m2 = masses[i2], d2 = diams[i2];\n    int prev[200];\n    for (int i = 0; i < n; i++) prev[i] = -2;\n    bool changed = true;\n    int round = 0;\n    while (changed && round < 50) {\n        round++;\n        for (int i = 0; i < n; i++) prev[i] = labels[i];\n        int c1 = 0, c2 = 0;\n        for (int i = 0; i < n; i++) {\n            bool ok = masses[i] >= MASS_MIN && masses[i] <= MASS_MAX &&\n                      diams[i] >= DIAM_MIN && diams[i] <= DIAM_MAX;\n            if (!ok) { labels[i] = -1; continue; }\n            double dist1 = (masses[i] - m1) * (masses[i] - m1) + (diams[i] - d1) * (diams[i] - d1);\n            double dist2 = (masses[i] - m2) * (masses[i] - m2) + (diams[i] - d2) * (diams[i] - d2);\n            if (dist1 <= dist2) {\n                labels[i] = 1;\n                m1 = (m1 * c1 + masses[i]) / (c1 + 1);\n                d1 = (d1 * c1 + diams[i]) / (c1 + 1);\n                c1++;\n            } else {\n                labels[i] = 2;\n                m2 = (m2 * c2 + masses[i]) / (c2 + 1);\n                d2 = (d2 * c2 + diams[i]) / (c2 + 1);\n                c2++;\n            }\n        }\n        changed = false;\n        for (int i = 0; i < n; i++) if (prev[i] != labels[i]) changed = true;\n    }\n    centers[0] = m1; centers[1] = d1;\n    centers[2] = m2; centers[3] = d2;\n}\n\n// ---------- 以下是模拟数据生成与检验（不用改） ----------\nint main()\n{\n    int seed;\n    cin >> seed;\n    unsigned long state = (unsigned long)seed * 1103515245UL + 12345UL;\n    const int N = 100;\n    double masses[N], diams[N], realKind[N];\n    int labels[N];\n    double centers[4];\n    for (int i = 0; i < N; i++) labels[i] = 0;\n    // 前 40 个模拟 5 角（约 3.80g / 2.05cm），41~90 为 1 元（约 6.10g / 2.50cm），91~100 为杂物\n    for (int i = 0; i < N; i++) {\n        state = state * 1664525UL + 1013904223UL;\n        double r1 = ((state >> 16) % 1000) / 1000.0 - 0.5; // -0.5~0.5\n        state = state * 1664525UL + 1013904223UL;\n        double r2 = ((state >> 16) % 1000) / 1000.0 - 0.5;\n        if (i < 40) { masses[i] = 3.80 + r1 * 0.14; diams[i] = 2.05 + r2 * 0.04; realKind[i] = 1; }\n        else if (i < 90) { masses[i] = 6.10 + r1 * 0.16; diams[i] = 2.50 + r2 * 0.05; realKind[i] = 2; }\n        else {\n            masses[i] = (i % 2 == 0) ? 0.4 + i * 0.02 : 11.5 + r1; // 明显超出质量边界\n            diams[i] = (i % 2 == 0) ? 1.0 : 3.6;                 // 直径也超界\n            realKind[i] = 0;\n        }\n    }\n    // 确定性打乱顺序\n    for (int i = N - 1; i > 0; i--) {\n        state = state * 1664525UL + 1013904223UL;\n        int j = (int)((state >> 16) % (i + 1));\n        double tm = masses[i]; masses[i] = masses[j]; masses[j] = tm;\n        double td = diams[i]; diams[i] = diams[j]; diams[j] = td;\n        double tr = realKind[i]; realKind[i] = realKind[j]; realKind[j] = tr;\n    }\n\n    coinClustering(masses, diams, labels, N, centers);\n\n    // 理想中心（5角 / 1元 的真实均值）\n    double m5sum = 0, d5sum = 0, m1sum = 0, d1sum = 0;\n    for (int i = 0; i < N; i++) {\n        if (realKind[i] == 1) { m5sum += masses[i]; d5sum += diams[i]; }\n        else if (realKind[i] == 2) { m1sum += masses[i]; d1sum += diams[i]; }\n    }\n    m5sum /= 40; d5sum /= 40; m1sum /= 50; d1sum /= 50;\n\n    for (int i = 0; i < N; i++) {\n        if (realKind[i] == 0 && labels[i] != -1) { cout << \"FAIL junk\" << endl; return 0; }\n        if (realKind[i] == 1 && labels[i] != 1) { cout << \"FAIL label5\" << endl; return 0; }\n        if (realKind[i] == 2 && labels[i] != 2) { cout << \"FAIL label1\" << endl; return 0; }\n    }\n    if (fabs(centers[0] - m5sum) > 0.015 || fabs(centers[1] - d5sum) > 0.004) {\n        cout << \"FAIL center1\" << endl; return 0;\n    }\n    if (fabs(centers[2] - m1sum) > 0.015 || fabs(centers[3] - d1sum) > 0.004) {\n        cout << \"FAIL center2\" << endl; return 0;\n    }\n    cout << \"PASS\" << endl;\n    return 0;\n}\n"
 },
 "e06": {
  "tips": [
   "对每个输出位置 (x', y') 反算它对应原图哪个像素（绕中心旋转 -θ 的坐标变换，偏移加上原图中心），取整后落在原图范围内就取原灰度，否则填背景灰度（索引 0）。",
   "亮度增强在灰度索引上做：新索引 = 原索引 + levelAdd，再截断到 [0, 9]（灰度字符共 10 级，第 0 个是空格），输出时从 grayScaleChars 取字符打印 20 行。"
  ],
  "ref": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// 10 级灰度字符（下标 0 的空格代表背景色）\nconst char grayScaleChars[] = \" .:-=+*#%@\";\nconst int grayScaleSize = 10;\nconst int IMG_W = 32;\nconst int IMG_H = 20;\n\nvoid rotateImage(const char* oldImage, int oldW, int oldH, char* newImage, int newW, int newH,\n    const char* grayScale, int grayScaleSize, double angle)\n{\n    // angle 为弧度制，逆时针为正。取整严格用试卷公式 (int)(x + 0.5)，越界设为背景字符 ' '\n    // >>> 在这里写旋转\n    double cxOld = (oldW - 1) / 2.0, cyOld = (oldH - 1) / 2.0;\n    double cxNew = (newW - 1) / 2.0, cyNew = (newH - 1) / 2.0;\n    for (int yNew = 0; yNew < newH; yNew++) {\n        for (int xNew = 0; xNew < newW; xNew++) {\n            double dx = xNew - cxNew, dy = yNew - cyNew;\n            double ox = cxOld + (dx * cos(angle) - dy * sin(angle));\n            double oy = cyOld + (dx * sin(angle) + dy * cos(angle));\n            int ix = (int)(ox + 0.5), iy = (int)(oy + 0.5);\n            if (ix >= 0 && ix < oldW && iy >= 0 && iy < oldH) newImage[yNew * newW + xNew] = oldImage[iy * oldW + ix];\n            else newImage[yNew * newW + xNew] = ' ';\n        }\n    }\n}\n\nvoid enhanceBrightness(char* image, int width, int height, const char* grayScale, int grayScaleSize, int level)\n{\n    // 每个像素等级 +level（可正可负），截断到 [0, grayScaleSize - 1]\n    // >>> 在这里写亮度调整\n    for (int i = 0; i < width * height; i++) {\n        int lv = -1;\n        for (int k = 0; k < grayScaleSize; k++) if (grayScale[k] == image[i]) { lv = k; break; }\n        if (lv < 0) continue;\n        lv += level;\n        if (lv < 0) lv = 0;\n        if (lv >= grayScaleSize) lv = grayScaleSize - 1;\n        image[i] = grayScale[lv];\n    }\n}\n\n// ---------- 以下是图像生成与输出（不用改） ----------\nint main()\n{\n    const double PI = acos(-1.0);\n    char oldImage[IMG_W * IMG_H];\n    // 生成渐变背景 + 左上方向亮块图案，便于肉眼看出旋转方向与角度是否正确\n    for (int y = 0; y < IMG_H; y++) {\n        for (int x = 0; x < IMG_W; x++) {\n            int lv = (x + y) % grayScaleSize;\n            if (x < 10 && y < 5) lv = 9;          // 左上角高亮块\n            else if (x > 24 && y < 3) lv = 7;     // 右上角次高亮块\n            oldImage[y * IMG_W + x] = grayScaleChars[lv];\n        }\n    }\n\n    int deg, levelAdd;\n    cin >> deg >> levelAdd;\n    double angle = deg * PI / 180.0;\n\n    char newImage[IMG_W * IMG_H];\n    for (int i = 0; i < IMG_W * IMG_H; i++) newImage[i] = ' ';\n\n    rotateImage(oldImage, IMG_W, IMG_H, newImage, IMG_W, IMG_H, grayScaleChars, grayScaleSize, angle);\n    enhanceBrightness(newImage, IMG_W, IMG_H, grayScaleChars, grayScaleSize, levelAdd);\n\n    for (int y = 0; y < IMG_H; y++) {\n        for (int x = 0; x < IMG_W; x++) cout << newImage[y * IMG_W + x];\n        cout << endl;\n    }\n    return 0;\n}\n"
 },
 "l01": {
  "tips": [
   "先用一个循环把 p1[0]~p1[5] 累加到 double sum，平均值是 sum / 6（N 是 6，除出来自动是小数）。",
   "第二个循环判断 p1[i] < avg：成立就写 p2[blen] = p1[i]; blen++;，否则写 p3[clen] = p1[i]; clen++;，最后 return avg;。"
  ],
  "ref": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\n#define N 6\n\ndouble f(int *p1, int *p2, int *p3, int &blen, int &clen)\n{\n    double sum = 0;\n    for (int i = 0; i < N; i++) sum += p1[i];\n    double avg = sum / N;\n    blen = 0;\n    clen = 0;\n    for (int i = 0; i < N; i++)\n    {\n        if (p1[i] < avg) p2[blen++] = p1[i];\n        else p3[clen++] = p1[i];\n    }\n    return avg;\n}\n\nint main()\n{\n    int arr[N], b[N], c[N];\n    int blen = 0, clen = 0;\n    for (int i = 0; i < N; i++) cin >> arr[i];\n    double avg = f(arr, b, c, blen, clen);\n    cout << fixed << setprecision(4) << avg << endl;\n    cout << \"b:\";\n    for (int i = 0; i < blen; i++) cout << ' ' << b[i];\n    cout << endl;\n    cout << \"c:\";\n    for (int i = 0; i < clen; i++) cout << ' ' << c[i];\n    cout << endl;\n    return 0;\n}"
 },
 "l02": {
  "tips": [
   "外层循环只走 i < M/2（0 和 1），内层循环 j 从 0 到 N-1。",
   "判断奇数用 if (p[i][j] % 2 != 0)（这样负奇数也能判对），满足时先写 p[M - 1 - i][j] = p[i][j]; 再把 p[i][j] = 0;，顺序不能反。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\n#define M 5\n#define N 7\n\nvoid movedata(int p[M][N])\n{\n    for (int i = 0; i < M / 2; i++)\n        for (int j = 0; j < N; j++)\n            if (p[i][j] % 2 != 0)\n            {\n                p[M - 1 - i][j] = p[i][j];\n                p[i][j] = 0;\n            }\n}\n\nint main()\n{\n    int a[M][N];\n    for (int i = 0; i < M; i++)\n        for (int j = 0; j < N; j++)\n            cin >> a[i][j];\n    movedata(a);\n    for (int i = 0; i < M; i++)\n    {\n        for (int j = 0; j < N; j++)\n        {\n            if (j) cout << ' ';\n            cout << a[i][j];\n        }\n        cout << endl;\n    }\n    return 0;\n}"
 },
 "l03": {
  "tips": [
   "IsValidTel 里写 for (int j = 2; j <= 10; j++) sum += a[start + j];，返回 sum % 256 == a[start + 11] ? 1 : 0;（注意比较的是 a[start + 11]）。",
   "TelToWord 返回 a[start + 9] * 256 + a[start + 8];，别乘反了：下标 9 是高字节。main 里找到有效帧后 i += 12、失败只 i++ 的逻辑已经写好。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nint IsValidTel(int a[], int start)\n{\n    int sum = 0;\n    for (int j = 2; j <= 10; j++) sum += a[start + j];\n    return sum % 256 == a[start + 11] ? 1 : 0;\n}\n\nint TelToWord(int a[], int start)\n{\n    return a[start + 9] * 256 + a[start + 8];\n}\n\nint main()\n{\n    int n, a[1000];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int k = 0;\n    for (int i = 0; i + 12 <= n; )\n    {\n        if (a[i] == 0x06 && a[i + 1] == 0x00 && IsValidTel(a, i))\n        {\n            k++;\n            cout << \"测量值\" << k << \": \" << TelToWord(a, i) << endl;\n            i += 12;\n        }\n        else i++;\n    }\n    if (k == 0) cout << \"没有返回有效测量值\" << endl;\n    return 0;\n}"
 },
 "l04": {
  "tips": [
   "最大公约数用辗转相除法：while (b != 0) { int t = a % b; a = b; b = t; } 循环结束时 a 就是最大公约数。",
   "output 用两层循环 for (int i = 0; i < 4; i++) 和 for (int j = 0; j < 3; j++)，j > 0 时先输出空格，内层结束后 cout << endl;。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nint gys(int a, int b)\n{\n    while (b != 0)\n    {\n        int t = a % b;\n        a = b;\n        b = t;\n    }\n    return a;\n}\n\nvoid output(int p[][3])\n{\n    for (int i = 0; i < 4; i++)\n        cout << p[i][0] << ' ' << p[i][1] << ' ' << p[i][2] << endl;\n}\n\nint main()\n{\n    int a[4][3];\n    for (int i = 0; i < 4; i++)\n    {\n        cin >> a[i][0] >> a[i][1];\n        a[i][2] = gys(a[i][0], a[i][1]);\n    }\n    output(a);\n    return 0;\n}"
 },
 "l05": {
  "tips": [
   "用 for (int i = 0; str[i] != '\\0'; i++) 遍历字符串，int c = str[i];。大写字母满足 c >= 'A' && c <= 'Z'，小写同理，两类基准要分开写。",
   "Encode 大写写法：c = (c - 'A' + n) % 26 + 'A';，输出用 cout << (char)c;。Decode 把 + n 改成 - n 并把模运算改成 (c - 'A' - n + 26) % 26 防止负数。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nvoid Encode(const char *str, int n)\n{\n    n = n % 26;\n    for (int i = 0; str[i] != '\\0'; i++)\n    {\n        int c = str[i];\n        if (c >= 'A' && c <= 'Z') c = (c - 'A' + n) % 26 + 'A';\n        else if (c >= 'a' && c <= 'z') c = (c - 'a' + n) % 26 + 'a';\n        cout << (char)c;\n    }\n}\n\nvoid Decode(const char *str, int n)\n{\n    n = n % 26;\n    for (int i = 0; str[i] != '\\0'; i++)\n    {\n        int c = str[i];\n        if (c >= 'A' && c <= 'Z') c = (c - 'A' - n + 26) % 26 + 'A';\n        else if (c >= 'a' && c <= 'z') c = (c - 'a' - n + 26) % 26 + 'a';\n        cout << (char)c;\n    }\n}\n\nint main()\n{\n    int n;\n    cin >> n;\n    char s[1000], t[1000];\n    cin.getline(s, 1000);\n    cin.getline(s, 1000);\n    cin.getline(t, 1000);\n    Encode(s, n);\n    cout << endl;\n    Decode(t, n);\n    cout << endl;\n    return 0;\n}"
 },
 "l06": {
  "tips": [
   "双指针 i、j 分别指向 x、y 当前位置：当 i 或 j 越界时直接取另一边剩下的值 v，都没越界时 v 取两者较小值，写入 z[n++] = v（只写一次）。",
   "写完 v 后用两个 while 把两边所有等于 v 的元素都跳过：while (i < nx && x[i] == v) i++; while (j < ny && y[j] == v) j++;，外层用 while (i < nx || j < ny)。"
  ],
  "ref": "#include <iostream>\nusing namespace std;\n\nint combine(int x[], int nx, int y[], int ny, int z[])\n{\n    int i = 0, j = 0, n = 0, v;\n    while (i < nx || j < ny)\n    {\n        if (i == nx) v = y[j];\n        else if (j == ny) v = x[i];\n        else v = (x[i] < y[j]) ? x[i] : y[j];\n        z[n++] = v;\n        while (i < nx && x[i] == v) i++;\n        while (j < ny && y[j] == v) j++;\n    }\n    return n;\n}\n\nvoid Output(const int *p, int n)\n{\n    for (int i = 0; i < n; ++i)\n    {\n        if (i) cout << ' ';\n        cout << p[i];\n    }\n    cout << endl;\n}\n\nint main()\n{\n    int nx, ny, x[200], y[200], z[400];\n    cin >> nx;\n    for (int i = 0; i < nx; i++) cin >> x[i];\n    cin >> ny;\n    for (int i = 0; i < ny; i++) cin >> y[i];\n    int nz = combine(x, nx, y, ny, z);\n    cout << nz << endl;\n    Output(z, nz);\n    return 0;\n}"
 }
};
