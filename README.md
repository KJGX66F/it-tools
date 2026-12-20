# IT 工具

免费在线工具，手机电脑都能用，不用注册。

在线使用：https://99688988.xyz

86 个工具：Base64 编码解码、UUID 生成、Token 生成、哈希、二维码、URL 编码、JSON 格式化、正则测试等，默认中文界面。

## 我们的项目

- IP 检测：https://ip-go.com
- 导航站：https://kjgx.168668520.xyz
- YouTube 科技共享：https://www.youtube.com/@kejigongxiang
- 博客：https://kjgx668.blogspot.com
- 赞助支持：https://99688988.xyz/sponsor/

## 自己部署

Cloudflare Pages 连接本仓库，构建命令 `pnpm install && pnpm run build`，输出目录 `dist`，Node 20。

## 说明

本项目基于开源项目 [IT-Tools](https://github.com/CorentinTh/it-tools)（作者 Corentin Thomasset）二次开发，遵循 GPL-3.0 许可证，代码公开。工具在浏览器本地运行，输入内容不上传服务器。

## 赞助页维护教程

赞助页在 https://99688988.xyz/sponsor/ ，文件是 `public/sponsor/index.html`。

### 换 USDT 地址

1. 打开 https://github.com/KJGX66F/it-tools/blob/main/public/sponsor/index.html
2. 点右上角铅笔图标（Edit）进入编辑
3. 找到 `USDT_ADDRESS` 那一行，把引号里的地址换成新地址（二维码会自动跟着变）
4. 拉到最下面点绿色按钮 Commit changes 提交，等几分钟网站自动更新

### 加支持者

支持者名单在同一个文件的 `SUPPORTERS` 方括号里，一行一个，照格式加：

```js
const SUPPORTERS = [
  { name: '小明', amount: 10, date: '2026-12-20', note: '工具很好用' },
];
```

- `name`：名字或打码地址
- `amount`：USDT 金额
- `date`：日期
- `note`：留言，可写可不写
- 每行最后别忘逗号

注意：只改引号里的内容，别删逗号和方括号。名单只加站长确认是赞助的记录，不要把商业转账写进来。
