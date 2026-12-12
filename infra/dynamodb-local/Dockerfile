FROM amazon/dynamodb-local:3.3.1

# Fresh named volumes inherit this directory and its non-root ownership.
USER root
RUN mkdir -p /home/dynamodblocal/data \
    && touch /home/dynamodblocal/data/.keep \
    && chown -R dynamodblocal:dynamodblocal /home/dynamodblocal/data
USER dynamodblocal
