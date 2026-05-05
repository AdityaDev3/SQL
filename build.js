const fs = require('fs');

const files = fs.readdirSync('.');

let listItems = '';
for (const file of files) {
    // Exclude system files, build files, and the index.html listing iteself
    if (!file.startsWith('.') && file !== 'node_modules' && file !== 'build.js' && file !== 'package.json' && file !== 'package-lock.json' && file !== 'index.html') {
        listItems += `        <li><a href='${file}'>${file}</a></li>\n`;
    }
}

const html = `<!DOCTYPE html>
<html>
<head>
    <title>File Directory</title>
    <style>
        body { font-family: sans-serif; padding: 20px; }
        ul { list-style-type: none; }
        li { margin: 10px 0; padding: 5px; border-bottom: 1px solid #eee; }
        a { text-decoration: none; color: blue; }
    </style>
</head>
<body>

    <h2>Folder Contents</h2>
    <ul>
${listItems}
    </ul>

</body>
</html>`;

fs.writeFileSync('index.html', html);
console.log('Build complete: index.html generated successfully.');
