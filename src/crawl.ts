import { Console } from 'console';
import { JSDOM } from 'jsdom'
import pLimit, { LimitFunction } from 'p-limit';

export function normalizeURL(givenUrl: string | URL){
    let urlObj: URL;
    if(typeof givenUrl === "string"){
        urlObj = new URL(givenUrl);
    }else{
        urlObj = givenUrl;
    }
    let fullPath = `${urlObj.host}${urlObj.pathname}`;
    if (fullPath.slice(-1) === "/") {
        fullPath = fullPath.slice(0, -1);
    }
    return fullPath;
}

export function getURLsFromHTML(html: string, baseURL: string): string[]{
    const dom = new JSDOM(html);

    let domElements = dom.window.document.querySelectorAll("a", );
    let domURLs = new Array<URL>;
    for(let element of domElements){
        let elementAttribute = element.getAttribute("href");
        if(typeof(elementAttribute) === "string"){
            domURLs.push(new URL(elementAttribute, baseURL));
        }
    }

    let returnStrings = new Array<string>;

    for(let url of domURLs){
        returnStrings.push(url.toString());
    }

    return returnStrings;
}

export class ConcurrentCrawler{
    baseURL: string;
    pages: Record<string, number>;
    limit: ReturnType<typeof pLimit>;
    constructor(baseURL: string, maxConcurrency: number){
        this.baseURL = baseURL;
        this.pages = {};
        this.limit = pLimit(maxConcurrency);
    }

    private addPageVisit(normalizedURL: string): boolean{
        if(this.pages[normalizedURL] != null){
            this.pages[normalizedURL]++;
            return false;
        }else
        {
            this.pages[normalizedURL] = 1;
            console.log(`Adding key for ${normalizedURL}`);
            return true;
        }
    }

    private async getHTML(url: string): Promise<string>{
        return await this.limit(async () => {
            try{
                const response = await fetch(url);
                if(response.status >= 400){
                    console.error(`URLs status code: ${response.status}: ${response.statusText}`);
                    return "";
                }
                let contentType = response.headers.get("content-type");
                if(contentType === null){
                    console.error(`ContentType is null.`);
                    return "";
                }else if(!contentType.includes("text/html")){
                    console.error(`URLs content type is ${contentType}, not text/html.`);
                    return "";
                }
    
                return await response.text();
            }catch (error) {
                if(error instanceof Error){
                    console.error(error.message);
                    return "";
                }
            }
            return "";
        });
    }

    private async crawlPage(
        currentURL: string = this.baseURL,
        ): Promise<void>{
            const normalizedURL = normalizeURL(currentURL);
            if(new URL(currentURL).hostname != new URL(this.baseURL).hostname){
                console.log(`Not adding page with hostname ${new URL(currentURL).hostname}`);
                return;
            }
            if(this.addPageVisit(normalizedURL)){
                const htmlBody = await this.getHTML(currentURL);
                if(htmlBody === ""){
                    return;
                }
                let URLs: string[] = getURLsFromHTML(htmlBody, this.baseURL);
                const promises = URLs.map(url => this.crawlPage(new URL(url, this.baseURL).toString()));
                await Promise.all(promises);
            }
        }

    public async crawl(){
        await this.crawlPage(this.baseURL);
        return this.pages;
    }
}

export function crawlAsync(baseURL: string, maxConcurrency: number){
    let crawler = new ConcurrentCrawler(baseURL, maxConcurrency);
    return crawler.crawl();
}