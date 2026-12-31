#include <iostream>
#include <cstring>

// 函数声明
bool match(const char * str, const char * pattern);
bool equal(const char * str1, const char * str2, int compareLength);

// TODO 比较两个字符串在指定长度内是否相等（可选）
bool equal(const char * str1, const char * str2, int compareLength) {
    // 处理空指针情况
    if (str1 == nullptr || str2 == nullptr) {
        return false;
    }
    
    // TODO：比较指定长度的字符
    // 这里的代码由学生完成
	// 如果不写本函数，在match中直接编码实现比较逻辑也可以，但会扣除部分优化分数






    
    return true;
}

// TODO 判断字符串是否匹配模式
bool match(const char * str, const char * pattern) {
    // 处理空指针情况
    if (str == nullptr || pattern == nullptr) {
        return false;
    }
    
    int strLen = strlen(str);
    int patternLen = strlen(pattern);
    
	// TODO：可以分情况讨论实现匹配逻辑
    //       情况1：模式中没有通配符*
    //       情况2：模式以*开头
	//       情况3：模式以*开头以及结尾（即"*xxx*"）
    //       情况4：模式以*结尾但不以*开头（即"xxx*"）

	// 结构优化：可以在实现 equal 函数的基础上简化代码






    
    // 其他情况（理论上不会到达这里，因为*只允许在开头和/或结尾）
    return false;
}

/*

    请回答以下问题：
    如果用户可能会输入多个连续通配符，但多个连续通配符相当于一个通配符。
    若要加上这个判别功能，在现有代码基础，你如何以尽可能小的代价来完成
    这项工作？

 答：




*/

// 格式化输出测试结果
void printTestResult(const char * str, const char * pattern, bool result) {
    std::cout << "  match(\"" << str << "\", \"" << pattern << "\"): ";
    std::cout << (result ? "√ 匹配成功" : "× 匹配失败") << std::endl;
}

// 测试函数
void testMatch() {
    std::cout << "==========================================" << std::endl;
    std::cout << "       模糊匹配函数测试结果" << std::endl;
    std::cout << "==========================================" << std::endl;
    
    std::cout << "\n1. 完全匹配测试（无通配符）：" << std::endl;
    printTestResult("apple", "apple", match("apple", "apple"));
    printTestResult("apple", "appl", match("apple", "appl"));
    printTestResult("banana", "apple", match("banana", "apple"));
    
    std::cout << "\n2. 前缀匹配测试（模式以*结尾）：" << std::endl;
    printTestResult("apple_pie", "apple*", match("apple_pie", "apple*"));
    printTestResult("apple_juice", "apple*", match("apple_juice", "apple*"));
    printTestResult("banana_split", "apple*", match("banana_split", "apple*"));
    printTestResult("app", "apple*", match("app", "apple*"));
    
    std::cout << "\n3. 后缀匹配测试（模式以*开头）：" << std::endl;
    printTestResult("apple_pie", "*pie", match("apple_pie", "*pie"));
    printTestResult("cherry_pie", "*pie", match("cherry_pie", "*pie"));
    printTestResult("apple_cake", "*pie", match("apple_cake", "*pie"));
    printTestResult("pie", "*pie", match("pie", "*pie"));
    
    std::cout << "\n4. 包含匹配测试（*xxx*模式）：" << std::endl;
    printTestResult("pineapple", "*apple*", match("pineapple", "*apple*"));
    printTestResult("apple_pie", "*apple*", match("apple_pie", "*apple*"));
    printTestResult("crabapple", "*apple*", match("crabapple", "*apple*"));
    printTestResult("banana", "*apple*", match("banana", "*apple*"));
    
    std::cout << "\n5. 边界情况测试：" << std::endl;
    printTestResult("", "*", match("", "*"));
    printTestResult("", "**", match("", "**"));
    printTestResult("apple", "*", match("apple", "*"));
    printTestResult("apple", "**", match("apple", "**"));
    
    std::cout << "\n6. 空指针安全性测试：" << std::endl;
    std::cout << "  match(nullptr, \"apple\"): " 
              << (match(nullptr, "apple") ? "?" : "?") << " (应为false)" << std::endl;
    std::cout << "  match(\"apple\", nullptr): " 
              << (match("apple", nullptr) ? "?" : "?") << " (应为false)" << std::endl;
    std::cout << "  match(nullptr, nullptr): " 
              << (match(nullptr, nullptr) ? "?" : "?") << " (应为false)" << std::endl;
    
    std::cout << "\n7. 性能相关测试：" << std::endl;
    printTestResult("a_very_long_string_with_apple_in_the_middle", "*apple*", 
                    match("a_very_long_string_with_apple_in_the_middle", "*apple*"));
    printTestResult("apple_is_at_the_beginning_of_this_long_string", "apple*", 
                    match("apple_is_at_the_beginning_of_this_long_string", "apple*"));
    
    std::cout << "\n==========================================" << std::endl;
    std::cout << "           测试结束" << std::endl;
    std::cout << "==========================================" << std::endl;
}

int main() {
    testMatch();
    
    return 0;
}

