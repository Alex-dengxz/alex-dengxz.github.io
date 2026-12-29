// Cheerio 1.x and its selector engine still expect domutils to export isTag.
// Remove this adapter and its override once they support domutils 4 directly.
export * from 'domutils-v4'
export { isTag } from 'domhandler'
