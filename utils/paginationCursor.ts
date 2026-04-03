type PaginationResult<T> = {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
};

export default async function paginationCursor({
  model, 
  cursor,
  limit = 10
}: {
  model: any;
  cursor?: string | undefined;
  limit?: number;
}): Promise<PaginationResult<any>> {
  const items = await model.findMany({
    take: limit + 1,
    skip: cursor ? 1 : 0,
    cursor: cursor ? { createdAt: new Date(cursor) } : undefined,
    orderBy: { createdAt: "asc" }
  });

  const hasMore = items.length > limit;

  const data = hasMore ? items.slice(0, -1) : items;

  const nextCursor = hasMore
    ? data[data.length - 1].createdAt
    : null;

  return { items, nextCursor, hasMore}
}