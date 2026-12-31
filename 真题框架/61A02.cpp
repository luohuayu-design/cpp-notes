#include <iostream>
#include <cstring>
#include <vector>
#include <queue>
#include <iomanip>


using namespace std;

// 打印任务结构体
struct Task {
    int priority;   // 优先级，1-5，5最高
    int duration;   // 打印时间，10-900秒
    char name[8];   // 任务名称，固定长度不超过7字符
} ;

// 学生需要完成这个排序函数
void sortTasks(Task * tasks, int taskCount) {
    // TODO: 学生需要在这里实现排序函数
    // 注意：请对 tasks、taskCount 不合理输入的规避
    //       即对 tasks == nullptr 和 taskCount <= 0 进行检测并直接返回
    
    // 第一优先级：按优先级(priority)降序排列（优先级5 > 4 > 3 > 2 > 1）。
    // 第二优先级：当两个任务的优先级相同时，你可以自由选择是按照打印时间
    //             (duration)的"升序"还是"降序"来排列。
    // 目标：你选择的这个"次级规则"应能使"总完成时间"尽可能地短。
    
    // 提示：总时间最小化策略通常选择短任务优先，但在密集任务中却不一定
    //       要不两种都试试看，看结果再定论？
    
    // 请在这里编写你的排序代码
    
    
    
    
    
}

/*
   请回答以下问题：
   
   在你选择的排序策略（优先级相同则按duration升序 / 降序）下，为什么这种
   策略可能有助于减少所有任务的总完成时间？请用通俗的语言，结合“4 台打
   印机同时工作”这个条件来解释。
   
 答：






*/


// 检查排序结果是否符合优先级要求
void checkSorted(const Task * tasks, int n) {
    cout << "\n===== 排序正确性检查 =====" << endl;
    
    bool hasError = false;
    bool hasWarning = false;
    
    for (int i = 0; i < n - 1; i++) {
        // 检查第一优先级：优先级应非递增
        if (tasks[i].priority < tasks[i + 1].priority) {
            cout << "× 错误：第" << setw(2) << i + 1 << "个任务(" << tasks[i].name 
                 << "，优先级" << tasks[i].priority << ") 在 "
                 << "第" << setw(2) << i + 2 << "个任务(" << tasks[i + 1].name 
                 << "，优先级" << tasks[i + 1].priority << ") 之前" << endl;
            hasError = true;
        }
    }
    
    if (!hasError) {
        cout << "√ 第一优先级检查通过：所有任务按优先级降序排列" << endl;
    }
}

// 统计和输出任务分布信息
void printTaskDistribution(const Task * tasks, int n) {
    cout << "\n===== 任务统计表 =====" << endl;
    
    vector < int > countByPriority(6, 0);        // 索引1-5对应优先级1-5
    vector < int > totalTimeByPriority(6, 0);    // 各优先级总时间
    vector < int > minTimeByPriority(6, 1000);   // 各优先级最短时间
    vector < int > maxTimeByPriority(6, 0);      // 各优先级最长时间
    
    // 统计
    for (int i = 0; i < n; i++) {
        int p = tasks[i].priority;
        int d = tasks[i].duration;
        
        countByPriority[p]++;
        totalTimeByPriority[p] += d;
        if (d < minTimeByPriority[p]) minTimeByPriority[p] = d;
        if (d > maxTimeByPriority[p]) maxTimeByPriority[p] = d;
    }
    
    // 输出统计表
    cout << " 优先级 | 任务数 | 总时间(秒) | 平均时间 | 最短时间 | 最长时间" << endl;
    cout << "--------|--------|------------|----------|----------|----------" << endl;
    
    int totalTasks = 0;
    int totalTime = 0;
    
    for (int p = 5; p >= 1; p--) {  // 从高优先级到低优先级
        if (countByPriority[p] > 0) {
            double avg = (double)totalTimeByPriority[p] / countByPriority[p];
            cout << setw(5)  << p << "   | "
                 << setw(6)  << countByPriority[p] << " | "
                 << setw(10) << totalTimeByPriority[p] << " | "
                 << setw(8)  << fixed << setprecision(1) << avg << " | "
                 << setw(8)  << minTimeByPriority[p] << " | "
                 << setw(8)  << maxTimeByPriority[p] << endl;
            
            totalTasks += countByPriority[p];
            totalTime += totalTimeByPriority[p];
        }
    }
    
    // 输出总统计
    cout << "\n总计：" << totalTasks << "个任务，总打印时间：" << totalTime << "秒" << endl;
    cout << "理论最快完成时间：" << fixed << setprecision(1) << (double)totalTime / 4 << "秒" 
         << "（理想并行，无等待）" << endl;
}

