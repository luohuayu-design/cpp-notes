#include <iostream>
#include <iomanip>
#include <cmath>
#include <ctime>
#include <cstdlib>

#define _PI_       3.14159265358979323846
#define EPSILON    1e-8

using namespace std;

// 内部反正切函数，仅供 fullArctan 调用
// 注意：此函数被设计为仅处理 x 在 [0, 1] 区间，调用者需保证这一点。
double arctanInner(double x) {
    // 任务1：实现此函数
    // 1. TODO：实现快速判断：如果x为0，直接返回0。（健壮性）
    
    
    
    // 2. 检查输入范围：如果 x > 1 + 1e-12 (留一点容差)，或 x < 0，
    //    属于异常输入，框架已写好异常抛出语句，你无需修改，但要理解它。
    if (x > 1.0 + 1e-12 || x < 0) {
        throw "无效输入: arctanInner 仅接受 0 <= x <= 1";
    }    
    
    // 3. TODO：利用泰勒级数展开计算 arctan(x) for x <= 1.
    //
    //    arctan(x) = x - x^3/3 + x^5/5 - x^7/7 + ...
    //
    //    请计算每一项并累加
    //    优化：每一项计算时，可以利用前一项。显然计算x^7，
    //          只要在前一项x ^ 3的基础上乘以x的平方即可。
    //          注意，注解中“^”是次方，但是C++没有次方运
    //          算符，用x * x表示平法即可
    //    迭代终止条件：fabs(当前项) < x * EPSILON
    //    注意，继续循环的条件是相反的
    
    double sum = 0;        //累加
    
    
    return sum; 
}

// 工程用四象限反正切函数
double fullArctan(double y, double x) {
    // 任务2：实现此函数
    // 目标：计算点(x, y)的幅角，范围 (-π, π]
    
    // ----------------------------------------
    // 步骤A - 步骤G，请自行合理排序并实现        
    // ----------------------------------------
    // 注：π定义在宏“_PI_”中
    
    // A. 求基数，四个象限的情况，都可以从这个基数拓展（已实现）
    double baseValue = fabs(y) < fabs(x) ? 
                       arctanInner(fabs(y / x)) : 
                       _PI_ / 2 - arctanInner(fabs(x / y));
                       
    // B. 第一象限，直接返回基数（已实现）
    if (x > 0 && y > 0) return baseValue;                   
     
    // C. TODO: 第二象限的情况，返回 π - baseValue
 
    // D. TODO: 第三象限的情况，返回 baseValue - π
      
    // E. TODO: 第四象限的情况，返回 -baseValue    
 
    // F. TODO: 处理原点。当 x 和 y 均为 0 时，按工程惯例（参考
    //          MATLAB 的 atan2 函数），定义输出为 0。
    
    // G. TODO：判断在 x、y 轴的情况
    //          x 轴正方向 返回 0
    //          x 轴负方向 返回 π 
    //          y 轴正方向 返回 π/2
    //          y 轴负方向 返回-π/2


    return 0; // 以上所有情况均为返回的占位输出，可删去
}

/*
    精度与比较：在对四象限反正切函数的测试代码中，我们使用了
    差的绝对值小于EPSILON的方式来判断公式左右两边是否“相等”。
    为什么不能直接用“==”来判断两个double类型的值是否相等？
    请简要解释原因。

 答： 




*/



// ---------- 以下为学生无需修改的测试框架 ----------

bool testArctanInner() {
    cout << "\n========== 开始测试 arctanInner 函数 ==========\n";
    bool allPass = true;
    int testCount = 0;
    
    // 测试1: 等间隔测试
    cout << "\n1. 等间隔测试:\n";
    int dotTests = 10;
    for (int i = 0; i <= dotTests; i++) {
        double x = i / 10.0;  // 0 到 1 之间的等间隔数
        
        // 使用标准库的 atan2 作为参考
        double expected = atan(x);
        double actual = arctanInner(x);
        
        double diff = fabs(expected - actual);
        cout << fixed << setprecision(1);
        if (diff < EPSILON) {
            cout << "   √ 递增量 " << setw(3) << x << ": 角度匹配\n";
        } else {
            cout << "   × 递增量 " << setw(3) << x << ": 期望 "
                 << setprecision(15)
                 << expected << ", 得到 " << actual << "\n";
            allPass = false;
        }
        testCount++;
    }

    
    // 测试2: 随机点测试
    cout << "\n2. 随机点测试:\n";
    srand(static_cast < unsigned int > (time(nullptr)));
    int randomTests = 10;
    for (int i = 0; i < randomTests; i++) {
        double x = (rand() % 1000) / 1000.0;  // 0 到 1 之间的随机数
        
        // 使用标准库的 atan2 作为参考
        double expected = atan(x);
        double actual = arctanInner(x);
        
        double diff = fabs(expected - actual);
        cout << fixed << setprecision(4);
        if (diff < EPSILON) {
            cout << "   √ 随机数 " << setw(6) << x << ": 角度匹配\n";
        } else {
            cout << "   × 随机数 " << setw(6) << x << ": 期望 "
                 << setprecision(15)
                 << expected << ", 得到 " << actual << "\n";
            allPass = false;
        }
        testCount++;
    }
    
    cout << "\n========== 完成 arctanInner 函数测试 ==========\n";
    cout << "测试总数: " << testCount << ", 通过: " << (allPass ? "全部" : "部分") << "\n";
    
    return allPass;
}



