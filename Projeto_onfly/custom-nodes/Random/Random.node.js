"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const axios_1 = __importDefault(require("axios"));
class Random {
    description = {
        displayName: "Random",
        name: "random",
        icon: "file:random-icon.svg",
        group: ["transform"],
        version: 1,
        description: "Gera um número aleatório usando a API do Random.org",
        defaults: {
            name: "Random Number Generator",
        },
        inputs: ["main"],
        outputs: ["main"],
        properties: [
            {
                displayName: "Mínimo",
                name: "min",
                type: "number",
                default: 1,
                description: "Valor mínimo (inclusivo)",
            },
            {
                displayName: "Máximo",
                name: "max",
                type: "number",
                default: 60,
                description: "Valor máximo (inclusivo)",
            },
        ],
    };
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            const min = this.getNodeParameter("min", i);
            const max = this.getNodeParameter("max", i);
            const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
            const response = await axios_1.default.get(url);
            returnData.push({
                json: {
                    randomNumber: parseInt(response.data.trim(), 10),
                },
            });
        }
        return this.prepareOutputData(returnData);
    }
}
exports.Random = Random;
