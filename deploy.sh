 ls
 set -e
 cd nextjs-app
 cd ci-cd-next-proj
 npm install
 npm run build
 pm2 restart ci-cd-next-proj || pm2 start npm --name ci-cd-next-proj -- start
 pm2 save