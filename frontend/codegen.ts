import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: '../backend/schema/schema.graphqls',
  documents: ['src/**/*.tsx'],
  ignoreNoDocuments: true,
  generates: {
    './src/api/gql/': {
      preset: 'client',
    },
  },
  hooks: { afterOneFileWrite: ['prettier --write'] },
};

export default config;
