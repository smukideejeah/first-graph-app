FROM node:24.11.1-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 4000
CMD [ "npm", "start" ]