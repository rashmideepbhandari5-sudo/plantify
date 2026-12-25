import { api } from "./client";

export function sendInquiry(details) {
  return api("/inquiries", { method: "POST", body: details });
}

export function getInquiries() {
  return api("/inquiries");
}
