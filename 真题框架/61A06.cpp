#include <iostream>
#include <cstring> // 用于 strcpy_s
#include <cmath>   // 用于数学计算
using namespace std;

// TODO: 请在此处定义 rotateImage 函数
// 修正后的 rotateImage 函数
void rotateImage(
	const char* oldImage, int oldW, int oldH,
	char* newImage, int newW, int newH,
	const char* grayScale, int grayScaleSize,
	double angle) {

	// TODO：参数有效性检查
	if (!oldImage || !newImage || !grayScale) return;
	if (oldW <= 0 || oldH <= 0 || newW <= 0 || newH <= 0) return;
	if (grayScaleSize <= 0) return;

	// 清空新图像（用灰度等级中最亮的字符填充，即背景色）
	memset(newImage, grayScale[0], newW * newH);


	// TODO：计算旋转中心


	// TODO：计算旋转矩阵的cos和sin值


	// TODO：遍历原图像的每个像素，将其旋转到新图像


	// TODO：将原图像坐标转换为相对于中心点的坐标


	// TODO：应用旋转公式：向前旋转（从原图像映射到新图像）
	//		 x_new = centerX_new + (dx * cosA - dy * sinA)
	//		 y_new = centerY_new + (dx * sinA + dy * cosA)


	// TODO：四舍五入取整，得到新图像坐标


	// TODO：检查坐标是否在新图像范围内，若在，设置新图像像素


}

// TODO: 请在此处定义 enhanceBrightness 函数
void enhanceBrightness(
	char* image, int W, int H,					 // 要提升亮度的图像、宽度、高度
	const char* grayScale, int grayScaleSize,    // 灰度等级的字符数组、长度，越靠前越亮
	int level) {                                 // 需要提升的亮点等级

	// TODO：参数有效性检查


	// TODO：遍历图像的每个像素


	// TODO：查找当前字符在灰度等级中的位置
		

	// TODO：如果找到字符在灰度等级中

	// TODO：计算新的亮度索引，并限制在有效范围内


	// TODO：应用新的亮度字符

		
	// TODO：如果字符不在灰度等级中，保持原样
	
	}

/*
	回答问题：
	在程序内部，当我们需要访问图像第y行第x列时，我们使用image[y * W + x]来访问。
	（1）请简要解释为什么这个计算公式y* W + x是正确的？其背后的物理或逻辑依据
		（即关于内存中多维数组的存储方式）是什么？
	答：



	（2）如果是三维空间，L、H、W分别表示层数（平面数）、高度（行数）、宽度（列
		 数），按照先层，再行，再列的方式来存储，那么第z层，第y行，第x列，其转
		化为一维的坐标如何计算（所有坐标从0开始数）？
	答：




*/

//===========================================
// 以下为题目提供的辅助函数和主函数，无需修改

// 题目提供函数：创建图片内存
char* createImage(int W, int H) {
	char* image = new char[W * H];
	std::memset(image, ' ', W * H); // 先用空格填充
	return image;
}

// 题目提供函数：删除图片内存
void releaseImage(char* image) {
	delete[] image;
}

