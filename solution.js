const { Command } = require('commander');

const program = new Command();

function join(a, b, connector) {
  return a + connector + b;
}

program
  .command('join')
  .option('--connector <string>')
  .argument('<first>')
  .argument('<second>')
  .action((first, second, options) => {
    console.log(join(first, second, options.connector || ''));
  });

program.parse(process.argv);