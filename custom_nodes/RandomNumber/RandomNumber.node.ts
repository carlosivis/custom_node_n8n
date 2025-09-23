import {
	ApplicationError,
	type IExecuteFunctions,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';

const RANDOM_ORG_BASE_URL = 'https://www.random.org/integers/';

export class RandomNumber implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Random Number',
        name: 'randomNumber',
        icon: 'file:dice.svg',
        group: ['transform'],
        version: 1,
        description: 'Starts the workflow by generating a random number from Random.org',
        defaults: {
            name: 'Random Number',
        },
        inputs: ["main"],
        outputs: ["main"],
				usableAsTool: true,
        properties: [
            {
                displayName: 'Minimum Value',
                name: 'min',
                type: 'number',
                default: 1,
                required: true,
                description: 'The minimum integer value (inclusive)',
            },
            {
                displayName: 'Maximum Value',
                name: 'max',
                type: 'number',
                default: 100,
                required: true,
                description: 'The maximum integer value (inclusive)',
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {

				const returnData: INodeExecutionData[] = [];

        const min = this.getNodeParameter('min', 0) as number;
        const max = this.getNodeParameter('max', 0) as number;

        const url = `${RANDOM_ORG_BASE_URL}?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

         try {
        const response = await this.helpers.httpRequest({
            method: 'GET',
            url: url,
            json: false,
        });

        const responseText = response as string;
        const randomNumber = parseInt(responseText, 10);

        if (isNaN(randomNumber)) {
            throw new ApplicationError(`Random.org API Error: ${responseText}`);
        }

        const result = {
            json: {
                randomNumber: randomNumber,
                min: min,
                max: max,
            },
        };
        returnData.push(result);

		} catch (error) {

			if (this.continueOnFail()) {
				returnData.push({ json: { error: (error as Error).message } });
			} else {
				throw error;
			}
		}

    return [this.helpers.returnJsonArray(returnData)];
	}
}
