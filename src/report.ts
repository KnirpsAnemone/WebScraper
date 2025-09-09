import { stringify } from "querystring";

export function printReport(baseURL: string, pages: Record<string, number>){
    const header = 
`=============================
REPORT for ${baseURL}
=============================`;

    console.log(header);

    let sortedPages = Object.entries(pages);
     sortedPages = sortStuff(sortedPages);
    
    /* for (const [key, value] of Object.entries(sortedPages)) {
        console.log(`Found ${[0]} internal links to ${[1]}.`)
    } */
   for(let i = 0; i < sortedPages.length; i++){
    console.log(`Found ${sortedPages[i][1]} internal links to ${sortedPages[i][0]}.`);
   }
}

function sortStuff(stuff: Array<[string, number]>){
    for(let i = 0; i < stuff.length - 1; i++){
        if(stuff[i][1] < stuff[i+1][1]){
            let helper = stuff[i];
            stuff[i] = stuff[i + 1];
            stuff[i + 1] = helper;
            
            i = 0;
            continue;
        }
    }
    return stuff;
}