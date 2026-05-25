import { Command } from 'commander';
import process from 'node:process'
console.log('hi, my name is AE')

const program = new Command();

program.name('AgentExercise').description('这是我的在学习agent过程中的代码练习项目')

program
.command('contact')
.description('start contacting with ae')
.option('-m --message <message>', 'send your message') // 规定命令行如何传参
.action((opts) => {
    // 接受命令行的参数值后，进行一系列处理操作
    console.log('you:', opts.message)
})

program.parseAsync(process.argv)