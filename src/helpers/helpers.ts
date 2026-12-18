export const buildLink = ({ search, page }: { page: number; search?: string }) => {
  return `?${search ? `name=${search}&` : ''}page=${page}`;
};
