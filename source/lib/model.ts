import { z } from 'zod';
export const boardSchema = z.object({id:z.string().max(100),name:z.string().trim().min(1).max(80),description:z.string().max(500),color:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
export const blockSchema = z.object({id:z.string().max(100),type:z.enum(['image','link','note','color']),title:z.string().trim().min(1).max(160),description:z.string().max(5000),url:z.string().max(2000).refine(v=>!v||/^https?:\/\//i.test(v),'Use an http or https URL'),image:z.string().max(15000000).refine(v=>!v||/^data:image\/(?:jpeg|png|gif|webp|avif);base64,[A-Za-z0-9+/=]+$/.test(v)||v.startsWith('/api/media/')||v.startsWith('images/')||/^https?:\/\//i.test(v),'Invalid image URL'),color:z.string().regex(/^#[0-9a-fA-F]{6}$/),tags:z.array(z.string().max(50)).max(20),boardIds:z.array(z.string().max(100)).max(100),favorite:z.boolean(),createdAt:z.number()});
export const workspaceSchema=z.object({boards:z.array(boardSchema).max(100),blocks:z.array(blockSchema).max(2000)}).superRefine((data,ctx)=>{if(new Set(data.boards.map(b=>b.id)).size!==data.boards.length||new Set(data.blocks.map(b=>b.id)).size!==data.blocks.length)ctx.addIssue({code:'custom',message:'Duplicate IDs'}); const ids=new Set(data.boards.map(b=>b.id));if(data.blocks.some(b=>b.boardIds.some(id=>!ids.has(id))))ctx.addIssue({code:'custom',message:'A collection no longer exists'});});
export type Board=z.infer<typeof boardSchema>;
export type Block=z.infer<typeof blockSchema>;
export type Workspace=z.infer<typeof workspaceSchema>;
export const initialWorkspace:Workspace={boards:[],blocks:[]};
