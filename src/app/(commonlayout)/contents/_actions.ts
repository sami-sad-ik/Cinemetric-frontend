"use server";
import { httpClient } from "@/lib/axios/httpClient";

export const getContents = async () => {
  const contents = await httpClient.get("/content");
  return contents;
};
 