bool testFullArctan() {
    cout << "\n========== 开始测试 fullArctan 函数 ==========\n";
    bool allPass = true;
    int testCount = 0;
    
    cout << fixed << setprecision(15);
    
    // 测试1: 特殊点测试
    cout << "1. 特殊点测试:\n";
    
    // 原点
    double result = fullArctan(0.0, 0.0);
    if (fabs(result) < EPSILON) {
        cout << "   √ 原点  (0, 0): 角度 = 0.0\n";
    } else {
        cout << "   × 原点  (0, 0): 期望 0.0, 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 正x轴
    result = fullArctan(0.0, 1.0);
    if (fabs(result - atan2(0.0, 1.0)) < EPSILON) {
        cout << "   √ 正x轴 (1, 0): 角度 = 0.0\n";
    } else {
        cout << "   × 正x轴 (1, 0): 期望 0.0, 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 正y轴
    result = fullArctan(1.0, 0.0);
    if (fabs(result - atan2(1.0, 0.0)) < EPSILON) {
        cout << "   √ 正y轴 (0, 1): 角度 = π/2\n";
    } else {
        cout << "   × 正y轴 (0, 1): 期望 " << atan2(1.0, 0.0) << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 负y轴
    result = fullArctan(-1.0, 0.0);
    if (fabs(result - atan2(-1.0, 0.0)) < EPSILON) {
        cout << "   √ 负y轴 (0,-1): 角度 =-π/2\n";
    } else {
        cout << "   × 负y轴 (0,-1): 期望 " << atan2(-1.0, 0.0) << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 负x轴
    result = fullArctan(0.0, -1.0);
    if (fabs(result - atan2(0.0, -1.0)) < EPSILON) {
        cout << "   √ 负x轴 (-1,0): 角度 = π\n";
    } else {
        cout << "   × 负x轴 (-1,0): 期望 " << atan2(-1.0, 0.0) << ",得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 测试2: 象限边界测试
    cout << "\n2. 象限边界测试:\n";
    
    // 第一象限边界
    result = fullArctan(1.0, 1.0);
    if (fabs(result - atan2(1.0, 1.0)) < EPSILON) {
        cout << "   √ 第一象限 ( 1, 1): 角度 =  π/4\n";
    } else {
        cout << "   × 第一象限 ( 1, 1): 期望 " << atan2(1.0, 1.0)  << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 第二象限边界
    result = fullArctan(1.0, -1.0);
    if (fabs(result - atan2(1.0, -1.0)) < EPSILON) {
        cout << "   √ 第二象限 (-1, 1): 角度 = 3π/4\n";
    } else {
        cout << "   × 第二象限 (-1, 1): 期望 " << atan2(1.0, -1.0) << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 第三象限边界
    result = fullArctan(-1.0, -1.0);
    if (fabs(result - atan2(-1.0, -1.0)) < EPSILON) {
        cout << "   √ 第三象限 (-1,-1): 角度 =-3π/4\n";
    } else {
        cout << "   × 第三象限 (-1,-1): 期望 " << atan2(-1.0, -1.0) << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 第四象限边界
    result = fullArctan(-1.0, 1.0);
    if (fabs(result - atan2(-1.0, 1.0)) < EPSILON)  {
        cout << "   √ 第四象限 ( 1,-1): 角度 = -π/4\n";
    } else {
        cout << "   × 第四象限 ( 1,-1): 期望 " << atan2(-1.0, 1.0) << ", 得到 " << result << "\n";
        allPass = false;
    }
    testCount++;
    
    // 测试3: 随机点测试
    cout << "\n3. 随机点测试:\n";
    srand(static_cast < unsigned int > (time(nullptr)));
    int randomTests = 10;
    for (int i = 0; i < randomTests; i++) {
        double a = (rand() % 1999 - 999) / 100.0;  // -10 到 10 之间的随机数
        double b = (rand() % 1999 - 999) / 100.0;  // -10 到 10 之间的随机数
        
        // 跳过接近原点的点
        if (fabs(a) < 0.1 && fabs(b) < 0.1) continue;
        
        // 使用标准库的 atan2 作为参考
        double expected = atan2(b, a);
        double actual = fullArctan(b, a);
        
        // 处理周期性问题：当差值接近 2π 时，调整比较
        double diff = fabs(actual - expected);
        if (diff > _PI_) {
            diff = fabs(2.0 * _PI_ - diff);
        }
        
        
        cout << fixed << setprecision(2);
        if (diff < EPSILON) {
            cout << "   √ 随机点 (" << setw(5) << a << "," << setw(5) << b << "): 角度匹配\n";
        } else {
            cout << "   × 随机点 (" << setw(5) << a << "," << setw(5) << b << "): 期望 "
                 << setprecision(15)
                 << expected << ", 得到 " << actual << "\n";
            allPass = false;
        }
        testCount++;
    }
    
    cout << "\n========== 完成 fullArctan 函数测试 ==========\n";
    cout << "测试总数: " << testCount << ", 通过: " << (allPass ? "全部" : "部分") << "\n";
    
    return allPass;
}


int main() {
    srand(static_cast < unsigned int > (time(nullptr)));
        
    cout << "====== 极角探秘：四象限反正切的数值验证 ======\n";
    
    bool funcTestPass1 = testArctanInner();  
    bool funcTestPass2 = testFullArctan();

    
    if (funcTestPass1) {
        cout << "\n恭喜！你的 arctanInner 函数通过了所有测试。\n";
    } else {
        cout << "\n错误：arctanInner 函数未能通过部分测试。\n";
    }
    
    if (funcTestPass2) {
        cout << "\n恭喜！你的 fullArctan 函数通过了所有测试。\n";
    } else {
        cout << "\n错误：fullArctan 函数未能通过部分测试。\n";
    }
    
    return 0;
} 