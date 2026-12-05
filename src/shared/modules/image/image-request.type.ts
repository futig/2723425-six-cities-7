import { Request } from 'express';
import { RequestBody } from '../../libs/rest/index.js';

export type UploadImageRequest = Request<Record<string, never>, RequestBody, RequestBody>;
