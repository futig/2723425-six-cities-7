import chalk from 'chalk';
import { Command } from './command.interface.js';
import { MockServerData } from '../../shared/types/index.js';
import { TSVOfferGenerator } from '../../shared/libs/offer-generator/index.js';
import { TSVFileWriter } from '../../shared/libs/file-writer/index.js';
import { getErrorMessage } from '../../shared/helpers/index.js';

export class GenerateCommand implements Command {
  public getName(): string {
    return '--generate';
  }

  private static async load(url: string): Promise<MockServerData> {
    let response: Response;
    try {
      response = await fetch(url);
    } catch {
      throw new Error(`Can't load data from ${url}`);
    }

    if (!response.ok) {
      throw new Error(`Can't load data from ${url}: HTTP ${response.status}`);
    }

    return await response.json() as MockServerData;
  }

  private static async write(
    filepath: string,
    offerCount: number,
    mockData: MockServerData,
    publicUrl: string,
  ): Promise<void> {
    const tsvOfferGenerator = new TSVOfferGenerator(mockData, publicUrl);
    const tsvFileWriter = new TSVFileWriter(filepath);

    for (let i = 0; i < offerCount; i++) {
      await tsvFileWriter.write(tsvOfferGenerator.generate());
    }

    await tsvFileWriter.end();
  }

  public async execute(...parameters: string[]): Promise<void> {
    const [count, filepath, url] = parameters;
    const offerCount = Number(count);

    if (!Number.isInteger(offerCount) || offerCount <= 0 || !filepath || !url) {
      console.error(chalk.red('Usage: --generate <n> <filepath> <url>, where n is a positive integer'));
      return;
    }

    const publicUrl = process.env.PUBLIC_URL;

    if (!publicUrl) {
      console.error(chalk.red('PUBLIC_URL is not defined. Add PUBLIC_URL to the .env file.'));
      return;
    }

    try {
      const mockData = await GenerateCommand.load(url);
      await GenerateCommand.write(filepath, offerCount, mockData, publicUrl);
      console.info(chalk.green(`File ${filepath} was created!`));
    } catch (error: unknown) {
      console.error(chalk.red('Can\'t generate data'));
      console.error(chalk.red(`Details: ${getErrorMessage(error)}`));
    }
  }
}
