import { Models } from "node-appwrite";
import { getFiles, getTotalSpaceUsed } from "@/lib/actions/file.actions";
import { convertFileSize, getFileTypesParams, getUsageSummary } from "@/lib/utils";
import { FileType, SearchParamProps } from "@/types";
import Sort from "@/components/Sort";
import Card from "@/components/Card";

const Page = async ({ searchParams, params }:SearchParamProps) => {
  const type = ((await params)?.type as string) || "";
  const searchText = ((await searchParams)?.query as string) || "";
  const sort = ((await searchParams)?.sort as string) || "";

  const types = getFileTypesParams(type) as FileType[];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const files:any = await getFiles({ types, searchText, sort });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, totalSpace] = await Promise.all([
    getFiles({ types: [], limit: 10 }),
    getTotalSpaceUsed()
  ]);

  const usageSummary = getUsageSummary(totalSpace);

  return (
    <div className="page-container">
      <section className="w-full">
        <h1 className="h1 capitalize">{type}</h1>
        <div className="total-size-section">
          <p className="body-1">
            Total: <span className="h5">{
              usageSummary.map((summary) => {
                if (summary.title.toLowerCase() === type) {
                  const currentSize = convertFileSize(summary.size);
                  return currentSize;
                } else {
                  return null;
                }
              })
            }</span>
          </p>
          <div className="sort-container">
            <p className="body-1 hidden text-light-200 sm:block">
              Sort by:
            </p>
            <Sort />
          </div>
        </div>
      </section>
      {files.total > 0 ? (
        <section className="file-list">
          {files.documents.map((file:Models.Document) => (
            <Card key={file.$id} file={file} />
          ))}
        </section>
      ) : (
        <p className="empty-list">
          No files uploaded.
        </p>
      )}
    </div>
  );
}
 
export default Page;