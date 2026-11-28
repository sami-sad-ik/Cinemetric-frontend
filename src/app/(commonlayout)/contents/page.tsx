import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";
import { getContents } from "./_actions";
import ContentList from "@/components/modules/content/contentList";

const ContentsPage = async () => {
  const queryClient = new QueryClient();

  await queryClient
    .query({
      queryKey: ["contents"],
      queryFn: getContents,
    })
    .catch(noop);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ContentList />
    </HydrationBoundary>
  );
};

export default ContentsPage;
