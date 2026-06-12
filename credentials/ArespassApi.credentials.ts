import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ArespassApi implements ICredentialType {
        name = 'N8nDevArespassApi';

        displayName = 'Arespass API';

        icon: Icon = { light: 'file:../nodes/Arespass/arespass.svg', dark: 'file:../nodes/Arespass/arespass.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://arespass.net/v1.0',
                        required: true,
                        placeholder: 'http://arespass.net/v1.0',
                        description: 'The base URL of your Arespass API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
