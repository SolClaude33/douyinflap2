export interface DouyinVideo {
  id: string;
}

export const DOUYIN_FEED: DouyinVideo[] = [
  { id: '7625910637348465832' },
  { id: '7631460234195635510' },
  { id: '7631527985966746932' },
  { id: '7631135033289411881' },
  { id: '7631566689976536363' },
  { id: '7627055392773704998' },
  { id: '7626137572859854656' },
  { id: '7621413593926166907' },
  { id: '7629022534721080603' },
  { id: '7610834409670905114' },
  { id: '7613660044462198042' },
  { id: '7605198822322474246' },
  { id: '7610771024644246847' },
];

export const getShareUrl = (id: string) =>
  `https://www.iesdouyin.com/share/video/${id}/`;

export const getDouyinUrl = (id: string) =>
  `https://www.douyin.com/video/${id}`;
