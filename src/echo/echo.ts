import { Command } from "commander";

interface EchoOptions {
  newline?: boolean;
  enableEscapes?: boolean;
  disableEscapes?: boolean;
}

function processEscapes(text: string): string {
  return text
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\r/g, "\r")
    .replace(/\\b/g, "\b")
    .replace(/\\v/g, "\v")
    .replace(/\\f/g, "\f")
    .replace(/\\\\/g, "\\");
}

function main(): void {
  const program = new Command();

  program
    .name("echo")
    .description("Echo the input text")
    .version("1.0.0")
    .option('-n, --no-newline', 'do not output the trailing newline')
    .option(
      '-e, --enable-escapes',
      'enable interpretation of backslash escapes',
    )
    .option(
      '-E, --disable-escapes',
      'disable interpretation of backslash escapes (default)',
    )
    .argument('[text...]', 'text to echo')
    .action((text: string[], options: EchoOptions) => {
      // Show help if no arguments provided
      if (text.length === 0) {
        process.exitCode = 1;
        program.help();
        return;
      }

      let output = text.join(" ");

      // Process escape sequences if enabled
      if (options.enableEscapes && !options.disableEscapes) {
        output = processEscapes(output);
      }

      // Output with or without newline
      if (options.newline) {
        process.stdout.write(output + "\n");
      } else {
        process.stdout.write(output);
      }
    });

  program.parse();
}

main();
