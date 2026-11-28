process.env.NODE_ENV = 'production'

import { join } from 'path'
import cfonts from 'cfonts'
const { say } = cfonts
import { deleteSync } from 'del'
import { build } from 'vite'
import chalk from 'chalk'
import { rollup, OutputOptions } from 'rollup'
import rollupOptions from './rollup.config.mts'
import { okayLog, errorLog, doneLog } from './log/index.mts'


const mainOpt = rollupOptions(process.env.NODE_ENV, "main");
const isCI = process.env.CI || false


if (process.env.BUILD_TARGET === 'web') web()
else unionBuild()

function clean() {
    deleteSync(['dist/electron/main/*', 'dist/electron/renderer/*', 'dist/web/*', 'build/*', '!build/icons', '!build/lib', '!build/lib/electron-build.*', '!build/icons/icon.*'])
    console.log(`\n${doneLog}clear done`)
    if (process.env.BUILD_TARGET === 'onlyClean') process.exit()
}

function unionBuild() {
    greeting()
    if (process.env.BUILD_TARGET === 'clean' || process.env.BUILD_TARGET === 'onlyClean') clean()

    const tasks = ['main', 'renderer']
    const finished = new Set<string>()
    let results = ''

    const markSuccess = (task: string) => {
        finished.add(task)
        if (finished.size < tasks.length) return
        process.stdout.write('\x1B[2J\x1B[0f')
        console.log(`\n\n${results}`)
        console.log(`${okayLog}take it away ${chalk.yellow('`electron-builder`')}\n`)
        process.exit()
    }

    rollup(mainOpt)
        .then(build => {
            results += `${doneLog}MainProcess build success` + '\n\n'
            build.write(mainOpt.output as OutputOptions).then(() => {
                markSuccess('main')
            })
        })
        .catch(error => {
            console.error('main process build failed')
            console.log(`\n  ${errorLog}failed to build main process`)
            console.error(`\n${error}\n`)
            process.exit(1)
        });

    build({ configFile: join(import.meta.dirname, 'vite.config.mts') }).then(res => {
        results += `${doneLog}RendererProcess build success` + '\n\n'
        markSuccess('renderer')
    }).catch(err => {
        console.error('renderer process build failed')
        console.log(`\n  ${errorLog}failed to build renderer process`)
        console.error(`\n${err}\n`)
        process.exit(1)
    })
}

function web() {
    deleteSync(['dist/web/*', '!.gitkeep'])
    build({ configFile: join(import.meta.dirname, 'vite.config.mts') }).then(res => {
        console.log(`${doneLog}RendererProcess build success`)
        process.exit()
    })
}

function greeting() {
    const cols = process.stdout.columns
    let text: boolean | string = ''

    if (cols > 85) text = `let's-build`
    else if (cols > 60) text = `let's-|build`
    else text = false

    if (text && !isCI) {
        say(text, {
            colors: ['yellow'],
            font: 'simple3d',
            space: false
        })
    } else console.log(chalk.yellow.bold(`\n  let's-build`))
    console.log()
}