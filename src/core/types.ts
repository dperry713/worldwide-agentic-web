export type Json=null|boolean|number|string|Json[]|{[key:string]:Json};
export interface AgentDefinition{id:string;description:string;instructions:string;tools?:string[];delegates_to?:string[]}
export interface AgentNetwork{schema_version:"0.3";name:string;description:string;front_man:string;agents:AgentDefinition[];policies?:{max_depth?:number;max_invocations?:number;max_remote_calls?:number;timeout_ms?:number;private_context_allowlist?:string[]}}
export interface AgentManifest{networks:Array<{name:string;front_man:string;hocon:string;description?:string}>}
export interface TraceEvent{id:string;at:string;level:"info"|"warn"|"error"|"success";event:string;detail:string}
export interface Router{id:string;label:string;complete(input:{system:string;messages:Array<{role:"user"|"assistant";content:string}>;signal:AbortSignal}):Promise<string>}