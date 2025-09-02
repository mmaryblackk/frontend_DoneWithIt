import client from "./client";

const ENDPOINT = "/messages";

const getMessages = () => client.get(ENDPOINT);

export default {
  getMessages,
};
