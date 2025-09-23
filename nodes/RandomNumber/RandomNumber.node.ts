import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

export class RandomNumber implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Random Number',
        name: 'randomNumber',
        icon: 'file:dice.svg',
        group: ['transform'],
        version: 1,
        description: 'Generates a true random number using the Random.org API',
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

        const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

         try {
        const response = await this.helpers.httpRequest({
            method: 'GET',
            url: url,
            json: false,
        });

        const randomNumber = parseInt(response as string, 10);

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
            returnData.push({ json: { error: error.message }, error: error });
        } else {
            throw new Error(`Failed to get random number from Random.org: ${error.message}`);
        }
    }

    return [this.helpers.returnJsonArray(returnData)];
	}
}
