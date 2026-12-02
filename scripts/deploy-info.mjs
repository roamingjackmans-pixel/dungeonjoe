// `npm run deploy` only prints where the game lives; the real deploy is .github/workflows/ready.yml.
console.log('Dungeon Joe deploys from GitHub Actions on every push to main: ready.yml builds the ready branch, and');
console.log('the games site (roamingjackmans-pixel/games) publishes it within 10 minutes.');
console.log('Live URL: https://josephjackman.com/games/dungeonjoe/');
console.log('Check the latest run with: gh run list --limit 3');
console.log('Publish right away with: gh workflow run deploy.yml -R roamingjackmans-pixel/games');
