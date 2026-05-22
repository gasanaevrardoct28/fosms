const bcrypt = require('bcryptjs');

(async () => {
    const hashed = await bcrypt.hash("forex@2026", 10);
    console.log(hashed);
})();