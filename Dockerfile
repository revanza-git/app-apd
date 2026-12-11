#stage1 - Build app (Vite requires Node.js 20.19+ or 22.12+)
FROM node:22-alpine AS build
RUN apk add --no-cache bash
WORKDIR /data/app-simedis
ENV PATH=/node_modules/.bin:$PATH
COPY ./package.json /data/app-simedis
RUN yarn config set "strict-ssl" false
COPY ./ /data/app-simedis
RUN yarn install --frozen-lockfile
RUN yarn build

#stage2 - build server,final image and copy react build.
FROM nginx:stable-alpine
COPY --from=build /data/app-simedis/build /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx/nginx.conf /etc/nginx/conf.d/nginx.conf
EXPOSE 20003

CMD ["nginx","-g","daemon off;"]
