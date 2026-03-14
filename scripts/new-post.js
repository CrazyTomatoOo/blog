#!/usr/bin/env node

/**
 * 新文章生成脚本
 * 用法: npm run new-post
 * 
 * 功能:
 * - 交互式输入文章信息
 * - 自动生成 frontmatter
 * - 创建到 drafts 目录
 */

import fs from 'fs/promises';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function generateFrontmatter({ title, description, tags, series }) {
  const today = new Date().toISOString().split('T')[0];
  const tagsArray = tags.split(',').map(t => t.trim()).filter(Boolean);
  
  return `---
title: "${title}"
${description ? `description: "${description}"` : ''}
pubDate: ${today}
${tagsArray.length > 0 ? `tags: [${tagsArray.map(t => `"${t}"`).join(', ')}]` : 'tags: []'}
${series ? `series: "${series}"` : ''}
draft: true
---

# ${title}

[在这里开始写作...]
`;
}

async function main() {
  console.log('📝 创建新文章\n');
  
  const title = await ask('文章标题: ');
  if (!title.trim()) {
    console.log('❌ 标题不能为空');
    process.exit(1);
  }
  
  const description = await ask('文章描述 (可选): ');
  const tags = await ask('标签 (用逗号分隔, 可选): ');
  const series = await ask('系列名称 (可选): ');
  
  const slug = slugify(title);
  const filename = `${slug}.md`;
  const draftsDir = path.join(__dirname, '..', 'src', 'content', 'drafts');
  const filepath = path.join(draftsDir, filename);
  
  // 确保目录存在
  try {
    await fs.mkdir(draftsDir, { recursive: true });
  } catch (err) {
    // 目录已存在
  }
  
  // 检查文件是否已存在
  try {
    await fs.access(filepath);
    console.log(`\n⚠️ 文件已存在: ${filepath}`);
    const overwrite = await ask('是否覆盖? (y/N): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('已取消');
      process.exit(0);
    }
  } catch {
    // 文件不存在，继续
  }
  
  // 生成内容
  const content = generateFrontmatter({ 
    title, 
    description, 
    tags, 
    series 
  });
  
  // 写入文件
  await fs.writeFile(filepath, content, 'utf-8');
  
  console.log(`\n✅ 文章已创建: ${filepath}`);
  console.log('\n下一步:');
  console.log(`  1. 编辑文章: src/content/drafts/${filename}`);
  console.log(`  2. 完成后运行: npm run publish ${filename}`);
  
  rl.close();
}

main().catch(err => {
  console.error('❌ 错误:', err.message);
  process.exit(1);
});
