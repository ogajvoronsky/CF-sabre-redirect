const SOURCE_PATH = "/v1/sabre";
const TARGET_URL = "https://scat.api.staging.widepay.dev/sabre";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname !== SOURCE_PATH && !url.pathname.startsWith(`${SOURCE_PATH}/`)) {
      return fetch(request);
    }

    const target = new URL(TARGET_URL);
    target.pathname += url.pathname.slice(SOURCE_PATH.length);
    target.search = url.search;

    const upstreamRequest = new Request(target, request);
    upstreamRequest.headers.delete("Host");
    return fetch(upstreamRequest, { redirect: "manual" });
  },
};
