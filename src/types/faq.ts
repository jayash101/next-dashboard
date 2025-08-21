export type AccPaginationProps = {
  pageNumbers: {
    start: number;
    end: number;
  };
  setPageNumbers: React.Dispatch<
    React.SetStateAction<{
      start: number;
      end: number;
    }>
  >;

  faq: {
    id: string;
    title: string;
    content: string;
  }[];
};