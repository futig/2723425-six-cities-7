export const HttpMethod = {
  Get: 'get',
  Post: 'post',
  Delete: 'delete',
  Patch: 'patch',
} as const;

export type HttpMethod = typeof HttpMethod[keyof typeof HttpMethod];
