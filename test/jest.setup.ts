process.env.ALLOWED_ORIGINS =
    process.env.ALLOWED_ORIGINS ||
    "http://localhost:3000,http://localhost:5173";

jest.mock("../config/firebaseConfig", () => ({
    db: {
        collection: jest.fn(),
        doc: jest.fn(),
    },
}));

afterEach(() => {
    jest.clearAllMocks();
});

afterAll(() => {
    jest.resetModules();
});
