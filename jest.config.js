/** @type {import('ts-jest').JestConfigWithTsJest} **/
export default {
  testEnvironment: "node",
  transform: {
    // The package is ES modules, but Jest runs CommonJS unless Node is started with an experimental flag.
    // ts-jest therefore compiles the tests and the code to CommonJS.
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: { module: "CommonJS", moduleResolution: "Node10" } }],
  },
};
