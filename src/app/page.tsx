import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engine Database - All Brands",
  description:
    "Browse our comprehensive database of automotive engines by manufacturer",
};

// NOTE: Removed server-side DB call to `getAllBrands()` to avoid build-time
// database queries. This page returns a simple placeholder so the project
// can be built without requiring DB connectivity. Replace with client-side
// fetching or a local data source if you want dynamic content here.
const BrandsPage = async () => {
  return (
    <div>
      Hello World
    </div>
  );
};

export default BrandsPage;
