export const packages = [
  {
    slug: "creative-test-pack",
    name: "Ad Creative Testing",
    description: "Send me one product and the offer you want to test. I’ll develop three distinct angles and cut two hooks for each so your team has six ads to run.",
    points: ["3 creative angles", "2 hooks per angle", "6 launch-ready ads"],
    proof: { href: "/work/alessio-commerce", label: "See my ad testing work for Alessio" },
    action: "Brief an ad test",
    featured: true,
  },
  {
    slug: "monthly-content-partner",
    name: "Ongoing Video Production",
    description: "For teams with footage, briefs, or campaign results coming in every week. I edit the next batch and use your feedback and performance data to shape what we make next.",
    points: ["Weekly editing batches", "New cuts and variations on past winners", "Monthly volume scoped to your pipeline"],
    proof: { href: "/work/kudos", label: "See my year with Kudos" },
    action: "Discuss ongoing production",
    featured: false,
  },
  {
    slug: "product-launch-video",
    name: "Product Launch Creative",
    description: "Show what your app, feature, or product actually does. I’ll build the launch edit around the demo and make shorter versions for social.",
    points: ["1 launch video", "3 social cutdowns", "Motion graphics or AI production as needed"],
    proof: { href: "/services/motion-graphics#videos", label: "Watch product and motion samples" },
    action: "Brief a product launch",
    featured: false,
  },
] as const;

export function packageFromHash(hash: string) {
  return packages.find(item => hash === `#brief-${item.slug}`);
}
