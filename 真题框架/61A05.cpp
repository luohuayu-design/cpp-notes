#include <iostream>
#include <cmath>
#include <cstdlib>
#include <ctime>

using namespace std;

// 数据结构定义
#define NUM_COINS 100  // 硬币总数
#define MAX_ITERATIONS 100  // 最大迭代次数，防止无限循环

// 合理的硬币特征范围（根据实际情况定义）
const double MIN_MASS = 2.0;    // 最小质量(克)
const double MAX_MASS = 8.0;    // 最大质量(克)
const double MIN_DIAM = 1.5;    // 最小直径(厘米)
const double MAX_DIAM = 2.5;    // 最大直径(厘米)

// 函数声明
void coinClustering(const double mixesMasses[], const double mixesDiameters[], int labels[], int n);
void printResults(int labels[], double center1Mass, double center1Diam,
	double center2Mass, double center2Diam);
void printCoinInfo(int index, double mass, double diameter, int label);

// 核心分类函数 - 学生需要完成这个函数
void coinClustering(
	const double mixesMasses[],		// 输入：硬币质量数组
	const double mixesDiameters[],  // 输入：硬币直径数组
	int labels[],					// 输出：分类标签数组
	int count						// 硬币数量
) {
	// 示例代码结构 - 学生需要完善
	cout << "\n正在执行分类算法..." << endl;

	// 需要找到两个有效的硬币，不能选择无效数据
	double center1Mass = mixesMasses[0];	// 类别1中心质量
	double center1Diam = mixesDiameters[0];	// 类别1中心直径
	double center2Mass = mixesMasses[1];	// 类别2中心质量
	double center2Diam = mixesDiameters[1];	// 类别2中心直径

	int class1Count = 1;	// 类别1计数
	int class2Count = 1;	// 类别2计数

	// TODO: 步骤2 - 数据有效性检查
	// 提示：遍历所有硬币，对无效数据标记labels[i] = -1
	// 如果质量或直径超出合理范围，则视为无效数据
	/* 检查依靠：
	* 质量有效范围： MIN_MASS(2.0g) <= 质量 <= MAX_MASS(8.0g)
	* 直径有效范围：MIN_DIAM(1.5cm) <= 直径 <= MAX_DIAM(2.5cm)
	*/
	for (int i = 0; i < count; i++) {
		// if (质量无效) { labels[i] = -1; }
		// if (直径无效) { labels[i] = -1; }
	}


	// TODO: 步骤3 - 分类迭代
	// 提示：需要跟踪每一个硬币的分类是否变化
	/* 迭代过程：
		while (迭代次数 < 最大迭代次数) {
			a.遍历所有有效硬币
			b.计算每个硬币到两个中心的距离
				距离平方 = (质量差)平方 +(直径差)平方
			c.分配到距离更近的类别
			d.更新该类的中心点坐标
				新中心 = (旧中心×原数量 + 当前值) / (新数量)
			e.检查分类是否变化
			f.如果没有变化则break
		}
	*/





	//输出最终结果
	printResults(labels, center1Mass, center1Diam, center2Mass, center2Diam);

	cout << "分类算法完成！" << endl;
}

/*
问题回答：

	请你说一说，"分类没有变化"是如何实现的？你是否引入了新的储存空间来标记这种变化的发生？
	这个新的存储空间是否需要动态分配内存？又何时销毁？

答：

*/

