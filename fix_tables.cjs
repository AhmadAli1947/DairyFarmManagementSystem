const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.tsx') && f !== 'Dashboard.tsx' && f !== 'Login.tsx');

for (const f of files) {
  const filePath = path.join(srcDir, f);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(
      /<div className="mt-8 flow-root">\s*<div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">\s*<div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">\s*<div className="overflow-hidden bg-white rounded-xl border border-gray-200">\s*<table className="w-full text-left text-sm">/g,
      `<div className="mt-8">\n        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">\n          <table className="w-full text-left text-sm whitespace-nowrap">`
  );

  content = content.replace(
      /<\/tbody>\s*<\/table>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g,
      `</tbody>\n              </table>\n        </div>\n      </div>`
  );

  fs.writeFileSync(filePath, content);
}
console.log('Tables fixed successfully!');
