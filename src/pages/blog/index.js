import React from "react";
import BlogHeader from "@/components/Blog/BlogHeader";
import ArticleCard from "@/components/Blog/ArticleCard";
import AsideCard from "@/components/Blog/AsideCard";

const Index = () => {
  return (
    <main className="bg-white">
      <BlogHeader />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-7">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Main Editorial Feed (8 Columns) */}
            <div className="lg:col-span-8">
              <ArticleCard />
            </div>

            {/* Sticky Newsletter & Trending Sidebar (4 Columns) */}
            <div className="lg:col-span-4">
              <AsideCard />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;