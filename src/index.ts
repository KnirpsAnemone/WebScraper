import { crawlAsync } from './crawl';
import pLimit from 'p-limit';
import { printReport } from './report';


//URL: https://www.wagslane.dev/

async function main() {
  if(process.argv.length < 3 || process.argv.length > 3){
    console.error(`Number of arguments: ${process.argv.length - 2}. Exactly one argument as base URL is accepted.`);
    process.exit(1);
  }else
  {
    console.log(`Crawler starting with base URL ${process.argv[2]}`);
    
    const pages = await crawlAsync(process.argv[2], 8);

    printReport(process.argv[2], pages);

    process.exit(0);
  }
}

main();