import fs from 'fs';
import path from 'path';

// Protokollerne og dokumentationen læses én gang ved bygning, så siden
// også kan hostes som rene filer (fx GitHub Pages).
export const prerender = true;

/** @type {import('./$types').PageServerLoad} */
export async function load() {
    const protocolsDir = path.resolve('src/protocols');
    const files = fs.readdirSync(protocolsDir);

    /** @type {{ name: string; content: string }[]} */
    const protocols = [];

    for (const file of files) {
        const filePath = path.join(protocolsDir, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        protocols.push({
            name: path.parse(file).name,
            content
        });
    }

		const docs = fs.readFileSync(path.join('docs', 'BASICS.md'), 'utf-8').substring(1);

    return { protocols, docs };
}
