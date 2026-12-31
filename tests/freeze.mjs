/* Run „npm run freeze" after adding content on purpose: it writes down the lists and the stops of the road as they are now. */
import fs from 'node:fs';import {LISTS} from './data.mjs';import {serve,browser,open} from './lib.mjs';import {road} from './robot.mjs';
const srv=await serve(),b=await browser(),p=await open(b,srv);
fs.writeFileSync(new URL('./frozen.json',import.meta.url),JSON.stringify({lists:LISTS(),road:(await road(p)).sort()})+'\n');
await b.close();srv.close();console.log('frozen.json е обновен');
