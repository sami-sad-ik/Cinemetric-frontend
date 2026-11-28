"use client";
import { getContents } from "@/app/(commonlayout)/contents/_actions";
import { useQuery } from "@tanstack/react-query";

const ContentList = () => {
  const { data } = useQuery({
    queryKey: ["contents"],
    queryFn: () => getContents(),
  });
  console.log(data);
  return <div>content list</div>;
};

export default ContentList;
