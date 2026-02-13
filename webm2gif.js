#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');

/**
 * 检查FFmpeg是否已安装
 */
function checkFFmpeg() {
  return new Promise((resolve, reject) => {
    ffmpeg.getAvailableFormats((err, formats) => {
      if (err) {
        reject(new Error('FFmpeg is not installed or not accessible. Please install FFmpeg first.\nDownload from: https://ffmpeg.org/download.html'));
      } else {
        resolve();
      }
    });
  });
}

/**
 * 转换单个webm文件为gif
 * @param {string} inputPath - 输入文件路径
 * @param {string} outputPath - 输出文件路径
 * @param {Object} options - 转换选项 {width, height, fps}
 * @returns {Promise}
 */
function convertWebmToGif(inputPath, outputPath, options = {}) {
  return new Promise((resolve, reject) => {
    console.log(`Converting: ${path.basename(inputPath)} -> ${path.basename(outputPath)}`);

    let command = ffmpeg(inputPath);

    // 设置分辨率
    if (options.width || options.height) {
      const size = [];
      if (options.width) size.push(options.width);
      if (options.height) size.push(options.height);
      command = command.size(`${size.join('x')}`);
    }

    // 设置帧率
    if (options.fps) {
      command = command.fps(options.fps);
    }

    // 生成调色板以获得更好的质量
    const palettePath = outputPath.replace('.gif', '_palette.png');

    command
      .outputOptions([
        '-filter_complex', 'split[a][b];[a]palettegen[p];[b][p]paletteuse',
        '-loop', '0'  // 无限循环
      ])
      .on('end', () => {
        console.log(`✓ Success: ${path.basename(outputPath)}`);
        resolve();
      })
      .on('error', (err) => {
        console.error(`✗ Error converting ${path.basename(inputPath)}: ${err.message}`);
        reject(err);
      })
      .save(outputPath);
  });
}

/**
 * 获取目录中的所有webm文件
 * @param {string} dirPath - 目录路径
 * @returns {Array<string>} 文件路径数组
 */
function getWebmFiles(dirPath) {
  const files = [];
  const items = fs.readdirSync(dirPath);

  for (const item of items) {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // 递归搜索子目录
      files.push(...getWebmFiles(fullPath));
    } else if (stat.isFile() && path.extname(item).toLowerCase() === '.webm') {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * 批量转换目录中的webm文件
 * @param {string} sourceDir - 源目录路径
 * @param {Object} options - 转换选项 {width, height, fps}
 * @returns {Promise}
 */
async function convertDirectory(sourceDir, options = {}) {
  const webmFiles = getWebmFiles(sourceDir);

  if (webmFiles.length === 0) {
    console.log('No WebM files found in the specified directory.');
    return;
  }

  console.log(`Found ${webmFiles.length} WebM file(s).`);

  // 创建输出目录
  const outputDir = path.join(sourceDir, 'converted_gifs');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(`Created output directory: ${outputDir}`);
  }

  // 转换所有文件
  for (const webmFile of webmFiles) {
    const basename = path.basename(webmFile, '.webm');
    const outputPath = path.join(outputDir, `${basename}.gif`);

    try {
      await convertWebmToGif(webmFile, outputPath, options);
    } catch (err) {
      console.error(`Failed to convert ${webmFile}`);
    }
  }

  console.log(`\nConversion complete! Output directory: ${outputDir}`);
}

/**
 * 转换单个webm文件
 * @param {string} filePath - 文件路径
 * @param {Object} options - 转换选项 {width, height, fps}
 * @returns {Promise}
 */
async function convertSingleFile(filePath, options = {}) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext !== '.webm') {
    console.error('Error: Input file must be a .webm file');
    process.exit(1);
  }

  const outputFile = filePath.replace(/\.webm$/i, '.gif');

  try {
    await convertWebmToGif(filePath, outputFile, options);
    console.log(`\nConversion complete! Output: ${outputFile}`);
  } catch (err) {
    console.error(`Failed to convert ${filePath}`);
    process.exit(1);
  }
}

/**
 * 打印使用说明
 */
function printUsage() {
  console.log(`
WebM to GIF Converter
=====================

Usage:
  node webm2gif.js <file|directory> [options]

Options:
  -w, --width <pixels>     Output width (e.g., 480)
  -h, --height <pixels>    Output height (e.g., 270)
  -f, --fps <rate>         Output frame rate (e.g., 15)
  --help                   Show this help message

Examples:
  # Convert single file (save in same directory)
  node webm2gif.js video.webm

  # Convert all webm files in a directory
  node webm2gif.js ./videos

  # Convert with custom resolution and frame rate
  node webm2gif.js video.webm -w 480 -h 270 -f 15

  # Convert directory with custom options
  node webm2gif.js ./videos -w 640 -f 20

Note:
  - When converting a directory, output files will be saved in a 'converted_gifs' subdirectory
  - When converting a single file, output will be saved in the same directory as the input
  - Requires FFmpeg to be installed on your system
`);
}

/**
 * 解析命令行参数
 */
function parseArgs(args) {
  const result = {
    target: null,
    options: {}
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      printUsage();
      process.exit(0);
    } else if (arg === '--width' || arg === '-w') {
      result.options.width = parseInt(args[++i]);
    } else if (arg === '--height' || arg === '-h') {
      result.options.height = parseInt(args[++i]);
    } else if (arg === '--fps' || arg === '-f') {
      result.options.fps = parseInt(args[++i]);
    } else if (!arg.startsWith('-')) {
      result.target = arg;
    }
  }

  return result;
}

/**
 * 主函数
 */
async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (!args.target) {
    printUsage();
    process.exit(1);
  }

  // 检查目标路径是否存在
  if (!fs.existsSync(args.target)) {
    console.error(`Error: Path does not exist: ${args.target}`);
    process.exit(1);
  }

  // 检查FFmpeg
  try {
    await checkFFmpeg();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }

  // 显示转换选项
  if (Object.keys(args.options).length > 0) {
    console.log('Conversion options:');
    if (args.options.width || args.options.height) {
      console.log(`  Resolution: ${args.options.width || '?'}x${args.options.height || '?'}`);
    }
    if (args.options.fps) {
      console.log(`  Frame rate: ${args.options.fps} fps`);
    }
    console.log('');
  }

  const stat = fs.statSync(args.target);

  try {
    if (stat.isDirectory()) {
      await convertDirectory(args.target, args.options);
    } else if (stat.isFile()) {
      await convertSingleFile(args.target, args.options);
    }
  } catch (err) {
    console.error('Error during conversion:', err.message);
    process.exit(1);
  }
}

// 运行主函数
if (require.main === module) {
  main().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}

module.exports = { convertWebmToGif, convertDirectory, convertSingleFile };
