#include <iostream>
#include <cstring>
#include <cstdlib>
#include <cctype>

using namespace std;

// 数据结构体，存储解析后的数据
struct DeviceData {
	float rSpeed;           // 转速（转/分钟）
	float temperature;      // 温度（℃）
	char  errCode[4];       // 错误码（3个字符 + '\0'）
	float timestamp;        // 时间戳（秒）
	bool  running;           // 运行状态（'R'或'S'）
} ;

// 解析固定长度的小数（整数部分和小数部分位数固定）
bool tryParseFloat(const char * str, int intDigits, int fracDigits, float & value) {
	// TODO: 学生需要实现这个函数（可选）
	// 例如：tryParseFloat("185031", 4, 2, fv) 应该返回 true, fv 设为 1850.31
	//       tryParseFloat("012345", 2, 4, fv) 应该返回 true, fv 设为 1.2345
	// 注意：需要检查字符串是否都是数字，对于出现非数字的情况直接返回 false

	value = 0.0f;	// 初始化返回值，本函数中，以此方式





	return true; // 临时返回值
}

// 解析十六进制字符串并转换为十进制数
bool tryParseIntFromHex(const char * str, int length, int & value) {
	// TODO: 学生需要实现这个函数（可选）
	// 例如：parseIntFromHex("003AD9", 6, iv) 应该返回 true, iv 设为 15065
	// 注意：十六进制字符串可能包含0-9, A-F（大写），遇到其他字符，直接诶返回 false

	value = 0;	// 初始化返回值，本函数中，以此方式返回解析结果





	return true; // 临时返回值
}

// 解析布尔值字段，已完成，不需要学生实现
bool tryParseBool(const char * str, int length,
	char trueChar, char falseChar, bool & value) {
	if (!str) return false;
	if (length != 1) return false;

	if (*str == trueChar)
		value = true;
	else if (*str == falseChar)
		value = false;
	else
		return false;

	return true;
}


// 解析字符串字段（固定长度），已完成，不需要学生实现
bool tryParseString(const char * str, char * dest, int length) {
	// 将str的前length个字符复制到dest中，并添加'\0'
	for (int i = 0; i < length; ++i) {
		if (str[i] == '\0') return false;
		if (str[i] == '\n') return false;
		dest[i] = str[i];
	}

	dest[length] = '\0';

	return true;
}



// 主解析函数
bool tryParseData(const char * rawData, DeviceData & result) {

	// TODO: 学生需要实现这个函数
	// 1. 检查rawData是否是非空指针，长度是否符合要求，是否以'\n'结尾
	// 2. 使用strtok或类似方法按逗号分割字符串
	// 3. 解析标注为“（待实现）”的三个字段：
	//    - 转速：6位，4位整数+2位小数（待实现），存入result.rSpeed 
	//    - 温度：4位，3位整数+1位小数（待实现），存入result.temperature 
	//    - 错误码：3位               （已解析）
	//    - 时间戳：6位十六进制       （待实现），存入result.timestamp
	//    - 运行状态：1位（'R'或'S'） （已解析）
	// 4. 调用checkDataValidity检查数据逻辑
	// 5. 如果所有字段都有效，返回true

	// rawData 数据示例：185031,0655,---,003AD9,R\n
	//         位置标识：012345|7890|234|678901|3|

	// 对尚未解析的三个数据，可以这里直接实现（扣除结构优化的对应分数）
	// 也可以在实现 tryParseIntFromHex 和 tryParseFloat 的基础上
	// 调用上述两个函数完成（结构优化）













	// 解析错误码
	// rawData + 12: 指向错误码起始位置
	// result.errCode 已经定义为 char[4]，足够存放3字符+终止符
	if (!tryParseString(rawData + 12, result.errCode, 3))
		return false;

	// 解析运行状态
	// rawData + 23: 指向运行状态起始位置
	// result.running 是引用传递，可以通过该参数返回解析结果
	if (!tryParseBool(rawData + 23, 1, 'R', 'S', result.running))
		return false;

	return true;
}

/*
   请回答以下问题：
   
   在传输的最后增加一个校验字节，能够在多数情况效检测出数据在传送中
   是否发生了改变。发送端把前面所有字节累加（忽略溢出），填写在数据
   包最后。接收端可以利用这个校验字节验证数据的准确性。说说你具体如
   何优化代码结构？
   
 答：







*/



// 测试函数
void runTests() {
	// 测试数据包（包含正确和错误的数据）
	const char * testPackets[] = {
		// 正确数据包1：正常运行，无错误
		"185031,0655,---,003AD9,R\n",

		// 正确数据包2：停机状态
		"000000,0250,---,000064,S\n",

		// 正确数据包3：有错误码
		"120520,0985,TMP,0010A0,R\n",

		// 错误数据包4：字段缺失
		"185031,0655,---,003AD9\n",

		// 错误数据包5：转速格式错误（包含字母）
		"1850A1,0655,---,003AD9,R\n",

		// 错误数据包6：温度小数位缺失
		"185031,065,---,003AD9,R\n",

		// 错误数据包7：时间戳格式错误（不是十六进制）
		"185031,0655,---,003AG9,R\n",

		// 错误数据包8：状态字符非法
		"185031,0655,---,003AD9,X\n",

		// 错误数据包9：缺少换行符
		"185031,0655,---,003AD9,R",

		// 正确数据包10：边界值测试
		"999999,9999,---,FFFFFF,R\n"
	} ;

	const int numTests = 10;

	cout << "===== 工业数据传输协议解析测试 =====" << endl;
	cout << "测试" << numTests << "个数据包（包含正确和错误数据）" << endl;
	cout << "===================================" << endl;

	for (int i = 0; i < numTests; i++) {
		cout << "\n测试数据包 " << i + 1 << ":" << endl;
		cout << "原始数据: " << testPackets[i];

		DeviceData data;
		if (tryParseData(testPackets[i], data)) {
			cout << "√ 数据包解析成功！" << endl;
			cout << "       转速: " << data.rSpeed << " 转/分钟" << endl;
			cout << "       温度: " << data.temperature << " ℃" << endl;
			cout << "     错误码: " << data.errCode << endl;
			cout << "     时间戳: " << data.timestamp << " 秒" << endl;
			cout << "   运行状态: " << (data.running ? "运行中" : "已停止") << endl;
		}
		else {
			cout << "× 数据包解析失败（格式错误或数据无效）" << endl;
		}

		cout << "-----------------------------------" << endl;
	}
}

// 主函数
int main() {
	cout << "工业数据传输协议解析程序" << endl;
	cout << "==========================" << endl;

	runTests();

	return 0;
}