// 主函数
int main() {
	srand(time(0));  // 设置随机种子

	// 生成模拟数据
	double mixesMasses[NUM_COINS];
	double mixesDiameters[NUM_COINS];
	int labels[NUM_COINS];  // 分类标签: -1=无效, 1=第一类, 2=第二类

	cout << "==============================================" << endl;
	cout << "     硬币智能分类器 - 自动配准系统" << endl;
	cout << "==============================================" << endl;

	// 生成测试数据（实际应用中从传感器读取）
	// 这里模拟两种硬币：5角（较小较轻）和1元（较大较重）
	cout << "\n生成测试数据..." << endl;
	for (int i = 0; i < NUM_COINS; i++) {
		// 随机分配为5角或1元
		if (rand() % 2 == 0) {
			// 5角硬币：质量3.8-4.2g，直径2.0-2.1cm
			mixesMasses[i] = 3.8 + (rand() % 41) / 100.0;  // 3.8-4.2
			mixesDiameters[i] = 2.0 + (rand() % 11) / 100.0;  // 2.0-2.1
		}
		else {
			// 1元硬币：质量6.0-6.5g，直径2.4-2.5cm
			mixesMasses[i] = 6.0 + (rand() % 51) / 100.0;  // 6.0-6.5
			mixesDiameters[i] = 2.4 + (rand() % 11) / 100.0;  // 2.4-2.5
		}
		labels[i] = 0;  // 初始化为未分类
	}

	// 添加一些噪声/无效数据
	mixesMasses[10] = 0.5;   // 太轻 - 应标记为无效
	mixesDiameters[10] = 1.0;
	mixesMasses[25] = 10.0;  // 太重 - 应标记为无效
	mixesDiameters[25] = 3.0;

	// 输出前10个样本数据
	cout << "\n前10个样本数据预览：" << endl;
	cout << "序号\t质量(g)\t直径(cm)\t状态" << endl;
	cout << "----------------------------------------------" << endl;
	for (int i = 0; i < 10; i++) {
		cout << i + 1 << "\t" << mixesMasses[i] << "\t" << mixesDiameters[i]
			<< "\t\t待分类" << endl;
	}

	// 执行分类算法
	cout << "\n开始分类分析..." << endl;
	coinClustering(mixesMasses, mixesDiameters, labels, NUM_COINS);

	// 输出统计信息
	cout << "\n处理完成！" << endl;

	return 0;
}



// 打印硬币信息
void printCoinInfo(int index, double mass, double diameter, int label) {
	const char* status;
	switch (label) {
	case -1: status = "无效数据"; break;
	case 1: status = "类别1"; break;
	case 2: status = "类别2"; break;
	default: status = "未分类"; break;
	}
	cout << index + 1 << "\t" << mass << "\t" << diameter << "\t\t" << status << endl;
}

// 打印最终结果
void printResults(int labels[], double center1Mass, double center1Diam,
	double center2Mass, double center2Diam) {

	int class1Count = 0;
	int class2Count = 0;
	for (int i = 0; i < NUM_COINS; i++) {
		if (labels[i] == 1) class1Count++;
		else if (labels[i] == 2) class2Count++;
	}

	cout << "\n==============================================" << endl;
	cout << "            分类结果统计" << endl;
	cout << "==============================================" << endl;

	cout << "\n分类中心信息：" << endl;
	cout << "类别1中心: 质量=" << center1Mass << "g, 直径=" << center1Diam << "cm" << endl;
	cout << "类别2中心: 质量=" << center2Mass << "g, 直径=" << center2Diam << "cm" << endl;

	cout << "\n分类统计：" << endl;
	cout << "类别1数量: " << class1Count << " 枚" << endl;
	cout << "类别2数量: " << class2Count << " 枚" << endl;
	int invalidCount = NUM_COINS - class1Count - class2Count;
	cout << "无效数据: " << invalidCount << " 枚" << endl;

	// 判断哪种硬币是5角，哪种是1元
	cout << "\n面值判断：" << endl;
	if (center1Mass < center2Mass && center1Diam < center2Diam) {
		cout << "类别1 可能为 5角硬币（较轻较小）" << endl;
		cout << "类别2 可能为 1元硬币（较重较大）" << endl;
	}
	else if (center1Mass > center2Mass && center1Diam > center2Diam) {
		cout << "类别1 可能为 1元硬币（较重较大）" << endl;
		cout << "类别2 可能为 5角硬币（较轻较小）" << endl;
	}
	else {
		cout << "警告：无法明确判断面值，可能需要人工检查" << endl;
	}

	cout << "\n详细分类结果（前20个样本）：" << endl;
	cout << "序号\t质量(g)\t直径(cm)\t分类" << endl;
	cout << "----------------------------------------------" << endl;
	for (int i = 0; i < 20 && i < NUM_COINS; i++) {
		printCoinInfo(i, 0, 0, labels[i]); // 质量直径需要从外部传入
	}
}

