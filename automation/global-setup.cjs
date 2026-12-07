// Discovery is permitted; live product execution is outside this portfolio update.
module.exports = async function globalSetup() {
  throw new Error('Live execution is disabled for this portfolio review. Use npm run test:list.');
};
