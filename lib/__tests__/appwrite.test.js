import { config, getLatestPosts, requireConfig } from "../appwrite";

const mockListDocuments = jest.fn();

jest.mock("react-native-appwrite", () => ({
  Client: jest.fn(() => ({
    setEndpoint: jest.fn().mockReturnThis(),
    setProject: jest.fn().mockReturnThis(),
    setPlatform: jest.fn().mockReturnThis(),
  })),
  Account: jest.fn(),
  Avatars: jest.fn(),
  Databases: jest.fn(() => ({
    listDocuments: (...args) => mockListDocuments(...args),
  })),
  Query: {
    orderDesc: (...args) => ["orderDesc", ...args],
    limit: (...args) => ["limit", ...args],
  },
}));

test("reads every Appwrite setting from the environment", () => {
  expect(config).toEqual({
    endpoint: "test-ENDPOINT",
    platform: "test-PLATFORM",
    projectId: "test-PROJECT_ID",
    databaseId: "test-DATABASE_ID",
    userCollectionId: "test-USER_COLLECTION_ID",
    videoCollectionId: "test-VIDEO_COLLECTION_ID",
  });
});

test("names only the missing settings", () => {
  expect(() =>
    requireConfig({ endpoint: "set", projectId: "", databaseId: undefined })
  ).toThrow("Missing Appwrite configuration: projectId, databaseId.");
});

test("requests only the seven latest posts", async () => {
  mockListDocuments.mockResolvedValue({ documents: ["post"] });

  await expect(getLatestPosts()).resolves.toEqual(["post"]);
  expect(mockListDocuments).toHaveBeenCalledWith(
    "test-DATABASE_ID",
    "test-VIDEO_COLLECTION_ID",
    [
      ["orderDesc", "$createdAt"],
      ["limit", 7],
    ]
  );
});
