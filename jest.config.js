/** @type {import('ts-jest').JestConfigWithTsJest} **/
export default {
  testEnvironment: "node",
  transform: {
    // The package is ES modules, but Jest runs CommonJS unless Node is started with an experimental flag.
    // ts-jest therefore compiles the tests and the code to CommonJS.
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: { module: "CommonJS", moduleResolution: "Node10", rootDir: "./src/" } }],
  },
  // The sources import './clamp.ts', and ts-jest rewrites that to './clamp.js' like the build does.
  // In the tests no .js file exists: without the ending, Jest finds the .ts file itself.
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};
