import type { Workspace } from './model';
export function accessArchive(next?:Workspace,revision?:number):Promise<{workspace:Workspace;revision:number}>;
export function imageData(file:Blob):Promise<string>;
