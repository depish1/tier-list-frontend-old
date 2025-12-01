import fs from 'fs';
// import data from './json-server/data.json' assert { type: 'json' };



// const baseUrl = 'https://narutodb.xyz/api/character';
// const resp = await fetch(baseUrl, {method: 'GET'});
// let data = await resp.json();
// if(data?.totalCharacters) {
//     const resp = await fetch(`${baseUrl}?page=1&limit=${data.totalCharacters}`, {method: 'GET'});
//     data = await resp.json();
// }


// const mappedArr =  data.characters.map(({id, name, debut,images, ...rest}) => {
//     if(!debut?.anime) return null;
//     return {id, name, debut: debut.anime, images, additionalData: rest}
// }).filter(el => !!el);





// const baseUrl = 'https://potterhead-api.vercel.app/api/characters';
// const resp = await fetch(baseUrl, {method: 'GET'});
// let data = await resp.json();

// const mappedArr =  data.map(({id, name, image,...rest}) => {
//     return {id, name, debut: '', images: [image], additionalData: rest}
// });

// const mappedData = {hp_characters: mappedArr};


const baseUrl = 'https://potterhead-api.vercel.app/api/characters';
const resp = await fetch(baseUrl, {method: 'GET'});
let data = await resp.json();

const mappedArr =  data.map(({id, name, image,...rest}) => {
    return {id, name, debut: '', images: [image], additionalData: rest}
});

const mappedData = {hp_characters: mappedArr};






fs.writeFileSync('json-server/hp_characters.json', JSON.stringify(mappedData, null, 2));

