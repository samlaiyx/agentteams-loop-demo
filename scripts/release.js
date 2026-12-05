const fs = require('fs');
const pkg = require('../package.json');
fs.writeFileSync('VERSION', `${pkg.version}\n`);
console.log(`release prepared: v${pkg.version}`);
