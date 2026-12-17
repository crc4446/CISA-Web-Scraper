const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const output = path.join(root, 'dist')

fs.rmSync(output, { recursive: true, force: true })
fs.mkdirSync(output, { recursive: true })
fs.copyFileSync(path.join(root, 'index.html'), path.join(output, 'index.html'))
fs.cpSync(path.join(root, 'src'), path.join(output, 'src'), { recursive: true })