// 调度模拟函数
int simulateScheduling(Task * tasks, int n) {
    cout << "\n===== 完整调度过程（4台打印机并行） =====" << endl;
    
    // 使用优先队列存储每台打印机的下一个空闲时间
    priority_queue < int, vector < int>, greater < int >> printers;
    
    // 初始化4台打印机，起始都空闲（时间为0）
    for (int i = 0; i < 4; i++) {
        printers.push(0);
    }
    
    int currentTime = 0;
    
    
    // 按排序顺序处理任务
    for (int i = 0; i < n; i++) {
        // 获取最早空闲的打印机
        int startTime = printers.top();
        printers.pop();
        
        // 将任务分配给这台打印机
        int endTime = startTime + tasks[i].duration;
        printers.push(endTime);
        
        // 更新当前时间（用于显示）
        if (startTime > currentTime) {
            currentTime = startTime;
        }
        
        // 输出分配信息
        cout << "时间 " << setw(4) << startTime << "-" << setw(4) << endTime << " 秒: " ;
        cout << "打印机执行任务 " << tasks[i].name;
        cout << " (优先级:" << setw(1) << tasks[i].priority << ", 耗时:" << setw(3) << tasks[i].duration << "秒)";
        cout << endl;
        
        // 每10个任务输出一次进度
        if ((i + 1) % 10 == 0 || i == n - 1) {
            cout << "已分配 " << i + 1 << "/" << n << " 个任务" << endl;
        }
    }
        
    // 找到最晚的完成时间
    int maxTime = 0;
    while (!printers.empty()) {
        maxTime = max(maxTime, printers.top());
        printers.pop();
    }
    
    return maxTime;
}

// 计算并比较性能
void comparePerformance(int actualTime, const Task * tasks, int n) {
    // 计算总打印时间
    int totalPrintTime = 0;
    for (int i = 0; i < n; i++) {
        totalPrintTime += tasks[i].duration;
    }
    
    // 理论最快时间（理想并行）
    double theoreticalMin = (double)totalPrintTime / 4;
    
    // 效率计算
    double efficiency = theoreticalMin / actualTime * 100;
    
    cout << "\n===== 性能比较 =====" << endl;
    cout << "  实际总完成时间：" << setw(6) << actualTime << " 秒" << endl;
    cout << "      总打印时间：" << setw(6) << totalPrintTime << " 秒" << endl;
    cout << "理论最快完成时间：" << setw(6) << fixed << setprecision(1) << theoreticalMin << " 秒" << endl;
    cout << "        并行效率：" << setw(6) << fixed << setprecision(1) << efficiency << " %" << endl;
    
    cout << endl;
    if (efficiency > 98) {
        cout << " √ 调度效率优秀（ > 98% ）" << endl;
    } else if (efficiency > 95) {
        cout << " △ 调度效率良好（95%-98%）" << endl;
    } else {
        cout << " × 调度效率一般（ < 95% ）" << endl;
    }
}

// 生成随机名称
void generateRandomName(char * name, int index) {
    sprintf(name, "task%03d", index);  // 生成类似 task001, task002 的名称
}

// 生成随机优先级（1-5）
int generateRandomPriority() {
    double rnd = rand() * 1.0 / RAND_MAX;
    // 使用非线性分布，使低优先级概率更高
    rnd = rnd * rnd * rnd;  // 三次方，使值更偏向0
    return (int)(rnd * 5 + 1);
}

// 生成随机打印时间（10-900秒）
int generateRandomDuration() {
    double rnd = rand() * 1.0 / RAND_MAX;
    // 使用非线性分布，使短时间任务概率更高
    rnd = rnd * rnd * rnd;  // 三次方，使值更偏向0
    return (int)(rnd * 891 + 10);  // 10 + (0到890)
}

int main() {
    const int TASK_COUNT = 100;
    
    Task * tasks = new Task[TASK_COUNT];
    
    // 生成100个随机任务    
    srand(100);  // 固化随机种子，确保每次运行结果一致
    
    for (int i = 0; i < TASK_COUNT; ++i) {
        generateRandomName(tasks[i].name, i);
        tasks[i].priority = generateRandomPriority();       
        tasks[i].duration = generateRandomDuration();
    }
    
    // 1. 输出任务统计表
    printTaskDistribution(tasks, TASK_COUNT);
    
    // 2. 学生需要调用sortTasks函数进行排序
    sortTasks(tasks, TASK_COUNT);
    
    // 3. 检查排序是否正确
    checkSorted(tasks, TASK_COUNT);
    
    // 4. 输出完整调度过程
    int totalTime = simulateScheduling(tasks, TASK_COUNT);
    
    // 5. 输出总时间，并和理论最快并行比较
    comparePerformance(totalTime, tasks, TASK_COUNT);
    
    delete[] tasks;
    return 0;
} 