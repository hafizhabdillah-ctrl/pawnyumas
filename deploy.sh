set -e
npm run build
rsync -av --delete -e "ssh -p 23" dist/ oxide@100.75.62.122:/var/www/pawnyumas/
