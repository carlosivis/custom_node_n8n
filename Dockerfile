FROM n8nio/n8n:latest

USER root

RUN mkdir /data && chown node:node /data

USER node