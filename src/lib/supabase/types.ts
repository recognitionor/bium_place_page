export type CommunityBoard = {
  id: number;
  title: string;
  writerId: number;
  writer: string;
  content: string;
  categoryId: number;
  categoryName: string;
  tags: string[];
  replyCount: number;
  likeCount: number;
  createTime: string;
  isDevil: boolean;
  like: boolean;
};

export type CommunityPage = {
  page: number;
  size: number;
  boardList: CommunityBoard[];
};
