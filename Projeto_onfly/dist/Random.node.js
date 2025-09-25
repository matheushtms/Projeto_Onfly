"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
class Random {
    constructor() {
        // Define o ícone do Node
        this.icon = 'file:random.svg';
        this.description = {
            // Requisito: Nome do Conector "Random"
            displayName: 'Random',
            name: 'random',
            group: ['transform'],
            version: 1,
            // Requisito: Descrição amigável
            description: 'Gera um número inteiro aleatório criptograficamente seguro usando Random.org',
            defaults: {
                // Requisito: Nome do Display "True Random Number Generator"
                name: 'True Random Number Generator',
            },
            inputs: ['main'],
            outputs: ['main'],
            properties: [
                {
                    // Estrutura de Operação
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            // Requisito: Única Operação
                            name: 'True Random Number Generator',
                            value: 'trueRandomNumberGenerator',
                            description: 'Gera um número aleatório utilizando a API do Random.org.',
                        },
                    ],
                    default: 'trueRandomNumberGenerator',
                },
                {
                    // Requisito: Input "Min" (número)
                    displayName: 'Min',
                    name: 'min',
                    type: 'number',
                    description: 'O valor mínimo inclusivo para o número aleatório.',
                    default: 1,
                },
                {
                    // Requisito: Input "Max" (número)
                    displayName: 'Max',
                    name: 'max',
                    type: 'number',
                    description: 'O valor máximo inclusivo para o número aleatório.',
                    default: 60,
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        // Garante que o Node execute pelo menos uma vez, mesmo sem input
        const totalItems = items.length > 0 ? items.length : 1;
        for (let i = 0; i < totalItems; i++) {
            const min = this.getNodeParameter('min', i, 1);
            const max = this.getNodeParameter('max', i, 60);
            // Requisito: Endpoint do Random.org
            const endpoint = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
            // Fazendo a requisição HTTP usando o método nativo do n8n
            const rawResponse = await this.httpRequest({
                method: 'GET',
                url: endpoint,
                json: false,
                // Assegura que o corpo da resposta seja tratado como texto e decodificado
                responseType: 'text',
                encoding: 'utf8',
            });
            // 🟢 CORREÇÃO FINAL DO ERRO: 
            // Acessa a propriedade 'data' do objeto de resposta e garante a conversão para String.
            const rawNumberString = String(rawResponse.data);
            // Remove espaços e quebras de linha e converte para número
            const randomNumber = Number(rawNumberString.trim());
            // Estrutura de retorno de dados do n8n
            returnData.push({
                json: {
                    randomNumber,
                    min: min,
                    max: max,
                },
                // Preserva dados do item de input, se houver
                ...((items.length > 0) && items[i]),
            });
        }
        return [returnData];
    }
}
exports.Random = Random;
