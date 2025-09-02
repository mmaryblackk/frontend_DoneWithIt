import "dotenv/config";

export default {
  expo: {
    name: "DoneWithIt_v1",
    slug: "DoneWithIt_v1",
    extra: {
      googleApiKey: process.env.GOOGLE_API_KEY,
    },
    plugins: ["expo-secure-store"],
  },
};
