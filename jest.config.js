module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^.+\\.module\\.(css|sass|scss)$": "identity-obj-proxy",
  },
  roots: ["<rootDir>/src/"],
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },
  testPathIgnorePatterns: [
    "/node_modules/",
    "/.next/",
    "^.+\\.module\\.(css|sass|scss)$",
    "<rootDir>/src/pages/",
    "<rootDir>/src/assets/",
    "<rootDir>/src/styles/",
  ],
  collectCoverage: true,
  collectCoverageFrom: ["src/**/*.{js,jsx,ts,tsx}"],
  coveragePathIgnorePatterns: ["<rootDir>/src/pages/"],
  coverageDirectory: "coverage",
};
