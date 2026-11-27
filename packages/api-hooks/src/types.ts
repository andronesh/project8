import { type ApiClient } from "@project8/api-hooks";
import type { InferResponseType } from "hono/client";

export { IssueStatus, IssueType } from "@project8/domain/types";

export type ProjectDto = InferResponseType<ApiClient["api"]["projects"]["$get"], 200>[number];
export type SectionDto = InferResponseType<ApiClient["api"]["sections"]["$get"], 200>[number];
export type IssueDto = InferResponseType<ApiClient["api"]["issues"]["$get"], 200>[number];
export type VaultDto = InferResponseType<ApiClient["api"]["vaults"]["$get"], 200>[number];
export type TiktokLinkDto = InferResponseType<ApiClient["api"]["tiktok"]["links"]["$get"], 200>[number];
export type EmailDto = InferResponseType<ApiClient["api"]["emails"]["$get"], 200>[number];
