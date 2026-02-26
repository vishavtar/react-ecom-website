import { Outlet, useMatches } from "react-router-dom";
import { Header, TopHeader, TopSearch, PageHeader, Footer } from "../components/layout";

function AppRoutes({ withPageHeader = false }) {
  const matches = useMatches();
  console.log("route matches", matches);
  const currentMatch = matches[matches.length - 1];
  const title = currentMatch?.handle?.title ?? currentMatch?.route?.title;

  return (
    <>
      <TopHeader />
      <Header />
      <TopSearch />
      {withPageHeader && <PageHeader title={title} />}
      <Outlet />
      <Footer />
    </>
  );
}

export default AppRoutes;
