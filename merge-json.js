import fs from 'fs';
import naruto_characters_data from './json-server/naruto_characters_data.json' with { type: 'json' };
import hp_characters_data from './json-server/hp_characters.json' with { type: 'json' };
import politicians from './json-server/politicians2.json' with { type: 'json' };



const mergedData = { ...naruto_characters_data, ...hp_characters_data , ...politicians};

fs.writeFileSync('json-server/db.json', JSON.stringify(mergedData, null, 2));

