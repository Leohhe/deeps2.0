DeepSeek 移动端静态前端
========================

为什么不能只发送 index.html？

index.html 只是页面外壳。它还需要同目录下的这些文件：

- static/js/ 下的主程序和按需加载代码
- static/css/ 下的样式
- static/media/ 下的字体
- runtime.js
- runtime.css
- deepseek-mark.svg

只发送 index.html 时，浏览器找不到脚本和样式，页面会空白或无法交互。
另外，直接双击本地 HTML 时，浏览器可能限制 IndexedDB/localStorage，
因此推荐通过本地 HTTP 地址打开。

如何分享给别人
--------------

1. 发送整个 deepseek-mobile 文件夹，或发送 deepseek-mobile.zip。
2. 对方解压后，双击 start-preview.bat。
3. 浏览器会自动打开 http://127.0.0.1:4173/。
4. 关闭命令窗口即可停止本地服务。

注意：127.0.0.1 只代表对方自己的电脑，不能把该地址直接发给别人打开。

API 功能
--------

打开「设置 → API 管理」，可以：

- 输入并验证 DeepSeek API Key。
- 自定义兼容接口地址，例如自建的反向代理或网关。
- 保存后自动刷新，聊天、深度思考、智能搜索、附件上传和删除会走真实 API。

API Key 只保存在当前浏览器的 localStorage。自定义 API 地址必须允许浏览器跨域请求。
本版本已取消本地演示模式，必须配置可用的 API Key 才能开始对话。

开源来源
--------

基于官方仓库 deepseek-ai/chat-demo v0.1.4（MIT License）。
本目录保留原项目 LICENSE。
