export const MAX_UPLOAD_BYTES=20*1024*1024;
export const allowedMedia=['image/jpeg','image/png','image/webp','video/mp4','video/webm'];
export function validateMedia(file:{size:number;type:string},video=false) { if(!allowedMedia.includes(file.type)) return 'Unsupported file type'; if(file.size>MAX_UPLOAD_BYTES) return 'Maximum file size: 20 MB'; if(video?!file.type.startsWith('video/'):!file.type.startsWith('image/')) return video?'Select a video':'Select an image'; return null; }
export function internalCharge(role:string,estimate:number,isDemo:boolean){return isDemo||role==='owner'?0:estimate;}
export function canAccessControl(role:string){return role==='owner';}
export function recommendModel(models:{enabled:boolean;configured:boolean;tasks:string[];priority:number;name:string}[],task:string){return models.filter(m=>m.enabled&&m.configured&&m.tasks.includes(task)).sort((a,b)=>b.priority-a.priority)[0]??null;}
