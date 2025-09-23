FROM n8nio/n8n:latest

USER root

COPY ./custom_nodes /home/node/.n8n/custom

USER node
