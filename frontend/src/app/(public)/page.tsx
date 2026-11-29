import SiteSection from "@/components/common/SiteSection";
import ArticleCard from "@/components/common/ArticleCard";
import Sidebar from "@/components/layout/Sidebar";
import { PaginationDemo } from "@/components/common/Pagination";
import { HeroSlider } from "./_components/HeroSlider";

export default function Home() {
  return (
    <main>
      <SiteSection className="py-0!">
        <HeroSlider />
      </SiteSection>

      <SiteSection>
        <div className="mb-8">
          <h2 className="font-heading text-2xl md:text-3xl">
            Latest Posts
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-x-8">
          {/* Main Content */}
          <div className="col-span-12 lg:col-span-8">
            <div className="mb-10 grid min-w-0 grid-cols-12 gap-4 sm:gap-6">
              <ArticleCard />
              <ArticleCard />
              <ArticleCard />
              <ArticleCard />
            </div>

            <PaginationDemo
              posts={[
                { t: "a" },
                { t: "b" },
                { t: "c" },
                { t: "d" },
                { t: "e" },
                { t: "f" },
                { t: "g" },
                { t: "h" },
              ]}
            />
          </div>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </SiteSection>
    </main>
  );
}