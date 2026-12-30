// 让图标字体和页面样式跟博客一起发布，避免依赖外部图标服务。
const fs = require('node:fs')
const path = require('node:path')
hexo.extend.generator.register('blog-icons', () => {
  const base = path.join(hexo.base_dir, 'node_modules/@fortawesome/fontawesome-free')
  const files = ['css/all.min.css', 'LICENSE.txt']
  for (const font of fs.readdirSync(path.join(base, 'webfonts'))) {
    if (font.endsWith('.woff2')) files.push('webfonts/' + font)
  }
  return files.map(name => ({
    path: 'icons/' + name,
    data: () => fs.createReadStream(path.join(base, name))
  }))
})
hexo.extend.injector.register('head_end', () =>
  '<link rel="stylesheet" href="' + hexo.config.root + 'art/journal.css">')
