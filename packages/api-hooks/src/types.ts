import { type ApiClient } from "@project8/api-hooks";
import type { InferResponseType } from "hono/client";

export { IssueStatus, IssueType } from "@project8/domain/types";

export type ProjectDto = InferResponseType<ApiClient["projects"]["$get"], 200>[number];
export type SectionDto = InferResponseType<ApiClient["sections"]["$get"], 200>[number];
export type IssueDto = InferResponseType<ApiClient["issues"]["$get"], 200>[number];
export type VaultDto = InferResponseType<ApiClient["vaults"]["$get"], 200>[number];
export type TiktokLinkDto = InferResponseType<ApiClient["tiktok"]["links"]["$get"], 200>[number];
export type EmailDto = InferResponseType<ApiClient["emails"]["$get"], 200>[number];
