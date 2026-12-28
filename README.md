# 考研 408 · 计算机网络｜IPv4 子网划分

拖动前缀长度，翻转任意一个二进制位，查看网络地址、广播地址和主机范围。点击子网即可继续等分。

[先做 3 道原创题](https://gougou6767.github.io/408-Study-Studio/labs/subnet-sketch.html#quiz) · [在线计算](https://gougou6767.github.io/408-Study-Studio/labs/subnet-sketch.html) · [下载源码](https://github.com/Gougou6767/Subnet-Sketch/archive/refs/heads/main.zip) · [408 研习室](https://github.com/Gougou6767/408-Study-Studio)

[![192.0.2.130/26 的网络位、主机位和等分结果](demo.png)](https://gougou6767.github.io/408-Study-Studio/labs/subnet-sketch.html)

## 408 考点自测

练习覆盖网络地址、按需分配、广播地址与主机上界。先在纸上推导，再选答案。点「载入本题推演」复核每一步，切回「408 自测」继续。分数只保留到页面刷新。题目和推演参数见 [questions.js](questions.js)。

## 从 /26 算到 /27

1. 输入 `192.0.2.130/26`。最后 6 位属于主机，一块有 64 个地址，130 落在 128 至 191。
2. 翻转最右侧一位，地址变为 `192.0.2.131`。主机位变化，网络地址仍是 `192.0.2.128`。
3. 点击下方的第二个子网 `192.0.2.160/27`，核对可用范围为 `192.0.2.161` 至 `192.0.2.190`。

## 边界与开发

| 前缀 | 计算口径 |
| --- | --- |
| `/0` 至 `/30` | 按普通子网扣除网络地址和广播地址，不另扣特殊用途地址段 |
| `/31` | 按 [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021) 的点对点链路处理，两个端点都可用 |
| `/32` | 单个地址，无广播地址，不能继续等分 |

全部使用本地算术运算。解压源码后直接打开 `index.html`。算法在 [model.js](model.js)，用 Node.js 20+ 运行 `node --test model.test.cjs`。报告计算差异时请使用文档示例网段并写明前缀和预期结果。


[MIT 许可](LICENSE)
