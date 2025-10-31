const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {
    const { category, brand, limit = '50', lastKey } = event.queryStringParameters || {};
    const tableName = process.env.TABLE_NAME;
    
    let command;
    let params = {
      TableName: tableName,
      Limit: Math.min(parseInt(limit), 100),
    };

    if (lastKey) {
      params.ExclusiveStartKey = JSON.parse(decodeURIComponent(lastKey));
    }

    if (category) {
      command = new QueryCommand({
        ...params,
        IndexName: 'CategoryIndex',
        KeyConditionExpression: 'category = :category',
        ExpressionAttributeValues: {
          ':category': category,
        },
      });
    } else if (brand) {
      command = new QueryCommand({
        ...params,
        IndexName: 'BrandIndex',
        KeyConditionExpression: 'brand = :brand',
        ExpressionAttributeValues: {
          ':brand': brand,
        },
      });
    } else {
      command = new ScanCommand(params);
    }

    const result = await docClient.send(command);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        success: true,
        data: result.Items,
        pagination: {
          hasMore: !!result.LastEvaluatedKey,
          lastKey: result.LastEvaluatedKey ? encodeURIComponent(JSON.stringify(result.LastEvaluatedKey)) : null,
        },
      }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Internal server error',
        },
      }),
    };
  }
};
