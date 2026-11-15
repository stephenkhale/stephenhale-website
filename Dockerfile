FROM node:9.4-alpine
MAINTAINER Stephen Hale <stephen@stephenhale.com>

WORKDIR /usr/app

COPY package.json package-lock.json ./
RUN npm install --quiet

COPY . .