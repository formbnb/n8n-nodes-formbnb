import type {
  IAuthenticateGeneric,
  Icon,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class FormBnBApi implements ICredentialType {
  name = 'formbnbApi';

  displayName = 'FormBnB API';

  icon: Icon = 'file:../nodes/FormBnB/formbnb.svg';

  documentationUrl = 'https://github.com/formbnb/n8n-nodes-formbnb';

  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'FormBnB API key starting with sk_',
    },
    {
      displayName: 'Base URL',
      name: 'baseUrl',
      type: 'string',
      default: 'https://api.formbnb.com',
      description:
        'FormBnB API base URL. Change this for self-hosted or staging environments.',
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

  test: ICredentialTestRequest = {
    request: {
      baseURL: '={{$credentials.baseUrl}}',
      url: '/integrations/automations/orgs',
      method: 'GET',
    },
  };
}
