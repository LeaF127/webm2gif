# WebM to GIF Converter

将 WebM 格式的动图转换为 GIF 格式的命令行工具。

## 功能特性

- 支持单个 WebM 文件转换
- 支持批量转换整个目录（包括子目录）中的所有 WebM 文件
- 可自定义输出分辨率（宽度/高度）
- 可自定义输出帧率
- 自动生成优化的调色板以获得最佳 GIF 质量
- 输出 GIF 支持无限循环

## 前置要求

### 安装 FFmpeg（所有方式都需要）

在使用此工具之前，必须先安装 FFmpeg：

**Windows:**
```bash
# 使用 Chocolatey
choco install ffmpeg

# 或从官网下载: https://ffmpeg.org/download.html
```

**macOS:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install ffmpeg
```

## 运行方式

### ⭐ 方式一：使用快捷启动脚本（最简单）

**Windows:**
```cmd
# 双击运行或在命令行中使用
webm2gif.bat video.webm
webm2gif.bat ./videos -w 480 -f 15
```

**macOS/Linux:**
```bash
# 添加执行权限后运行
chmod +x webm2gif.sh
./webm2gif.sh video.webm
./webm2gif.sh ./videos -w 480 -f 15
```

**优点**：无需安装 Node.js 和 npm，脚本会自动使用 npx 运行

### 方式二：使用 npx（推荐 - 跨平台）

```bash
# 直接使用 npx 运行（首次会自动下载）
npx webm2gif video.webm

# 转换目录
npx webm2gif ./videos

# 带参数运行
npx webm2gif video.webm -w 480 -f 15
```

### 方式三：本地安装

```bash
# 1. 克隆或下载项目
cd webm2gif

# 2. 安装依赖
npm install

# 3. 运行
node webm2gif.js video.webm
# 或使用 npm start
npm start -- video.webm
```

### 方式四：打包成独立可执行文件（高级）

> **注意**：由于 pkg 和 nexe 工具的版本兼容性问题，打包功能可能不稳定。推荐使用上述方式一或方式二。

```bash
# 1. 安装依赖
npm install

# 2. 尝试使用 pkg 打包（可能需要多次尝试）
npm run build

# 3. 或尝试使用 nexe
npm run build:nexe

# 4. 如果成功，运行生成的可执行文件（位于 dist 目录）
# Windows
dist/webm2gif-win.exe video.webm
```

如果构建遇到问题，请使用方式一或方式二，它们完全满足所有功能需求。

## 使用方法

### 基本语法

```bash
# 使用启动脚本（推荐）
webm2gif.bat video.webm           # Windows
./webm2gif.sh video.webm          # macOS/Linux

# 或使用 npx
npx webm2gif video.webm

# 或本地安装后
node webm2gif.js video.webm
```

### 转换单个文件

将单个 WebM 文件转换为 GIF，输出保存在同一目录下：

```bash
webm2gif.bat video.webm           # Windows
npx webm2gif video.webm           # 跨平台
```

### 转换整个目录

转换指定目录及子目录中的所有 WebM 文件，输出保存在 `converted_gifs` 子目录中：

```bash
webm2gif.bat ./videos             # Windows
npx webm2gif ./videos             # 跨平台
```

### 自定义分辨率和帧率

```bash
# 设置输出尺寸为 480x270
webm2gif.bat video.webm -w 480 -h 270

# 设置帧率为 15 fps
webm2gif.bat video.webm -f 15

# 组合使用多个选项
webm2gif.bat video.webm -w 640 -h 360 -f 20

# 批量转换时使用自定义选项
webm2gif.bat ./videos -w 480 -f 15
```

## 命令行选项

| 选项 | 简写 | 说明 | 示例 |
|------|------|------|------|
| `--width <pixels>` | `-w` | 设置输出宽度（像素） | `-w 480` |
| `--height <pixels>` | `-h` | 设置输出高度（像素） | `-h 270` |
| `--fps <rate>` | `-f` | 设置输出帧率 | `-f 15` |
| `--help` | | 显示帮助信息 | `--help` |

## 输出说明

### 单文件转换
- 输出文件与输入文件位于同一目录
- 文件名相同，扩展名从 `.webm` 改为 `.gif`

### 目录批量转换
- 在源目录下创建 `converted_gifs` 文件夹
- 所有转换后的 GIF 文件保存在该文件夹中
- 保持原文件名（仅更改扩展名）

## 使用示例

```bash
# 示例 1: 转换单个文件（使用原始尺寸和帧率）
webm2gif.bat screen-recording.webm

# 示例 2: 转换并缩小尺寸为 320x180
webm2gif.bat animation.webm -w 320 -h 180

# 示例 3: 降低帧率以减小文件大小
webm2gif.bat demo.webm -f 10

# 示例 4: 批量转换整个文件夹
webm2gif.bat ./my-recordings

# 示例 5: 批量转换并统一调整为 640x360, 20fps
webm2gif.bat ./my-recordings -w 640 -h 360 -f 20
```

## 注意事项

- FFmpeg 是必需的，请确保已正确安装并可在系统 PATH 中访问
- GIF 文件通常比 WebM 文件大得多，建议调整分辨率和帧率以控制文件大小
- 转换过程可能需要一些时间，具体取决于文件大小和数量

## 技术实现

- 使用 [fluent-ffmpeg](https://www.npmjs.com/package/fluent-ffmpeg) 作为 FFmpeg 的 Node.js 封装
- 使用 FFmpeg 的 palettegen 和 paletteuse 滤镜生成高质量调色板
- 支持递归搜索子目录中的 WebM 文件

## 故障排除

**问题**: `FFmpeg is not installed or not accessible`
- **解决**: 请先安装 FFmpeg 并确保它可以在命令行中使用（运行 `ffmpeg -version` 测试）

**问题**: `No WebM files found`
- **解决**: 确认指定的目录或文件路径正确，且包含 .webm 文件

## 许可证

MIT
