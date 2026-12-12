#!/usr/bin/env node
import 'reflect-metadata';
import { config as loadEnv } from 'dotenv';
import { CLIApplication, GenerateCommand, HelpCommand, ImportCommand, VersionCommand } from './cli/index.js';

loadEnv({ quiet: true });

async function main() {
  const cliApplication = new CLIApplication();
  cliApplication.registerCommands([
    new HelpCommand(),
    new VersionCommand(),
    new ImportCommand(),
    new GenerateCommand(),
  ]);

  await cliApplication.processCommand(process.argv);
}

main();
