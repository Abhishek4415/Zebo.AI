export default {
    testEnvironment: "node",
    transform: {},
    clearMocks: true,
    collectCoverageFrom: [
        "controllers/**/*.js",
        "middlewares/**/*.js",
        "routes/**/*.js",
        "services/**/*.js"
    ]
};