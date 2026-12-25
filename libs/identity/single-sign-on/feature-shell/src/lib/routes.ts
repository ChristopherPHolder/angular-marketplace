import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Signing in with a company account. */
export const routes = pagesOf(
  {
    domain: 'identity/single-sign-on',
    access: 'permission',
    store: SingleSignOnStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'identity-providers',
      title: 'Identity providers',
      intro: 'Directories people may sign in through.',
    },
    {
      page: 'detail',
      name: 'identity-provider',
      title: 'Identity provider',
    },
    {
      page: 'ask',
      name: 'add-an-identity-provider',
      title: 'Add an identity provider',
      intro: 'Let a company use its own sign-in.',
      submit: 'Add it',
      done: 'The provider is added. Test it with one account first.',
      steps: [
        {
          name: 'Provider',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              {
                name: 'protocol',
                label: 'Protocol',
                type: 'choice',
                required: true,
                options: toOptions(['OpenID Connect', 'SAML']),
              },
              {
                name: 'metadataAddress',
                label: 'Metadata address',
                type: 'link',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'emailDomain',
                label: 'Email domain',
                type: 'text',
                required: true,
              },
              {
                name: 'requireEveryoneThere',
                label: 'Require it for everyone there',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'sign-on-success',
      title: 'Sign-on success',
      intro: 'How often it works and why it fails.',
    },
    {
      page: 'ask',
      name: 'map-sign-on-claims',
      title: 'Map sign-on claims',
      intro: 'Turn what the provider says into name, mail and role.',
      submit: 'Save the claims',
      done: 'The claims are used at the next sign-in.',
      steps: [
        {
          name: 'Claims',
          schema: {
            fields: [
              {
                name: 'providerName',
                label: 'Provider name',
                type: 'text',
                required: true,
              },
              {
                name: 'claimEMail',
                label: 'Claim for the e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'claimName',
                label: 'Claim for the name',
                type: 'text',
                required: true,
              },
              { name: 'claimGroups', label: 'Claim for groups', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
