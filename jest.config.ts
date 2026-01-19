import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  
  moduleNameMapper: {
    '^@ui$': '<rootDir>/src/components/ui',
    '^@components$': '<rootDir>/src/components',
    '^@api$': '<rootDir>/src/utils/burger-api.ts',
    '^@utils-types$': '<rootDir>/src/utils/types.ts',
  },
  
  roots: ['<rootDir>/src'],
  moduleDirectories: ['node_modules', 'src'],
  
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {}],
  },
};

export default config;
