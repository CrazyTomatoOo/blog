#!/usr/bin/env node

/**
 * 文章发布脚本
 * 用法: npm run publish [文件名]
 * 
 * 功能:
 * - 将文章从 drafts 移动到 posts
 * - 更新 draft 状态为 false
 * - 自动更新发布日期
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);

async function getDraftFiles() {
  const draftsDir = path.join(__dirname, '..', 'src', 'content', 'drafts');
  try {
    const files = await fs.readdir(draftsDir);
    return files.filter(f => f.endsWith('.md'));
  } catch {
    return [];
  }
}

function updateFrontmatter(content) {
  const today = new Date().toISOString().split('T')[0];
  
  // 替换 draft: true 为 draft: false
  let updated = content.replace(/draft:\s*true/g, 'draft: false');
  
  // 如果 pubDate 是旧的日期，更新为今天
  updated = updated.replace(/pubDate:\s*\d{4}-\d{2}-\d{2}/, `pubDate: ${today}`);
  
  return updated;
}

async function publish(filename) {
  const draftsDir = path.join(__dirname, '..', 'src', 'content', 'drafts');
  const postsDir = path.join(__dirname, '..', 'src', 'content', 'posts');
  
  const draftPath = path.join(draftsDir, filename);
  const postPath = path.join(postsDir, filename);
  
  // 检查草稿是否存在
  try {
    await fs.access(draftPath);
  } catch {
    console.error(`❌ 草稿不存在: ${filename}`);
    console.log('\n可用草稿:');
    const drafts = await getDraftFiles();
    drafts.forEach(d => console.log(`  - ${d}`));
    return false;
  }
  
  // 确保 posts 目录存在
  await fs.mkdir(postsDir, { recursive: true });
  
  // 读取并更新内容
  const content = await fs.readFile(draftPath, 'utf-8');
  const updatedContent = updateFrontmatter(content);
  
  // 写入 posts 目录
  await fs.writeFile(postPath, updatedContent, 'utf-8');
  
  // 删除草稿
  await fs.unlink(draftPath);
  
  console.log(`✅ 文章已发布: ${filename}`);
  console.log(`   从: src/content/drafts/${filename}`);
  console.log(`   到: src/content/posts/${filename}`);
  
  return true;
}

async function main() {
  console.log('🚀 发布文章\n');
  
  if (args.length === 0) {
    // 列出所有草稿
    const drafts = await getDraftFiles();
    
    if (drafts.length === 0) {
      console.log('没有可发布的草稿');
      return;
    }
    
    console.log('可用草稿:');
    drafts.forEach((d, i) => {
      console.log(`  ${i + 1}. ${d}`);
    });
    
    console.log('\n用法: npm run publish <文件名>');
    return;
  }
  
  const filename = args[0];
  const success = await publish(filename);
  
  if (success) {
    console.log('\n下一步:');
    console.log('  1. 运行 npm run dev 预览');
    console.log('  2. 运行 npm run build 构建');
  }
}

main().catch(err => {
  console.error('❌ 错误:', err.message);
  process.exit(1);
});
