const fs = require('fs');
const path = require('path');

exports.listAlgorithms = async (req, res) => {
  try {
    const dir = path.join(__dirname, '..', 'algorithms');
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
    const names = files.map(f => f.replace(/\.js$/, ''));
    res.json({ algorithms: names });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.runAlgorithm = async (req, res) => {
  const { name } = req.params;
  try {
    const algoPath = path.join(__dirname, '..', 'algorithms', `${name}.js`);
    if (!fs.existsSync(algoPath)) return res.status(404).json({ error: 'Not found' });
    // use require to run; wrap in Promise in case it's async
    delete require.cache[require.resolve(algoPath)];
    const algo = require(algoPath);
    let result;
    if (typeof algo === 'function') {
      result = await Promise.resolve(algo());
    } else if (algo && typeof algo.default === 'function') {
      result = await Promise.resolve(algo.default());
    } else {
      return res.status(400).json({ error: 'Algorithm has no callable export' });
    }
    console.log(`Algorithm ${name} run by ${req.user?.email || 'unknown'}`);
    res.json({ name, result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
