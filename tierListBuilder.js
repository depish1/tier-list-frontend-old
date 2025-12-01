import puppeteer from 'puppeteer';
import fs from 'fs';
import naruto_characters_data from './json-server/politicians.json' assert { type: 'json' };

const ATTEMPTS_COUNT_LIMIT = 5;
const QUERY_SPECIFICATION = '- country flag';
const ONLY_SQUARE_IMAGES = false;


let counter = {
    ok: 0,
    fail: 0
};

const setCounter = (result) => {
    counter[result ? 'ok' : 'fail']++;
    ((counter.ok + counter.fail) % 10 === 0) && console.log(`====================== Current counter: ${counter.ok + counter.fail}, ok: ${counter.ok}, fail: ${counter.fail}`);

}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const chunk = (arr, size) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
      arr.slice(i * size, i * size + size)
    );

async function imgScrape(query) {
    const browser = await puppeteer.launch({
        headless: true,
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.4577.82 Safari/537.36');
    await page.setExtraHTTPHeaders({
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive'
    });

    let result;
    try {ONLY_SQUARE_IMAGES
        let url = `https://duckduckgo.com/?q=${query}&iax=images&ia=images${ONLY_SQUARE_IMAGES ? '&iaf=layout%3ASquare' : ''}`;
        await page.goto(url);
        await page.waitForSelector('.tile-wrap', { visible: true, timeout: 5000 });
        await delay(Math.random() * 900 + 50); // losowe opóźnienie
        const imgElements = await page.$$('.tile-wrap img');
        if (imgElements.length > 0) {
            const imgSrc = await imgElements[0].getProperty('src');
            const srcValue = await imgSrc.jsonValue();
            result = srcValue;
        }

        await page.mouse.move(100, 100);
        await page.mouse.down();
        await page.mouse.move(200, 200);
        await page.mouse.up();
        
        await delay(Math.random() * 1200 + 800); // losowe opóźnienie
        console.log(`For query ${query}: ${!!result ? 'OK' : 'ERROR'}.`);
        await browser.close();
    } catch (e) {
        console.error(`=!=!= Error while scraping image for ${query}: ${e.message}`);
        await browser?.close();
    }

    return result;
}

const getNewImgsForList = async (list) => {
    for(let i = 0; i < list.length; i++) {
        const curr = list[i];
        const name = curr.name;
        let attemptsCount = 1;
        let newImage;
        while (attemptsCount <= ATTEMPTS_COUNT_LIMIT) {
            newImage = await imgScrape(`${name} ${QUERY_SPECIFICATION}`);
            attemptsCount = !!newImage ? ATTEMPTS_COUNT_LIMIT + 1 : attemptsCount + 1;
        };

        setCounter(!!newImage);
        curr.images = [newImage];
    }
    return list;
};

(async () => {
    console.time("scrap");
    const data = naruto_characters_data.politicans;
    const chunks = chunk(data, 150);
    const results = await Promise.all(chunks.map(chunk => getNewImgsForList(chunk)));
    naruto_characters_data.politicians = results.flat();
    fs.writeFileSync('json-server/politicians2.json', JSON.stringify(naruto_characters_data, null, 2));
    console.timeEnd("scrap");
})();