// 题目提供函数：填充卫星遥感地图
void fillSatelliteMap(char* image, int W, int H) {
	int currentY = 0;
	memset(image, ' ', W * H);
	// 模拟卫星遥感图像，包含水域、陆地、植被、城市等
	strcpy_s(image + W * currentY++, W, "    ....---oooooooo---....    ");
	strcpy_s(image + W * currentY++, W, "  ..---oo           ooo---..  ");
	strcpy_s(image + W * currentY++, W, " .--oooaaaaaaaa&&&&&&&&aaoo--.");
	strcpy_s(image + W * currentY++, W, ".-ooaa&&------------@@@&&aaoo-");
	strcpy_s(image + W * currentY++, W, ".ooa&&@@@@&&&&------     --oo.");
	strcpy_s(image + W * currentY++, W, ".oa----...........ooooooo@@&o.");
	strcpy_s(image + W * currentY++, W, ".o&@&&oo--........--oo&&@&&o. ");
	strcpy_s(image + W * currentY++, W, " o&&oo-.. ooo ..-oo&&&o       ");
	strcpy_s(image + W * currentY++, W, " .oo-.    ooooooaaaaa    .    ");
	strcpy_s(image + W * currentY++, W, "  .. ..............           ");
	strcpy_s(image + W * currentY++, W, "......oooooaaaaoooo           ");
	strcpy_s(image + W * currentY++, W, "  ooooooao                    ");
	strcpy_s(image + W * currentY++, W, " @o         oo@@@@@@          ");
	strcpy_s(image + W * currentY++, W, ".@@@@----------     @@@@   o  ");
	strcpy_s(image + W * currentY++, W, ".@@@@@@@@  --------a        - ");
	strcpy_s(image + W * currentY++, W, " @-------------------      -- ");
	strcpy_s(image + W * currentY++, W, "  @@@ooaoaoaoooo         ---  ");
	strcpy_s(image + W * currentY++, W, "  --------oaa@@               ");
	strcpy_s(image + W * currentY++, W, "   .........                  ");
	strcpy_s(image + W * currentY++, W, ".........                     ");

	for (int i = 0; i < W * H; ++i)
		if (image[i] == 0)
			image[i] = ' ';
}

// 题目提供函数：打印图片
void printImage(char* image, int W, int H) {
	for (int i = 0; i < H; ++i) {
		for (int j = 0; j < W; ++j) {
			char c = image[i * W + j];
			std::cout << c;
		}
		std::cout << std::endl;
	}
	std::cout << std::endl;
}

// 主函数
int main() {
	// 定义灰度字符集常量数组，索引越大，字符越"密"，代表亮度越高（越暗）
	const char grayScaleChars[7] = { ' ', '.', '-', 'o', 'a', '&', '@' };
	const int GRAY_SCALE_SIZE = 7;

	const int ORIGINAL_WIDTH = 32;
	const int ORIGINAL_HEIGHT = 20;

	const int ROTATED_WIDTH = 32;
	const int ROTATED_HEIGHT = 20;

	// 初始化卫星遥感图像（使用动态内存）
	char* originalImage = createImage(ORIGINAL_WIDTH, ORIGINAL_HEIGHT);
	fillSatelliteMap(originalImage, ORIGINAL_WIDTH, ORIGINAL_HEIGHT);

	// 输出原始图像
	std::cout << "=== 原始卫星遥感图像 (32x20) ===" << std::endl;
	printImage(originalImage, ORIGINAL_WIDTH, ORIGINAL_HEIGHT);

	char* rotatedImage = createImage(ROTATED_WIDTH, ROTATED_HEIGHT);
	// 调用 rotateImage 函数进行旋转（旋转30度，转换为弧度）
	double angle = 30.0 * 3.141592653589793 / 180.0; // 30度转换为弧度
	rotateImage(originalImage, ORIGINAL_WIDTH, ORIGINAL_HEIGHT,
		rotatedImage, ROTATED_WIDTH, ROTATED_HEIGHT,
		grayScaleChars, GRAY_SCALE_SIZE, angle);

	if (rotatedImage != nullptr) {
		std::cout << "=== 旋转后图像 (32x20，旋转30度) ===" << std::endl;
		printImage(rotatedImage, ROTATED_WIDTH, ROTATED_HEIGHT);

		// 调用 enhanceBrightness 函数提升亮度（提升2个等级）
		enhanceBrightness(rotatedImage, ROTATED_WIDTH, ROTATED_HEIGHT,
			grayScaleChars, GRAY_SCALE_SIZE, 2);
		std::cout << "=== 提亮后图像 (32x20) ===" << std::endl;
		printImage(rotatedImage, ROTATED_WIDTH, ROTATED_HEIGHT);

		// 释放旋转图像内存
		releaseImage(rotatedImage);
	}
	// 释放原始图像内存
	releaseImage(originalImage);
	return 0;
}